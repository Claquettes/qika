#!/usr/bin/env bash
# Starts the local version. The dependencies are taken from the images again.
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")"

docker compose up --build --renew-anon-volumes -d

echo
echo "App      http://localhost:5173"
echo "API      http://localhost:3000/docs"
echo "Adminer  http://localhost:8080"
echo
echo "Sign in with DEFAULT_USER_EMAIL and DEFAULT_USER_PASSWORD from .env"
