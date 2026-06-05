import { ArticleCard } from "@/components/articles/article-card";
import { DEMO_ARTICLES } from "@/lib/demo-data";
import { Search } from "lucide-react";
import type { ArticleCard as ArticleCardType } from "@/lib/types";

export const dynamic = "force-dynamic";

async function searchArticles(query: string): Promise<ArticleCardType[]> {
  if (!query) return [];
  const q = query.toLowerCase();

  try {
    const { db, articles } = await import("@/lib/db");
    const { desc, or, like } = await import("drizzle-orm");
    const pattern = `%${query}%`;

    const result = db
      .select()
      .from(articles)
      .where(
        or(like(articles.title, pattern), like(articles.description, pattern), like(articles.content, pattern))
      )
      .orderBy(desc(articles.publishedAt))
      .limit(40)
      .all();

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

  return DEMO_ARTICLES.filter(
    (a) =>
      a.title.toLowerCase().includes(q) ||
      (a.description && a.description.toLowerCase().includes(q)) ||
      a.sourceName.toLowerCase().includes(q)
  );
}

function safeJson(j: string | null) { if (!j) return []; try { return JSON.parse(j); } catch { return []; } }

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  const results = q ? await searchArticles(q) : [];

  return (
    <div className="max-w-[1400px] mx-auto space-y-6">
      <div><h1 className="text-2xl font-bold text-text-primary">搜索</h1><p className="text-text-secondary mt-1">{q ? `搜索 "${q}" 的结果` : "输入关键词搜索AI新闻和论文"}</p></div>

      <form className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-text-muted" />
          <input name="q" defaultValue={q || ""} placeholder="搜索AI新闻、论文、技术博客..." className="w-full h-12 pl-12 pr-4 rounded-2xl border border-white/[0.1] bg-white/[0.04] backdrop-blur-xl text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-primary/50 focus:shadow-[0_0_20px_rgba(168,85,247,0.1)] transition-all" />
        </div>
        <button type="submit" className="px-6 h-12 rounded-2xl bg-accent-primary text-white font-medium hover:bg-accent-primary/90 transition-all shadow-lg shadow-accent-primary/25">搜索</button>
      </form>

      {results.length > 0 ? (
        <>
          <p className="text-sm text-text-muted">找到 {results.length} 条结果</p>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {results.map((article, i) => <ArticleCard key={article.id} article={article} index={i} />)}
          </div>
        </>
      ) : q ? (
        <div className="glass-card p-16 text-center">
          <Search className="size-16 text-text-muted mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-text-primary mb-2">没有找到结果</h3>
          <p className="text-text-secondary">试试更宽泛的搜索词</p>
        </div>
      ) : null}
    </div>
  );
}
