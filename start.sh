#!/usr/bin/env bash

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT_DIR"

docker compose up --build -d

DEFAULT_EMAIL="${DEFAULT_USER_EMAIL:-user@example.com}"
DEFAULT_PASSWORD="${DEFAULT_USER_PASSWORD:-password123}"

echo ""
echo "Project started:"
echo "- Frontend: http://localhost:5173"
echo "- Backend:  http://localhost:3000"
echo "- Adminer:  http://localhost:8080"
echo ""
echo "Identifiants de connexion"
echo "-------------------------"
echo "Application"
echo "  Email    : ${DEFAULT_EMAIL}"
echo "  Password : ${DEFAULT_PASSWORD}"
echo ""
echo "Base de donnees (Postgres / Adminer)"
echo "  Host     : localhost"
echo "  Port     : 5432"
echo "  Database : chinois"
echo "  User     : postgres"
echo "  Password : postgres"
