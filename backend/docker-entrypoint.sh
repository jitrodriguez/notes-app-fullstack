#!/usr/bin/env bash
set -e

# Wait for the DB if needed (simple loop)
if [ -n "$WAIT_FOR_DB" ]; then
  echo "⏳ Waiting for DB at $WAIT_FOR_DB..."
  # WAIT_FOR_DB="host:port" (e.g., db:5432)
  until nc -z $(echo $WAIT_FOR_DB | cut -d: -f1) $(echo $WAIT_FOR_DB | cut -d: -f2); do
    sleep 1
  done
fi

# Run Prisma migrations
echo "🔧 Running prisma migrate deploy..."
npm run prisma:migrate:deploy || true

echo "🚀 Starting API..."
# If your build generates dist/src/main.js, adjust this line:
node dist/src/main.js
# or: node dist/src/main.js