"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArticleCard, ArticleCardSkeleton } from "@/components/articles/article-card";
import type { ArticleCard as ArticleCardType } from "@/lib/types";
import { Flame, Clock, FileText } from "lucide-react";
import { cn } from "@/lib/utils/cn";

const TABS = [
  { key: "latest", label: "最新", icon: Clock },
  { key: "trending", label: "趋势", icon: Flame },
  { key: "papers", label: "论文", icon: FileText },
] as const;

interface ArticleFeedProps {
  initialArticles: ArticleCardType[];
}

export function ArticleFeed({ initialArticles }: ArticleFeedProps) {
  const [articles] = useState<ArticleCardType[]>(initialArticles);
  const [activeTab, setActiveTab] = useState<string>("latest");
  const [loading] = useState(false);

  const filteredArticles =
    activeTab === "papers"
      ? articles.filter((a) => a.sourceName.startsWith("ArXiv"))
      : activeTab === "trending"
        ? [...articles].sort((a, b) => b.popularityScore - a.popularityScore)
        : articles;

  return (
    <section>
      {/* Tab bar */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-1 p-1 rounded-xl bg-white/[0.03] border border-white/[0.05]">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                activeTab === tab.key
                  ? "bg-accent-primary/20 text-accent-primary shadow-sm"
                  : "text-text-secondary hover:text-text-primary"
              )}
            >
              <tab.icon className="size-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {!loading && (
          <span className="text-xs text-text-muted">
            {filteredArticles.length} 篇文章
          </span>
        )}
      </div>

      {/* Article grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {Array.from({ length: 9 }).map((_, i) => (
            <ArticleCardSkeleton key={i} />
          ))}
        </div>
      ) : filteredArticles.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredArticles.map((article, i) => (
            <ArticleCard key={article.id} article={article} index={i} />
          ))}
        </div>
      )}
    </section>
  );
}

function EmptyState() {
  return (
    <motion.div
      className="glass-card p-16 text-center"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <div className="text-6xl mb-4">🚀</div>
      <h3 className="text-xl font-semibold text-text-primary mb-2">
        AI信息流正在构建中...
      </h3>
      <p className="text-text-secondary max-w-md mx-auto mb-6">
        我们正在从全球20+数据源收集最新AI资讯。请确保数据库运行中，然后触发数据采集。
      </p>
      <div className="flex items-center justify-center gap-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-xs text-cyan-400">
          <span className="relative flex size-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex rounded-full size-2 bg-cyan-500" />
          </span>
          数据采集中...
        </span>
      </div>
    </motion.div>
  );
}
