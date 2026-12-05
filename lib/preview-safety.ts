type Environment = Readonly<Record<string, string | undefined>>;

const previewDatabase = "hidrourgencias_preview";
const previewRole = "hidrourgencias_runtime_preview";

export function previewSafetyEnabled(env: Environment = process.env) {
  return env.VERCEL_ENV === "preview" || env.VERCEL_TARGET_ENV === "preview" ||
    env.PREVIEW_SAFETY_REQUIRED === "1" || process.env.NEXT_PUBLIC_PREVIEW_SAFETY === "1";
}

export function previewStaticOnly(env: Environment = process.env) {
  return env.VERCEL_ENV === "preview" || env.VERCEL_TARGET_ENV === "preview" ||
    env.PREVIEW_STATIC_ONLY === "1" || process.env.NEXT_PUBLIC_PREVIEW_STATIC_ONLY === "1";
}

export function isVercelPreview(env: Environment = process.env) {
  return env.VERCEL === "1" && env.VERCEL_ENV === "preview" &&
    (!env.VERCEL_TARGET_ENV || env.VERCEL_TARGET_ENV === "preview");
}

function reject(reason: string): never {
  throw new Error("PostgreSQL bloqueado en Preview (" + reason + ").");
}

export function previewPostgresOptions(env: Environment) {
  if (previewStaticOnly(env)) reject("modo estático");
  if (!isVercelPreview(env)) reject("entorno");
  const host = env.PREVIEW_POSTGRES_HOST?.toLowerCase();
  if (!host || host.split(".")[0]?.endsWith("-pooler") || !/^ep-[a-z0-9-]+(?:\.[a-z0-9-]+)+\.neon\.tech$/.test(host)) reject("host autorizado");

  const connectionString = env.POSTGRES_URL || env.DATABASE_URL;
  if (!connectionString) reject("configuración ausente");
  let url: URL;
  let password: string;
  let user: string;
  try {
    url = new URL(connectionString);
    password = decodeURIComponent(url.password);
    user = decodeURIComponent(url.username);
  } catch {
    return reject("formato");
  }

  if (!["postgres:", "postgresql:"].includes(url.protocol) ||
      url.hostname.toLowerCase() !== host || (url.port && url.port !== "5432") || url.hash) {
    reject("destino");
  }
  if (url.pathname !== "/" + previewDatabase || user !== previewRole || !password || password.includes("\0")) {
    reject("base, rol o autenticación");
  }

  const parameters = [...url.searchParams.entries()];
  if (new Set(parameters.map(([key]) => key)).size !== parameters.length ||
      parameters.some(([key, value]) => key !== "sslmode" || !["require", "verify-full"].includes(value))) {
    reject("parámetros de conexión");
  }

  return {
    host, port: 5432, database: previewDatabase, user: previewRole, password,
    ssl: { rejectUnauthorized: true }, max: 1, debug: false, connect_timeout: 10,
    connection: { options: "-c default_transaction_read_only=on" },
  };
}

// This check uses explicit OIDC bound to the approved store and an existing synthetic marker.
export function previewBlobMarker(env: Environment) {
  const storeId = env.PREVIEW_BLOB_STORE_ID;
  const pathname = env.PREVIEW_BLOB_MARKER;
  const host = env.PREVIEW_BLOB_PUBLIC_HOST?.toLowerCase();
  if (previewStaticOnly(env) || !isVercelPreview(env) || !storeId || !/^store_[a-z0-9]+$/i.test(storeId) ||
      env.BLOB_STORE_ID !== storeId || env.BLOB_READ_WRITE_TOKEN ||
      !pathname || !/^preview-validation\/[a-z0-9-]{12,80}\.txt$/.test(pathname) ||
      !host || host !== storeId.slice("store_".length).toLowerCase() + ".public.blob.vercel-storage.com" ||
      env.VERCEL_BLOB_API_URL || env.NEXT_PUBLIC_VERCEL_BLOB_API_URL ||
      env.VERCEL_BLOB_API_VERSION_OVERRIDE || env.NEXT_PUBLIC_VERCEL_BLOB_API_VERSION_OVERRIDE) {
    throw new Error("Destino Blob de Preview sin acreditar.");
  }
  return { storeId, pathname, host };
}
