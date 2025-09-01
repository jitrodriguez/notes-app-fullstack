# ---- Build stage ----
FROM node:20-slim AS builder
WORKDIR /app

# Install system deps needed for Prisma client build
RUN apt-get update && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*

# Install dependencies
COPY package*.json ./
COPY prisma ./prisma
RUN npm ci

# Generate Prisma client
RUN npm run prisma:generate

# Copy source code
COPY tsconfig*.json ./
COPY nest-cli.json ./
COPY src ./src

# Build NestJS
RUN npm run build

# Remove dev dependencies
RUN npm prune --omit=dev

# ---- Runtime stage ----
FROM node:20-slim
WORKDIR /app

# Runtime dependencies for Prisma
RUN apt-get update && apt-get install -y openssl netcat-openbsd && rm -rf /var/lib/apt/lists/*
# Added curl because is needed for healthcheck
RUN apt-get update && apt-get install curl -y
# Copy only what’s needed from builder
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/dist ./dist
COPY package*.json ./

# Entrypoint script: run migrations and start app
COPY docker-entrypoint.sh ./docker-entrypoint.sh
RUN chmod +x docker-entrypoint.sh

ENV NODE_ENV=production
# Env vars (DATABASE_URL, PORT) will be injected by docker-compose
EXPOSE 4000
ENTRYPOINT ["./docker-entrypoint.sh"]