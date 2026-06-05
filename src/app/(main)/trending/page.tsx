import { ArticleCard } from "@/components/articles/article-card";
import { DEMO_ARTICLES } from "@/lib/demo-data";
import { Flame } from "lucide-react";
import type { ArticleCard as ArticleCardType } from "@/lib/types";

export const dynamic = "force-dynamic";

async function getTrending(): Promise<ArticleCardType[]> {
  try {
    const { db, articles } = await import("@/lib/db");
    const { desc } = await import("drizzle-orm");
    const result = db.select().from(articles).orderBy(desc(articles.popularityScore)).limit(30).all();
    if (result.length > 0) {
      return result.map((a) => ({
        id: a.id, title: a.title, slug: a.slug, description: a.description,
        sourceName: a.sourceName, sourceDomain: a.sourceDomain, sourceUrl: a.sourceUrl,
        url: a.url, imageUrl: a.imageUrl,
        publishedAt: a.publishedAt ? new Date(a.publishedAt) : null,
        readTime: a.readTime, score: a.score || 0, popularityScore: a.popularityScore || 0,
        categories: safeJson(a.categoriesData), isBookmarked: false,
      })) as ArticleCardType[];
    }
  } catch {}
  return [...DEMO_ARTICLES].sort((a, b) => b.popularityScore - a.popularityScore);
}
function safeJson(j: string | null) { if (!j) return []; try { return JSON.parse(j); } catch { return []; } }

export default async function TrendingPage() {
  const list = await getTrending();
  return (
    <div className="max-w-[1400px] mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="size-10 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center"><Flame className="size-5 text-white" /></div>
        <div><h1 className="text-2xl font-bold text-text-primary">趋势热点</h1><p className="text-text-secondary mt-1">当前最受关注的AI话题和文章</p></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {list.map((article, i) => <ArticleCard key={article.id} article={article} index={i} />)}
      </div>
    </div>
  );
}
