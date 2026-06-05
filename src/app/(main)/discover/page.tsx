import { ArticleCard } from "@/components/articles/article-card";
import { DEMO_ARTICLES } from "@/lib/demo-data";
import type { ArticleCard as ArticleCardType } from "@/lib/types";

export const dynamic = "force-dynamic";

async function getArticles(): Promise<ArticleCardType[]> {
  try {
    const { db, articles } = await import("@/lib/db");
    const { desc } = await import("drizzle-orm");
    const result = db.select().from(articles).orderBy(desc(articles.publishedAt)).limit(60).all();
    if (result.length > 0) {
      return result.map((a) => ({
        id: a.id, title: a.title, slug: a.slug, description: a.description,
        sourceName: a.sourceName, sourceDomain: a.sourceDomain, sourceUrl: a.sourceUrl,
        url: a.url, imageUrl: a.imageUrl,
        publishedAt: a.publishedAt ? new Date(a.publishedAt) : null,
        readTime: a.readTime, score: a.score || 0, popularityScore: a.popularityScore || 0,
        categories: safeJsonParse(a.categoriesData), isBookmarked: false,
      })) as ArticleCardType[];
    }
  } catch { /* DB not available */ }
  return DEMO_ARTICLES;
}

function safeJsonParse(json: string | null) { if (!json) return []; try { return JSON.parse(json); } catch { return []; } }

export default async function DiscoverPage() {
  const articleList = await getArticles();
  return (
    <div className="max-w-[1400px] mx-auto space-y-6">
      <div><h1 className="text-2xl font-bold text-text-primary">发现</h1><p className="text-text-secondary mt-1">浏览所有AI新闻、论文和博客文章</p></div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {articleList.map((article, i) => <ArticleCard key={article.id} article={article} index={i} />)}
      </div>
    </div>
  );
}
