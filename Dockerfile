FROM node:22-bookworm-slim

ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    CHROMIUM_PATH=/usr/bin/chromium \
    CHROMIUM_SANDBOX=0 \
    REQUIRE_RENDER_LOGIN=1

WORKDIR /app
COPY --chmod=644 package.json package-lock.json ./
COPY --chmod=644 index.html render-server.mjs render-video.mjs ./
RUN apt-get update \
    && apt-get install -y --no-install-recommends ca-certificates chromium ffmpeg fonts-liberation fonts-noto-core \
    && rm -rf /var/lib/apt/lists/* \
    && npm ci --omit=dev --no-audit --no-fund

USER node
EXPOSE 3000
CMD ["node", "render-server.mjs"]
