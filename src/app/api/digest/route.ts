import { NextResponse } from "next/server";
import { DEMO_ARTICLES } from "@/lib/demo-data";
import { composeDailyDigest } from "@/lib/ai/digest-composer";
import type { ArticleCard } from "@/lib/types";

export const dynamic = "force-dynamic";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapArticles(result: any[]): ArticleCard[] {
  return result.map((a) => ({
    id: a.id,
    title: a.title,
    slug: a.slug,
    description: a.description,
    sourceName: a.sourceName,
    sourceDomain: a.sourceDomain,
    sourceUrl: a.sourceUrl,
    url: a.url,
    imageUrl: a.imageUrl,
    publishedAt: a.publishedAt ? new Date(a.publishedAt) : null,
    readTime: a.readTime,
    score: a.score || 0,
    popularityScore: a.popularityScore || 0,
    categories: safeJson(a.categoriesData),
    isBookmarked: false,
  })) as ArticleCard[];
}

function safeJson(j: string | null) {
  if (!j) return [];
  try { return JSON.parse(j); } catch { return []; }
}

export async function GET() {
  try {
    let articleCards: ArticleCard[] = [];

    try {
      const { db, articles } = await import("@/lib/db");
      const { desc, gte, lt, and } = await import("drizzle-orm");

      const now = new Date();
      const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString();
      const yesterdayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1).toISOString();

      // Step 1: Try strictly yesterday
      let result = db
        .select()
        .from(articles)
        .where(
          and(
            gte(articles.publishedAt, yesterdayStart),
            lt(articles.publishedAt, todayStart)
          )
        )
        .orderBy(desc(articles.popularityScore))
        .limit(80)
        .all();

      // Step 2: Fallback to last 3 days if yesterday has nothing
      if (result.length === 0) {
        const tomorrowStart = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).toISOString();
        const threeDaysAgo = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 3).toISOString();
        result = db
          .select()
          .from(articles)
          .where(
            and(
              gte(articles.publishedAt, threeDaysAgo),
              lt(articles.publishedAt, tomorrowStart)
            )
          )
          .orderBy(desc(articles.popularityScore))
          .limit(80)
          .all();
      }

      if (result.length > 0) {
        articleCards = mapArticles(result);
      }
    } catch {
      // DB unavailable
    }

    // Fallback to demo data
    if (articleCards.length === 0) {
      articleCards = DEMO_ARTICLES;
    }

    // Date string for display
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const dateStr = `${yesterday.getFullYear()}年${yesterday.getMonth() + 1}月${yesterday.getDate()}日`;

    const digest = await composeDailyDigest(articleCards, dateStr);
    return NextResponse.json({ success: true, data: digest });
  } catch (error) {
    console.error("[Digest API] Error:", error);
    return NextResponse.json({ success: false, error: "Failed to generate digest" }, { status: 500 });
  }
}
