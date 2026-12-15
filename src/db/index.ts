import { neon } from "@neondatabase/serverless";
import { drizzle, type NeonHttpDatabase } from "drizzle-orm/neon-http";
import * as schema from "./schema";

let cachedDb: NeonHttpDatabase<typeof schema> | null = null;

/**
 * Returns a server-only Drizzle ORM client backed by Neon HTTP.
 * Initialized lazily so module imports during build do not fail if DATABASE_URL is unset.
 */
export function getDb(): NeonHttpDatabase<typeof schema> {
  if (typeof window !== "undefined") {
    throw new Error("Database client cannot be imported in client code.");
  }

  if (cachedDb) {
    return cachedDb;
  }

  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is not configured.");
  }

  const sql = neon(databaseUrl);
  cachedDb = drizzle(sql, { schema });
  return cachedDb;
}

export * from "./schema";
