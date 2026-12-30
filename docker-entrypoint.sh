#!/bin/sh
set -e
echo "Starting Node.js App in ${NODE_ENV} mode..."
mkdir -p /app/uploads
exec "$@"
