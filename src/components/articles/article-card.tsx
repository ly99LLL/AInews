"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ExternalLink, Bookmark, BookmarkCheck, Clock, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils/cn";
import { formatSmartDate } from "@/lib/utils/date";
import type { ArticleCard as ArticleCardType } from "@/lib/types";
import { useState } from "react";

interface ArticleCardProps {
  article: ArticleCardType;
  index?: number;
  onBookmark?: (id: string) => void;
}

export function ArticleCard({ article, index = 0, onBookmark }: ArticleCardProps) {
  const [isBookmarked, setIsBookmarked] = useState(article.isBookmarked);

  const handleBookmark = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const newState = !isBookmarked;
    setIsBookmarked(newState);
    onBookmark?.(article.id);
  };

  const sourceType = getSourceType(article.sourceName);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: [0.4, 0, 0.2, 1] }}
    >
      <Link
        href={`/article/${article.slug}`}
        className="block h-full"
      >
        <article className="glass-card glass-card-interactive h-full flex flex-col group">
          {/* Image (if available) */}
          {article.imageUrl && (
            <div className="relative overflow-hidden rounded-t-2xl -mx-[1px] -mt-[1px]">
              <div className="aspect-[16/9] bg-bg-elevated">
                <img
                  src={article.imageUrl}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
          )}

          <div className="flex-1 p-5 flex flex-col gap-3">
            {/* Source + Time row */}
            <div className="flex items-center justify-between gap-2">
              <Badge variant={sourceType as keyof typeof import("@/components/ui/badge").badgeVariants}>
                {article.sourceName}
              </Badge>
              <div className="flex items-center gap-2 text-xs text-text-muted">
                {article.readTime && (
                  <span className="flex items-center gap-1">
                    <Clock className="size-3" />
                    {article.readTime} min
                  </span>
                )}
                {article.publishedAt && (
                  <span>{formatSmartDate(article.publishedAt)}</span>
                )}
              </div>
            </div>

            {/* Title */}
            <h3 className="text-[15px] font-semibold leading-snug text-text-primary line-clamp-2 group-hover:text-accent-primary transition-colors duration-300">
              {article.title}
            </h3>

            {/* Description */}
            {article.description && (
              <p className="text-sm text-text-secondary leading-relaxed line-clamp-2 flex-1">
                {article.description}
              </p>
            )}

            {/* Categories */}
            {article.categories && article.categories.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {article.categories.slice(0, 3).map((cat) => (
                  <span
                    key={cat.slug}
                    className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-medium border"
                    style={{
                      color: cat.color,
                      borderColor: `${cat.color}30`,
                      backgroundColor: `${cat.color}10`,
                    }}
                  >
                    {cat.name}
                  </span>
                ))}
              </div>
            )}

            {/* Actions row */}
            <div className="flex items-center justify-between pt-1 mt-auto border-t border-white/[0.05]">
              <div className="flex items-center gap-1 text-xs text-text-muted">
                {article.sourceDomain && (
                  <span className="flex items-center gap-1">
                    <ExternalLink className="size-3" />
                    {article.sourceDomain}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={handleBookmark}
                  className={cn(
                    "p-1.5 rounded-lg transition-all duration-200",
                    isBookmarked
                      ? "text-accent-primary bg-accent-primary/10"
                      : "text-text-muted hover:text-amber-400 hover:bg-white/[0.06]"
                  )}
                >
                  {isBookmarked ? (
                    <motion.div
                      initial={{ scale: 0.5 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 500, damping: 15 }}
                    >
                      <BookmarkCheck className="size-4" />
                    </motion.div>
                  ) : (
                    <Bookmark className="size-4" />
                  )}
                </button>
                <span className="p-1.5 rounded-lg text-text-muted hover:text-accent-secondary transition-colors">
                  <ArrowUpRight className="size-4" />
                </span>
              </div>
            </div>
          </div>
        </article>
      </Link>
    </motion.div>
  );
}

function getSourceType(sourceName: string): string {
  if (sourceName.startsWith("ArXiv")) return "research";
  if (sourceName.includes("Reddit")) return "social";
  if (
    sourceName.includes("OpenAI") ||
    sourceName.includes("Anthropic") ||
    sourceName.includes("DeepMind") ||
    sourceName.includes("Meta AI") ||
    sourceName.includes("Hugging Face")
  )
    return "blog";
  return "news";
}

// Skeleton loader for ArticleCard
export function ArticleCardSkeleton() {
  return (
    <div className="glass-card p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="h-5 w-20 shimmer rounded-md" />
        <div className="h-4 w-16 shimmer rounded-md" />
      </div>
      <div className="space-y-2">
        <div className="h-5 w-full shimmer rounded-md" />
        <div className="h-5 w-3/4 shimmer rounded-md" />
      </div>
      <div className="space-y-2">
        <div className="h-4 w-full shimmer rounded-md" />
        <div className="h-4 w-2/3 shimmer rounded-md" />
      </div>
      <div className="flex gap-2">
        <div className="h-5 w-16 shimmer rounded-md" />
        <div className="h-5 w-12 shimmer rounded-md" />
      </div>
      <div className="flex justify-between pt-2 border-t border-white/[0.05]">
        <div className="h-4 w-24 shimmer rounded-md" />
        <div className="h-4 w-16 shimmer rounded-md" />
      </div>
    </div>
  );
}
