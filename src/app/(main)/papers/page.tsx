import { ArticleCard } from "@/components/articles/article-card";
import { DEMO_ARTICLES } from "@/lib/demo-data";
import { FileText } from "lucide-react";
import type { ArticleCard as ArticleCardType } from "@/lib/types";

export const dynamic = "force-dynamic";

async function getPapers(): Promise<ArticleCardType[]> {
  try {
    const { db, articles } = await import("@/lib/db");
    const { desc } = await import("drizzle-orm");
    const result = db.select().from(articles).orderBy(desc(articles.publishedAt)).limit(60).all();
    const papers = result.filter((a) => a.sourceName.startsWith("ArXiv"));
    if (papers.length > 0) {
      return papers.map((a) => ({
        id: a.id, title: a.title, slug: a.slug, description: a.description,
        sourceName: a.sourceName, sourceDomain: a.sourceDomain, sourceUrl: a.sourceUrl,
        url: a.url, imageUrl: a.imageUrl,
        publishedAt: a.publishedAt ? new Date(a.publishedAt) : null,
        readTime: a.readTime, score: a.score || 0, popularityScore: a.popularityScore || 0,
        categories: [{ name: "Research", slug: "research", color: "#a855f7" }], isBookmarked: false,
      })) as ArticleCardType[];
    }
  } catch {}
  return DEMO_ARTICLES.filter((a) => a.sourceName.startsWith("ArXiv"));
}

export default async function PapersPage() {
  const papers = await getPapers();
  return (
    <div className="max-w-[1400px] mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="size-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center"><FileText className="size-5 text-white" /></div>
        <div><h1 className="text-2xl font-bold text-text-primary">研究论文</h1><p className="text-text-secondary mt-1">ArXiv最新AI/ML论文</p></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {papers.map((paper, i) => <ArticleCard key={paper.id} article={paper} index={i} />)}
      </div>
    </div>
  );
}
