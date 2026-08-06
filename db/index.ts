import { drizzle } from "drizzle-orm/libsql";
import { createClient } from "@libsql/client";
import * as schema from "./schema";

// Local dev: if no TURSO_DATABASE_URL is set, falls back to a local SQLite
// file (local.db) so `npm run dev` works with zero setup.
// Production (Vercel): set TURSO_DATABASE_URL and TURSO_AUTH_TOKEN in the
// project's Environment Variables (see .env.example).
const client = createClient({
  url: process.env.TURSO_DATABASE_URL ?? "file:local.db",
  authToken: process.env.TURSO_AUTH_TOKEN,
});

const db = drizzle(client, { schema });

export async function getDb() {
  return db;
}
