# twitch.tv

A Twitch.tv clone split into three packages:

| Package                  | Path           | Stack                                      |
| ------------------------ | -------------- | ------------------------------------------ |
| `@twitch-tv/client`      | `client/`      | React, Vite, TypeScript, Tailwind, flv.js  |
| `@twitch-tv/server`      | `server/`      | Express, Mongoose, socket.io, TypeScript   |
| `@twitch-tv/rtmp-server` | `RTMP-server/` | node-media-server (RTMP ingest + HTTP-FLV) |

## Requirements

- Node.js 22+
- pnpm 10 (`corepack enable` or `npm i -g pnpm`)
- Docker + Docker Compose (local MongoDB and RTMP server)

## Getting started

```bash
pnpm install

# Optional: local defaults already match the services below
cp server/.env.example server/.env
cp client/.env.example client/.env

# MongoDB on 27017 and RTMP/HTTP-FLV on 1935/8000/8443
docker compose up -d

# API (http://localhost:5514) and client (http://localhost:5173)
pnpm dev
```

## Streaming locally

1. Sign up in the client and open **Settings** to find your stream key.
2. Publish a stream to `rtmp://localhost:1935/live/<streamKey>`, for example:

   ```bash
   ffmpeg -re \
     -f lavfi -i testsrc=size=1280x720:rate=30 \
     -f lavfi -i sine=frequency=440 \
     -c:v libx264 -preset veryfast -tune zerolatency \
     -c:a aac -f flv \
     rtmp://localhost:1935/live/<streamKey>
   ```

   Or in OBS use server `rtmp://localhost:1935/live` and the stream key.
3. The stream is served over HTTP-FLV at
   `http://localhost:8000/live/<streamKey>.flv` and the channel page plays it with
   `flv.js`.

## Configuration

### Server (`server/.env`)

| Variable          | Default                            | Description                                              |
| ----------------- | ---------------------------------- | -------------------------------------------------------- |
| `PORT`            | `5514`                             | API / socket.io port                                     |
| `MONGO_URL`       | `mongodb://localhost:27017/twitch` | MongoDB connection string                                |
| `TOKEN_KEY`       | `dev-secret-change-me`             | JWT signing secret (set in production)                   |
| `CORS_ORIGINS`    | `http://localhost:5173`            | Comma-separated allowed browser origins                  |
| `STREAM_URL_BASE` | `http://localhost:8000/live/`      | Public HTTP-FLV base URL (`<streamKey>.flv` is appended) |

### Client (`client/.env`)

| Variable            | Default                             | Description                |
| ------------------- | ----------------------------------- | -------------------------- |
| `VITE_API_BASE_URL` | `http://localhost:5514/api`         | REST API base URL          |
| `VITE_SOCKET_URL`   | `http://localhost:5514`             | socket.io server URL       |
| `VITE_STREAMS_URL`  | `http://localhost:8000/api/streams` | Live streams list endpoint |

### RTMP server

| Variable                   | Default                    | Description                          |
| -------------------------- | -------------------------- | ------------------------------------ |
| `RTMP_PORT`                | `1935`                     | RTMP ingest port                     |
| `HTTP_PORT`                | `8000`                     | HTTP-FLV and `/api/streams` port     |
| `HTTPS_PORT`               | `8443`                     | HTTPS-FLV port                       |
| `HTTPS_KEY` / `HTTPS_CERT` | `./key.pem` / `./cert.pem` | TLS files relative to `RTMP-server/` |
| `ALLOW_ORIGIN`             | `*`                        | CORS origin for the HTTP-FLV server  |
| `LOG_TYPE`                 | `3`                        | node-media-server log level          |

## Scripts

| Command           | Description                                         |
| ----------------- | --------------------------------------------------- |
| `pnpm build`      | Build all workspace packages                        |
| `pnpm typecheck`  | Type-check all workspace packages                   |
| `pnpm lint`       | Lint the repo with Biome                            |
| `pnpm format`     | Format the repo with Biome                          |
| `pnpm check`      | Run Biome lint + format checks                      |
| `pnpm clean`      | Remove build output                                 |
| `pnpm dev:client` | Run the Vite client only                            |
| `pnpm dev:server` | Run the API only                                    |
| `pnpm dev:rtmp`   | Run the RTMP server on the host (instead of Docker) |
