import { notFound } from "next/navigation";
import { CATEGORIES } from "@/lib/constants";
import { ArticleCard } from "@/components/articles/article-card";
import type { ArticleCard as ArticleCardType } from "@/lib/types";

export const dynamic = "force-dynamic";

function getCategoryInfo(tag: string) {
  return CATEGORIES.find((c) => c.slug === tag);
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ tag: string }>;
}) {
  const { tag } = await params;
  const category = getCategoryInfo(tag);

  if (!category) notFound();

  return (
    <div className="max-w-[1400px] mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <div
          className="size-12 rounded-xl flex items-center justify-center text-2xl"
          style={{ backgroundColor: `${category.color}20` }}
        >
          {getCategoryEmoji(category.slug)}
        </div>
        <div>
          <h1 className="text-2xl font-bold text-text-primary">{category.name}</h1>
          <p className="text-text-secondary mt-1">
            浏览{category.name}领域的最新动态
          </p>
        </div>
      </div>

      <div className="glass-card p-16 text-center">
        <p className="text-text-secondary">
          该分类内容将在数据采集完成后自动填充。系统会使用AI自动对文章进行分类打标。
        </p>
      </div>
    </div>
  );
}

function getCategoryEmoji(slug: string): string {
  const map: Record<string, string> = {
    llm: "🧠",
    "computer-vision": "👁️",
    nlp: "💬",
    robotics: "🤖",
    "ai-ethics": "🛡️",
    "ai-agents": "✨",
    multimodal: "🔮",
    "reinforcement-learning": "📈",
    "generative-ai": "🎨",
    "ai-infrastructure": "⚡",
  };
  return map[slug] || "📄";
}
