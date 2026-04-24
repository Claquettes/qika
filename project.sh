#!/usr/bin/env bash

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

usage() {
  echo "Usage: ./project.sh {start|stop|test}"
}

start() {
  cd "$ROOT_DIR"
  docker compose up --build -d
  echo "Project started:"
  echo "- Frontend: http://localhost:5173"
  echo "- Backend:  http://localhost:3000"
}

stop() {
  cd "$ROOT_DIR"
  docker compose down
  echo "Project stopped."
}

test_all() {
  cd "$ROOT_DIR"
  npm run test
}

if [[ $# -ne 1 ]]; then
  usage
  exit 1
fi

case "$1" in
  start) start ;;
  stop) stop ;;
  test) test_all ;;
  *)
    usage
    exit 1
    ;;
esac
