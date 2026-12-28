FROM node:22-alpine

RUN corepack enable

WORKDIR /app

COPY package.json pnpm-workspace.yaml pnpm-lock.yaml ./
COPY client/package.json ./client/
COPY server/package.json ./server/
COPY RTMP-server/package.json ./RTMP-server/

RUN pnpm install --filter @twitch-tv/rtmp-server --frozen-lockfile --prod

COPY RTMP-server ./RTMP-server

WORKDIR /app/RTMP-server

EXPOSE 1935 8000 8443

CMD ["node", "index.js"]
