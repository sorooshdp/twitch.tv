import "dotenv/config";

const DEFAULT_PORT = 5514;
const DEFAULT_CORS_ORIGINS = ["http://localhost:5173"];
const DEFAULT_STREAM_URL_BASE = "http://localhost:8000/live/";

function parsePort(raw: string | undefined, fallback: number): number {
  if (!raw) return fallback;
  const port = Number(raw);
  return Number.isInteger(port) && port > 0 && port <= 65535 ? port : fallback;
}

function parseOrigins(raw: string | undefined): string[] {
  if (!raw) return DEFAULT_CORS_ORIGINS;
  const origins = raw
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
  return origins.length > 0 ? origins : DEFAULT_CORS_ORIGINS;
}

function withTrailingSlash(value: string): string {
  return value.endsWith("/") ? value : `${value}/`;
}

export const config = {
  port: parsePort(process.env.PORT, DEFAULT_PORT),
  mongoUrl: process.env.MONGO_URL ?? "mongodb://localhost:27017/twitch",
  tokenKey: process.env.TOKEN_KEY ?? "dev-secret-change-me",
  corsOrigins: parseOrigins(process.env.CORS_ORIGINS),
  streamUrlBase: withTrailingSlash(
    process.env.STREAM_URL_BASE ?? DEFAULT_STREAM_URL_BASE,
  ),
};
