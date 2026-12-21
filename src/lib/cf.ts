// Safe Cloudflare context access (same pattern as Samvad).
// Never throws: during builds/SSG or before bindings exist, falls back to process.env
// so the public site keeps rendering with static fallback content.

export interface D1Prepared {
  bind(...values: unknown[]): D1Prepared;
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  run(): Promise<unknown>;
}
export interface D1DatabaseLike {
  prepare(sql: string): D1Prepared;
}
export interface R2ObjectLike {
  body: ReadableStream;
  size?: number;
  httpMetadata?: { contentType?: string };
  writeHttpMetadata(headers: Headers): void;
}
export interface R2BucketLike {
  put(key: string, value: ArrayBuffer | Uint8Array, options?: { httpMetadata?: { contentType?: string } }): Promise<void>;
  get(key: string): Promise<R2ObjectLike | null>;
  delete(key: string): Promise<void>;
}
export interface CloudflareEnvLike {
  DB?: D1DatabaseLike;
  MEDIA?: R2BucketLike;
  [key: string]: unknown;
}

export async function cfContext(): Promise<{ env: CloudflareEnvLike }> {
  try {
    const { getCloudflareContext } = await import("@opennextjs/cloudflare");
    const ctx = await getCloudflareContext({ async: true });
    return { env: (ctx.env || {}) as CloudflareEnvLike };
  } catch {
    const env = (typeof process !== "undefined" ? process.env : {}) as unknown as CloudflareEnvLike;
    return { env: env || {} };
  }
}

export async function cfEnv(): Promise<CloudflareEnvLike> {
  return (await cfContext()).env;
}

export async function getDB(): Promise<D1DatabaseLike | null> {
  const env = await cfEnv();
  return env.DB || null;
}

export async function getMEDIA(): Promise<R2BucketLike | null> {
  const env = await cfEnv();
  return env.MEDIA || null;
}
