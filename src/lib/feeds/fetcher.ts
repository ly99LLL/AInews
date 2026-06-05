import { db, articles, feedSources, isDatabaseConnected } from "../db";
import { eq, and } from "drizzle-orm";
import { DEFAULT_FEED_SOURCES } from "./sources";
import { parseFeed } from "./parser";
import { normalizeArticle, type RawFeedItem } from "./normalizer";
import { generateContentHash } from "./deduplicator";
import type { FeedSourceConfig } from "../types";

const USER_AGENT =
  "AINEWS/1.0 (AI News Aggregator)";

async function fetchUrl(url: string): Promise<string> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);

  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent": USER_AGENT,
        Accept: "application/rss+xml, application/atom+xml, application/xml, text/xml, application/json",
      },
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    return await response.text();
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchFeedSource(
  source: FeedSourceConfig
): Promise<{ fetched: number; new: number; duplicates: number; errors: number }> {
  let fetched = 0;
  let newArticles = 0;
  let duplicates = 0;
  let errors = 0;

  try {
    console.log(`[Fetcher] Fetching ${source.name}...`);
    const content = await fetchUrl(source.url);
    const rawItems: RawFeedItem[] = await parseFeed(content, source);
    fetched = rawItems.length;

    for (const raw of rawItems) {
      try {
        if (!raw.title || !raw.url) continue;

        // Date validation: reject too old or future dates
        if (raw.publishedAt) {
          const pubDate = new Date(raw.publishedAt);
          if (isNaN(pubDate.getTime())) {
            // Invalid date — skip
            continue;
          }
          // Reject older than 30 days
          const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
          if (pubDate < thirtyDaysAgo) {
            continue;
          }
          // Reject future dates (more than 1 day ahead = timezone errors)
          const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000);
          if (pubDate > tomorrow) {
            continue;
          }
        }

        const normalized = normalizeArticle(raw);

        // Check for existing article by URL + source
        const existing = db
          .select({ id: articles.id })
          .from(articles)
          .where(
            and(
              eq(articles.url, normalized.url),
              eq(articles.sourceName, source.name)
            )
          )
          .limit(1)
          .all();

        if (existing.length > 0) {
          duplicates++;
          continue;
        }

        // Insert article - store categories as JSON string
        db.insert(articles)
          .values({
            title: normalized.title,
            slug: normalized.slug,
            url: normalized.url,
            description: normalized.description,
            content: normalized.content,
            author: normalized.author,
            publishedAt: normalized.publishedAt?.toISOString() || null,
            imageUrl: normalized.imageUrl,
            sourceName: normalized.sourceName,
            sourceUrl: normalized.sourceUrl,
            sourceDomain: normalized.sourceDomain,
            readTime: normalized.readTime,
            wordCount: normalized.wordCount,
            language: normalized.language,
            metadata: JSON.stringify(normalized.metadata),
            categoriesData: "[]",
          })
          .run();

        newArticles++;
      } catch (itemError) {
        errors++;
      }
    }

    console.log(`[Fetcher] ${source.name}: fetched=${fetched} new=${newArticles} dup=${duplicates} err=${errors}`);
  } catch (error) {
    console.error(`[Fetcher] Error fetching ${source.name}:`, (error as Error).message);
    errors++;
  }

  return { fetched, new: newArticles, duplicates, errors };
}

export async function fetchAllFeeds(): Promise<{
  total: { fetched: number; new: number; duplicates: number; errors: number };
  sources: Record<string, { fetched: number; new: number; duplicates: number; errors: number }>;
}> {
  const results: Record<string, { fetched: number; new: number; duplicates: number; errors: number }> = {};
  const total = { fetched: 0, new: 0, duplicates: 0, errors: 0 };

  for (const source of DEFAULT_FEED_SOURCES) {
    const result = await fetchFeedSource(source);
    results[source.name] = result;
    total.fetched += result.fetched;
    total.new += result.new;
    total.duplicates += result.duplicates;
    total.errors += result.errors;
    // Be polite to servers
    await new Promise((r) => setTimeout(r, 800));
  }

  console.log(`\n[Fetcher] DONE: fetched=${total.fetched} new=${total.new} dup=${total.duplicates} err=${total.errors}`);
  return { total, sources: results };
}

export async function seedFeedSources(): Promise<void> {
  for (const source of DEFAULT_FEED_SOURCES) {
    const existing = db
      .select({ id: feedSources.id })
      .from(feedSources)
      .where(eq(feedSources.url, source.url))
      .limit(1)
      .all();

    if (existing.length === 0) {
      db.insert(feedSources)
        .values({
          name: source.name,
          url: source.url,
          type: source.type,
          sourceType: source.sourceType,
          category: source.category || null,
          logoUrl: source.logoUrl || null,
          fetchInterval: source.fetchInterval || 300,
          config: source.config ? JSON.stringify(source.config) : null,
        })
        .run();
      console.log(`[Seeder] Added source: ${source.name}`);
    }
  }
}
