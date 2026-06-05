import { HeroSection } from "@/components/feed/hero-section";
import { ArticleFeed } from "@/components/feed/article-feed";
import { DEMO_ARTICLES, DEMO_STATS } from "@/lib/demo-data";
import type { ArticleCard as ArticleCardType, SiteStats } from "@/lib/types";

export const dynamic = "force-dynamic";

// Auto-start background scheduler on first page load
let schedulerStarted = false;
async function ensureScheduler() {
  if (schedulerStarted) return;
  schedulerStarted = true;
  try {
    const { startScheduler } = await import("@/lib/feeds/scheduler");
    startScheduler().catch(() => {});
  } catch {}
}

async function getInitialData(): Promise<{
  articles: ArticleCardType[];
  stats: SiteStats;
  isLive: boolean;
}> {
  // Start auto-fetch in background (first load only)
  ensureScheduler();
  try {
    const { db, articles, isDatabaseConnected } = await import("@/lib/db");

    if (!isDatabaseConnected()) {
      return { articles: DEMO_ARTICLES, stats: DEMO_STATS, isLive: false };
    }

    const { desc, gte } = await import("drizzle-orm");

    // Last 30 days for homepage hot topics
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();

    const dbArticles = db
      .select()
      .from(articles)
      .where(gte(articles.publishedAt, thirtyDaysAgo))
      .orderBy(desc(articles.publishedAt))
      .limit(100)
      .all();

    if (dbArticles.length === 0) {
      return { articles: DEMO_ARTICLES, stats: DEMO_STATS, isLive: false };
    }

    // Background fetch
    try {
      const { fetchAllFeeds, seedFeedSources } = await import("@/lib/feeds/fetcher");
      seedFeedSources().catch(() => {});
      fetchAllFeeds().catch(() => {});
    } catch {}

    const articleCards: ArticleCardType[] = dbArticles.map((a) => ({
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
      categories: parseCategoriesJson(a.categoriesData),
      isBookmarked: false,
    }));

    // Count today's articles
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayStr = today.toISOString();
    const todayCount = dbArticles.filter((a) => a.fetchedAt && a.fetchedAt >= todayStr).length;

    return {
      articles: articleCards,
      stats: {
        totalArticles: dbArticles.length,
        todayArticles: todayCount || dbArticles.length,
        activeSources: 20,
        totalCategories: 10,
      },
      isLive: true,
    };
  } catch {
    return { articles: DEMO_ARTICLES, stats: DEMO_STATS, isLive: false };
  }
}

function parseCategoriesJson(json: string | null): { name: string; slug: string; color: string }[] {
  if (!json) return [];
  try {
    return JSON.parse(json);
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const { articles, stats, isLive } = await getInitialData();

  return (
    <div className="max-w-[1400px] mx-auto space-y-8">
      <HeroSection stats={stats} />
      {!isLive && (
        <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-sm text-cyan-400">
          <span className="relative flex size-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex rounded-full size-2 bg-cyan-500" />
          </span>
          演示模式 — 运行 <code className="px-1.5 py-0.5 rounded bg-cyan-500/10 text-xs">npm run seed</code> 拉取实时AI新闻数据
        </div>
      )}
      {isLive && (
        <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-sm text-emerald-400">
          <span className="relative flex size-2">
            <span className="relative inline-flex rounded-full size-2 bg-emerald-500" />
          </span>
          实时数据 · {stats.totalArticles} 篇文章 · {stats.todayArticles} 篇今日更新
        </div>
      )}
      <ArticleFeed initialArticles={articles} />
    </div>
  );
}
