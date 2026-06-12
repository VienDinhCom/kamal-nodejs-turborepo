ARG NODE_VERSION=24
FROM node:${NODE_VERSION}-slim AS base

# Stage 1: Prepare
FROM base AS prepare

WORKDIR /app

RUN npm install -g turbo
COPY . .

RUN turbo prune web --docker


# Stage 2: Build
FROM base AS builder

ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable

WORKDIR /app

COPY --from=prepare /app/out/json/ .
ENV PNPM_CONFIG_MINIMUM_RELEASE_AGE=0
RUN pnpm install

COPY . .

WORKDIR /app/apps/web
RUN pnpm run build


# Stage 3: Production runtime
FROM base AS runner

WORKDIR /home/node/web

COPY --from=builder --chown=node:node /app/apps/web/.output /home/node/web
# COPY --from=builder --chown=node:node /app/packages/postgres/src/migrations /home/node/web/migrations

USER node

EXPOSE 3000
ENV NODE_ENV=production
ENV PORT=3000
ENV HOST=0.0.0.0

CMD ["node", "server/index.mjs"]
