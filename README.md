# twitch.tv

A Twitch.tv clone split into three packages:

| Package        | Path            | Stack                                          |
| -------------- | --------------- | ---------------------------------------------- |
| `@twitch-tv/client`     | `client/`       | React, Vite, TypeScript, Tailwind, flv.js      |
| `@twitch-tv/server`     | `server/`       | Express, Mongoose, socket.io, TypeScript        |
| `@twitch-tv/rtmp-server`| `RTMP-server/`  | node-media-server (RTMP ingest + HTTP-FLV)      |

## Requirements

- Node.js 22+
- pnpm 10 (`corepack enable` or `npm i -g pnpm`)

## Getting started

```bash
pnpm install
```

Create `server/.env` (see `server/src/index.ts` for the variables it reads, e.g. `MONGO_URL`).

Run the API and the web client together:

```bash
pnpm dev
```

Individual processes:

```bash
pnpm dev:client
pnpm dev:server
pnpm dev:rtmp
```

## Scripts

| Command          | Description                                      |
| ---------------- | ------------------------------------------------ |
| `pnpm build`     | Build all workspace packages                     |
| `pnpm typecheck` | Type-check all workspace packages                |
| `pnpm lint`      | Lint the repo with Biome                         |
| `pnpm format`    | Format the repo with Biome                       |
| `pnpm check`     | Run Biome lint + format checks                   |
| `pnpm clean`     | Remove build output                              |
