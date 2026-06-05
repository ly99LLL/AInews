import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { AiSummary } from "@/components/articles/ai-summary";
import { formatSmartDate } from "@/lib/utils/date";
import { DEMO_ARTICLES, getDemoArticleDetail } from "@/lib/demo-data";
import { ArrowLeft, ExternalLink, Bookmark, Clock, Share2, User, Calendar } from "lucide-react";

export const dynamic = "force-dynamic";

interface ArticleData {
  title: string;
  description: string | null;
  content: string | null;
  author: string | null;
  sourceName: string;
  sourceUrl: string;
  url: string;
  readTime: number | null;
  publishedAt: string | Date | null;
  categories: { name: string; slug: string; color: string }[];
}

async function getArticle(slug: string): Promise<{
  article: ArticleData;
  related: { id: string; title: string; slug: string }[];
} | null> {
  try {
    const { db, articles } = await import("@/lib/db");
    const { eq } = await import("drizzle-orm");

    const result = db
      .select()
      .from(articles)
      .where(eq(articles.slug, slug))
      .limit(1)
      .all();

    if (result.length > 0) {
      const a = result[0];
      // Get related
      const related = db
        .select({ id: articles.id, title: articles.title, slug: articles.slug })
        .from(articles)
        .where(eq(articles.sourceName, a.sourceName))
        .limit(6)
        .all()
        .filter((r) => r.id !== a.id);

      return {
        article: {
          title: a.title,
          description: a.description,
          content: a.content,
          author: a.author,
          sourceName: a.sourceName,
          sourceUrl: a.sourceUrl,
          url: a.url,
          readTime: a.readTime,
          publishedAt: a.publishedAt,
          categories: parseCategories(a.categoriesData),
        },
        related: related.map((r) => ({ id: r.id, title: r.title, slug: r.slug })),
      };
    }
  } catch {
    // DB not available, use demo
  }

  // Fallback to demo
  const demo = getDemoArticleDetail(slug);
  if (demo) return demo;

  const demoArticle = DEMO_ARTICLES.find((a) => a.slug === slug);
  if (demoArticle) {
    return {
      article: {
        title: demoArticle.title,
        description: demoArticle.description || "",
        content: demoArticle.description || "",
        author: null,
        sourceName: demoArticle.sourceName,
        sourceUrl: demoArticle.sourceUrl,
        url: demoArticle.url,
        readTime: demoArticle.readTime,
        publishedAt: demoArticle.publishedAt?.toISOString() || null,
        categories: demoArticle.categories,
      },
      related: DEMO_ARTICLES.filter((a) => a.id !== demoArticle.id)
        .slice(0, 5)
        .map((a) => ({ id: a.id, title: a.title, slug: a.slug })),
    };
  }

  return null;
}

function parseCategories(json: string | null): { name: string; slug: string; color: string }[] {
  if (!json) return [];
  try { return JSON.parse(json); } catch { return []; }
}

function getBadgeVariant(name: string) {
  if (name.startsWith("ArXiv")) return "research" as const;
  if (name.includes("Reddit")) return "social" as const;
  if (["OpenAI", "Anthropic", "DeepMind", "Meta", "Hugging Face"].some((s) => name.includes(s)))
    return "blog" as const;
  return "news" as const;
}

export default async function ArticleDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = await getArticle(slug);
  if (!data) notFound();
  const { article, related } = data;

  return (
    <div className="min-h-screen bg-bg-base grid-bg">
      <div className="fixed inset-0 pointer-events-none z-0 gradient-bg-subtle" />
      <div className="relative z-10 max-w-4xl mx-auto px-6 py-8">
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary transition-colors">
            <ArrowLeft className="size-4" />返回首页
          </Link>
        </div>

        <article className="glass-card p-8 md:p-10 mb-8">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <Badge variant={getBadgeVariant(article.sourceName)}>{article.sourceName}</Badge>
            {article.readTime && (
              <span className="flex items-center gap-1.5 text-xs text-text-muted"><Clock className="size-3" />{article.readTime} 分钟阅读</span>
            )}
            {article.publishedAt && (
              <span className="flex items-center gap-1.5 text-xs text-text-muted"><Calendar className="size-3" />{formatSmartDate(article.publishedAt)}</span>
            )}
          </div>

          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-text-primary mb-4 leading-tight">{article.title}</h1>

          {article.author && (
            <div className="flex items-center gap-2 text-sm text-text-secondary mb-6"><User className="size-4" />{article.author}</div>
          )}

          {article.categories.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {article.categories.map((cat) => (
                <Link key={cat.slug} href={`/category/${cat.slug}`} className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium border hover:opacity-80" style={{ color: cat.color, borderColor: `${cat.color}30`, backgroundColor: `${cat.color}10` }}>{cat.name}</Link>
              ))}
            </div>
          )}

          {article.description && (
            <div className="mb-6 p-5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
              <h3 className="text-sm font-semibold text-text-secondary mb-2 uppercase tracking-wider">摘要</h3>
              <p className="text-text-secondary leading-relaxed">{article.description}</p>
            </div>
          )}

          <div className="mb-6">
            <AiSummary title={article.title} description={article.description || ""} content={article.content || ""} />
          </div>

          {article.content && article.content !== article.description && (
            <div className="prose prose-invert max-w-none">
              <div className="text-text-secondary leading-relaxed whitespace-pre-wrap" dangerouslySetInnerHTML={{ __html: article.content }} />
            </div>
          )}

          <Separator className="my-6" />

          <div className="flex flex-wrap items-center gap-3">
            <a href={article.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent-primary text-white text-sm font-medium hover:bg-accent-primary/90 transition-all shadow-lg shadow-accent-primary/25">
              <ExternalLink className="size-4" />查看原文
            </a>
            <Button variant="secondary" size="default"><Bookmark className="size-4" />收藏</Button>
            <Button variant="ghost" size="default"><Share2 className="size-4" />分享</Button>
          </div>
        </article>

        {related.length > 0 && (
          <section className="glass-card p-8">
            <h3 className="text-lg font-semibold text-text-primary mb-4">相关文章</h3>
            <div className="space-y-3">
              {related.map((r) => (
                <Link key={r.id} href={`/article/${r.slug}`} className="block p-4 rounded-xl hover:bg-white/[0.04] transition-colors border border-transparent hover:border-white/[0.06]">
                  <h4 className="text-sm font-medium text-text-primary line-clamp-1">{r.title}</h4>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
