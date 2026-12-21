// Thin Cloudflare D1 accessor (same pattern as Samvad).
// All queries MUST be parameterized. Table/column identifiers come only from
// lib/admin-entities.ts (fixed config), never from request input.

import { getDB } from "./cf";

export async function dbReady(): Promise<boolean> {
  try {
    return !!(await getDB());
  } catch {
    return false;
  }
}

async function requireDB() {
  const db = await getDB();
  if (!db) throw new Error("D1_NOT_CONFIGURED");
  return db;
}

export async function qAll<T = Record<string, unknown>>(sql: string, params: unknown[] = []): Promise<T[]> {
  const db = await requireDB();
  const { results } = await db.prepare(sql).bind(...params).all<T>();
  return results || [];
}

export async function qFirst<T = Record<string, unknown>>(sql: string, params: unknown[] = []): Promise<T | null> {
  const db = await requireDB();
  return (await db.prepare(sql).bind(...params).first<T>()) || null;
}

export async function qRun(sql: string, params: unknown[] = []) {
  const db = await requireDB();
  return db.prepare(sql).bind(...params).run();
}

export function j<T>(value: unknown, fallback: T): T {
  if (value == null) return fallback;
  if (typeof value !== "string") return value as T;
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}
