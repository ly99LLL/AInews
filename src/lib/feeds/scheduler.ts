/**
 * Background feed scheduler.
 * Auto-fetches on startup and then every N minutes.
 * Runs within the Next.js server process — no separate worker needed.
 */

import { fetchAllFeeds, seedFeedSources } from "./fetcher";
import { isDatabaseConnected } from "../db";

const FETCH_INTERVAL_MS = 30 * 60 * 1000; // 30 minutes
let timer: ReturnType<typeof setInterval> | null = null;
let running = false;
let lastFetchTime: Date | null = null;

export function getLastFetchTime(): Date | null {
  return lastFetchTime;
}

export function isSchedulerRunning(): boolean {
  return running;
}

export async function runFetchNow(): Promise<{
  fetched: number;
  new: number;
  errors: number;
}> {
  console.log("[Scheduler] Manual fetch triggered...");
  try {
    await seedFeedSources();
    const result = await fetchAllFeeds();
    lastFetchTime = new Date();
    console.log(`[Scheduler] Done: ${result.total.new} new articles`);
    return {
      fetched: result.total.fetched,
      new: result.total.new,
      errors: result.total.errors,
    };
  } catch (error) {
    console.error("[Scheduler] Fetch failed:", error);
    return { fetched: 0, new: 0, errors: 1 };
  }
}

export async function startScheduler(): Promise<void> {
  if (running) return;
  running = true;
  console.log("[Scheduler] Starting background fetch scheduler (every 30 min)...");

  // Auto-seed and fetch on startup
  const hasData = isDatabaseConnected();
  if (!hasData) {
    console.log("[Scheduler] Empty database detected, running initial seed...");
  }

  await runFetchNow();

  // Schedule periodic fetches
  timer = setInterval(async () => {
    console.log("[Scheduler] Periodic fetch triggered...");
    await runFetchNow();
  }, FETCH_INTERVAL_MS);
}

export function stopScheduler(): void {
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
  running = false;
}
