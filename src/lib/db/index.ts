import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import * as schema from "./schema";
import path from "node:path";
import fs from "node:fs";

const DB_PATH = path.join(process.cwd(), "data", "ainews.db");

// Ensure data directory exists
const dataDir = path.dirname(DB_PATH);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const sqlite = new Database(DB_PATH);

// Enable WAL mode for better concurrent performance
sqlite.pragma("journal_mode = WAL");
sqlite.pragma("foreign_keys = ON");

export const db = drizzle(sqlite, { schema });

export function isDatabaseConnected(): boolean {
  try {
    sqlite.prepare("SELECT 1").get();
    // Check if articles table has data
    const row = sqlite.prepare("SELECT COUNT(*) as count FROM article").get() as { count: number };
    return row.count > 0;
  } catch {
    return false;
  }
}

export function getDatabaseStats(): { articleCount: number; sourceCount: number } {
  try {
    const articleCount = (sqlite.prepare("SELECT COUNT(*) as count FROM article").get() as { count: number }).count;
    const sourceCount = (sqlite.prepare("SELECT COUNT(*) as count FROM feed_source").get() as { count: number }).count;
    return { articleCount, sourceCount };
  } catch {
    return { articleCount: 0, sourceCount: 0 };
  }
}

export * from "./schema";
