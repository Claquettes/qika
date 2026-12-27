#!/usr/bin/env bash
# Installs or updates Qika on the server, behind the nginx of the host.
#
#   ./deploy.sh qika.example.com                    promo page on qika.example.com,
#                                                   app on app.qika.example.com
#   ./deploy.sh qika.example.com qika-app.example.com   another address for the app
#   ./deploy.sh                                     update, same addresses
#   ./deploy.sh --containers [addresses]            containers only: no root, nginx untouched
#
# TLS: the Cloudflare origin certificate of the site if there is one in /etc/ssl/cloudflare
# (proxied DNS), otherwise a Let's Encrypt certificate (DNS only), renewed by certbot.
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")"
NGINX_CONF=/etc/nginx/sites-available/qika.conf
COMPOSE=(docker compose -f docker-compose.prod.yml)

info() { printf '\n\033[1m==> %s\033[0m\n' "$*"; }
die() { printf '\033[1;31mError: %s\033[0m\n' "$*" >&2; exit 1; }
env_value() { grep -E "^$1=" .env 2>/dev/null | tail -n1 | cut -d= -f2- || true; }
set_env() {
  local kept
  kept="$(grep -vE "^$1=" .env || true)"
  printf '%s\n%s=%s\n' "$kept" "$1" "$2" | sed '/^$/d' > .env
}

only_containers=
if [[ "${1:-}" == --containers ]]; then
  only_containers=1
  shift
fi
port_taken() {
  ss -tlnH "sport = :$1" | grep -q . || grep -rqsE "127\.0\.0\.1:$1([^0-9]|$)" /etc/nginx/sites-available
}

# --- Settings: the secrets are generated once, on the server -------------------
if [[ ! -f .env ]]; then
  [[ -n "${1:-}" ]] || die "first deployment: ./deploy.sh qika.example.com"
  info "Creating .env"
  # The server hosts other projects: first port that none of them listens on or is configured for
  port=3030
  while port_taken "$port"; do port=$((port + 1)); done
  # Proxies in front of the API: nginx of the host, `web`, and Cloudflare when it is used
  hops=2
  if [[ -f "/etc/ssl/cloudflare/$1-origin.pem" ]]; then hops=3; fi
  (
    umask 077
    printf 'POSTGRES_PASSWORD=%s\nJWT_SECRET=%s\nWEB_PORT=%s\nTRUST_PROXY_HOPS=%s\n' \
      "$(openssl rand -hex 24)" "$(openssl rand -hex 48)" "$port" "$hops" > .env
  )
fi
if [[ -n "${1:-}" ]]; then
  for host in "$1" "${2:-app.$1}"; do
    [[ "$host" =~ ^[a-z0-9.-]+\.[a-z]+$ ]] || die "invalid address: $host"
  done
  set_env SITE_HOST "$1"
  set_env APP_HOST "${2:-app.$1}"
fi
SITE_HOST="$(env_value SITE_HOST)"
APP_HOST="$(env_value APP_HOST)"
WEB_PORT="$(env_value WEB_PORT)"
[[ -n "$SITE_HOST" && -n "$APP_HOST" && -n "$WEB_PORT" ]] || die "SITE_HOST, APP_HOST or WEB_PORT is missing from .env"

# --- Containers: built first, so that a failure leaves the current version up --
info "Building"
# One image at a time, to leave memory to the other projects
for service in api voice web; do "${COMPOSE[@]}" build --pull "$service"; done
if [[ -n "$("${COMPOSE[@]}" ps -q db)" ]]; then
  info "Backing up the database"
  mkdir -p backups && chmod 700 backups
  "${COMPOSE[@]}" exec -T db pg_dump -U qika qika | gzip > "backups/$(date +%F-%H%M%S).sql.gz"
fi
info "Starting"
"${COMPOSE[@]}" up -d --remove-orphans --wait || {
  "${COMPOSE[@]}" logs --tail=50 api voice web
  die "a service did not start, see above."
}

if [[ -n "$only_containers" ]]; then
  info "Containers ready on 127.0.0.1:$WEB_PORT, nginx untouched"
  exit 0
fi

# --- Certificate ---------------------------------------------------------------
CERT="/etc/ssl/cloudflare/$SITE_HOST-origin.pem"
KEY="/etc/ssl/cloudflare/$SITE_HOST-origin.key"
if ! sudo test -f "$CERT" || ! sudo test -f "$KEY"; then
  info "Let's Encrypt certificate"
  sudo certbot certonly --nginx --non-interactive --keep-until-expiring --expand \
    --cert-name "$SITE_HOST" -d "$SITE_HOST" -d "$APP_HOST" \
    --deploy-hook "systemctl reload nginx" ||
    die "no certificate. Do $SITE_HOST and $APP_HOST both point to this server?"
  CERT="/etc/letsencrypt/live/$SITE_HOST/fullchain.pem"
  KEY="/etc/letsencrypt/live/$SITE_HOST/privkey.pem"
fi

# --- nginx of the host ---------------------------------------------------------
info "Writing $NGINX_CONF"
new_conf="$(mktemp)"
old_conf="$(mktemp)"
trap 'rm -f "$new_conf" "$old_conf"' EXIT
cat > "$new_conf" <<CONF
# Written by deploy.sh: changes made here are lost at the next deployment.
server {
    listen 80;
    listen [::]:80;
    server_name $SITE_HOST $APP_HOST;
    return 301 https://\$host\$request_uri;
}

server {
    listen 443 ssl;
    listen [::]:443 ssl;
    server_name $SITE_HOST $APP_HOST;
    ssl_certificate     $CERT;
    ssl_certificate_key $KEY;

    location / {
        proxy_pass http://127.0.0.1:$WEB_PORT;
        include /etc/nginx/proxy_params;
    }
}
CONF
had_conf=
if sudo test -f "$NGINX_CONF"; then
  sudo cat "$NGINX_CONF" > "$old_conf"
  had_conf=1
fi
sudo install -m 644 "$new_conf" "$NGINX_CONF"
sudo ln -sf "$NGINX_CONF" /etc/nginx/sites-enabled/qika.conf
# A broken file must not take the other sites of the server down.
if ! sudo nginx -t; then
  if [[ -n "$had_conf" ]]; then
    sudo install -m 644 "$old_conf" "$NGINX_CONF"
  else
    sudo rm -f /etc/nginx/sites-enabled/qika.conf "$NGINX_CONF"
  fi
  die "nginx refused the configuration, the previous one is back."
fi
sudo systemctl reload nginx

info "Online"
echo "  https://$SITE_HOST"
echo "  https://$APP_HOST"
