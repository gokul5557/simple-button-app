#!/bin/sh
set -eu

started_at=$(date -u '+%Y-%m-%dT%H:%M:%SZ')
printf '{"startedAt":"%s"}\n' "$started_at" > /usr/share/nginx/html/deployment.json

exec "$@"
