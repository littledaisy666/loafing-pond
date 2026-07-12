const defaultClientOrigin = 'http://localhost:5173';
const rawCorsOrigin: string = process.env.CORS_ORIGIN ?? process.env.CLIENT_ORIGIN ?? defaultClientOrigin;

export const config = {
  port: Number(process.env.PORT ?? 4000),
  corsOrigin: rawCorsOrigin,
  allowedOrigins: rawCorsOrigin
    .split(',')
    .map((origin: string) => origin.trim())
    .filter(Boolean),
};

export function isOriginAllowed(origin: string | undefined) {
  if (!origin) return true;
  if (config.allowedOrigins.includes('*')) return true;
  return config.allowedOrigins.includes(origin);
}
