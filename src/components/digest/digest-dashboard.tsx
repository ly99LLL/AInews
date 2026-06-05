"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles,
  Calendar,
  TrendingUp,
  Newspaper,
  FileText,
  Building2,
  Lightbulb,
  Hash,
  ExternalLink,
  Clock,
  ArrowRight,
  Zap,
  Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { Badge } from "@/components/ui/badge";
import type { DailyDigestData } from "@/lib/ai/digest-composer";

export function DigestDashboard() {
  const [digest, setDigest] = useState<DailyDigestData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetchDigest();
  }, []);

  async function fetchDigest() {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch("/api/digest");
      const json = await res.json();
      if (json.success) {
        setDigest(json.data);
      } else {
        setError(true);
      }
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <DigestSkeleton />;
  if (error || !digest) return <DigestEmpty onRetry={fetchDigest} />;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-[1400px] mx-auto space-y-8"
      >
        {/* ================================================================ */}
        {/* HERO — Date + AI Headline + Summary                                */}
        {/* ================================================================ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden glass-card p-8 md:p-12"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/2 w-64 h-64 bg-cyan-500/8 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            {/* Date badge */}
            <div className="flex items-center gap-2 mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-xs font-medium text-violet-400">
                <Sparkles className="size-3" />
                AI 生成
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs text-text-secondary">
                <Calendar className="size-3" />
                {digest.date}
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              <span className="gradient-text">{digest.headline}</span>
            </h1>

            {/* Executive summary */}
            <p className="text-lg text-text-secondary leading-relaxed max-w-3xl">
              {digest.executiveSummary}
            </p>
          </div>
        </motion.div>

        {/* ================================================================ */}
        {/* STATS BAR                                                         */}
        {/* ================================================================ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          <StatCard
            icon={Newspaper}
            label="总文章数"
            value={digest.stats.totalArticles}
            color="text-violet-400"
            bgColor="bg-violet-500/10"
          />
          <StatCard
            icon={FileText}
            label="研究论文"
            value={digest.stats.researchPapers}
            color="text-cyan-400"
            bgColor="bg-cyan-500/10"
          />
          <StatCard
            icon={TrendingUp}
            label="新闻报道"
            value={digest.stats.newsArticles}
            color="text-emerald-400"
            bgColor="bg-emerald-500/10"
          />
          <StatCard
            icon={Building2}
            label="企业博客"
            value={digest.stats.companyBlogs}
            color="text-amber-400"
            bgColor="bg-amber-500/10"
          />
        </motion.div>

        {/* ================================================================ */}
        {/* KEY STORIES — Visual card grid, NOT text wall                    */}
        {/* ================================================================ */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center gap-2 mb-5">
            <Zap className="size-5 text-amber-400" />
            <h2 className="text-xl font-bold text-text-primary">重要新闻</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {digest.keyStories.map((story, i) => (
              <motion.div
                key={story.slug}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 + i * 0.05 }}
              >
                <Link
                  href={`/article/${story.slug}`}
                  className="block h-full group"
                >
                  <article className="glass-card glass-card-interactive p-5 h-full flex flex-col gap-3">
                    {/* Top row: category + source */}
                    <div className="flex items-center justify-between">
                      <span
                        className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-medium"
                        style={{
                          color: story.categoryColor,
                          backgroundColor: `${story.categoryColor}15`,
                        }}
                      >
                        {story.category}
                      </span>
                      <span className="text-[11px] text-text-muted flex items-center gap-1">
                        <Clock className="size-3" />
                        {story.readTime} min
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-[15px] font-semibold leading-snug text-text-primary group-hover:text-accent-primary transition-colors line-clamp-2">
                      {story.title}
                    </h3>

                    {/* Why important */}
                    <div className="flex items-start gap-2 p-3 rounded-lg bg-amber-500/5 border border-amber-500/10">
                      <Lightbulb className="size-4 text-amber-400 shrink-0 mt-0.5" />
                      <p className="text-xs text-text-secondary leading-relaxed">
                        {story.whyImportant}
                      </p>
                    </div>

                    {/* Source */}
                    <div className="flex items-center justify-between mt-auto pt-2 border-t border-white/[0.04]">
                      <span className="text-xs text-text-muted">{story.sourceName}</span>
                      <ExternalLink className="size-3 text-text-muted group-hover:text-accent-primary transition-colors" />
                    </div>
                  </article>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* ================================================================ */}
        {/* TAKEAWAYS + TRENDING TOPICS — Side by side                       */}
        {/* ================================================================ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Key Takeaways */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="glass-card p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb className="size-5 text-amber-400" />
              <h2 className="text-lg font-bold text-text-primary">核心要点</h2>
            </div>
            <div className="space-y-3">
              {digest.keyTakeaways.map((takeaway, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.55 + i * 0.08 }}
                  className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/[0.03] transition-colors"
                >
                  <span className="text-lg shrink-0">{takeaway.split(" ")[0]}</span>
                  <span className="text-sm text-text-secondary leading-relaxed">
                    {takeaway.split(" ").slice(1).join(" ") || takeaway}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Trending Topics */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="glass-card p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <Hash className="size-5 text-violet-400" />
              <h2 className="text-lg font-bold text-text-primary">热门话题</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {digest.trendingTopics.map((topic, i) => (
                <motion.span
                  key={topic}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.55 + i * 0.08 }}
                  className="inline-flex items-center px-3 py-1.5 rounded-xl text-sm font-medium border transition-all hover:scale-105 cursor-pointer"
                  style={{
                    color: ["#a855f7", "#06b6d4", "#f97316", "#22c55e", "#eab308"][i % 5],
                    borderColor: `${["#a855f7", "#06b6d4", "#f97316", "#22c55e", "#eab308"][i % 5]}30`,
                    backgroundColor: `${["#a855f7", "#06b6d4", "#f97316", "#22c55e", "#eab308"][i % 5]}10`,
                  }}
                >
                  {topic}
                </motion.span>
              ))}
            </div>

            {/* Source breakdown mini chart */}
            <div className="mt-6 pt-4 border-t border-white/[0.04]">
              <p className="text-xs text-text-muted mb-3 uppercase tracking-wider">来源分布</p>
              <div className="space-y-2">
                {digest.sourceBreakdown.map((source) => (
                  <div key={source.name} className="flex items-center gap-2">
                    <span className="text-xs text-text-secondary w-24 truncate">
                      {source.name}
                    </span>
                    <div className="flex-1 h-2 rounded-full bg-white/[0.04] overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: source.color }}
                        initial={{ width: 0 }}
                        animate={{
                          width: `${(source.count / Math.max(...digest.sourceBreakdown.map((s) => s.count))) * 100}%`,
                        }}
                        transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
                      />
                    </div>
                    <span className="text-xs text-text-muted w-8 text-right tabular-nums">
                      {source.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Refresh button */}
        <div className="flex justify-center pt-4">
          <button
            onClick={fetchDigest}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm text-text-muted hover:text-text-primary hover:bg-white/[0.04] transition-all"
          >
            <Sparkles className="size-4" />
            重新生成简报
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

// ================================================================
// SUB-COMPONENTS
// ================================================================

function StatCard({
  icon: Icon,
  label,
  value,
  color,
  bgColor,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: number;
  color: string;
  bgColor: string;
}) {
  return (
    <div className="glass-card p-4 flex items-center gap-4">
      <div className={cn("size-10 rounded-xl flex items-center justify-center", bgColor)}>
        <Icon className={cn("size-5", color)} />
      </div>
      <div>
        <div className={cn("text-xl font-bold tabular-nums", color)}>{value}</div>
        <div className="text-xs text-text-muted">{label}</div>
      </div>
    </div>
  );
}

function DigestSkeleton() {
  return (
    <div className="max-w-[1400px] mx-auto space-y-8">
      <div className="glass-card p-12 space-y-4">
        <div className="h-6 w-40 shimmer rounded-lg" />
        <div className="h-12 w-3/4 shimmer rounded-xl" />
        <div className="h-5 w-2/3 shimmer rounded-lg" />
      </div>
      <div className="grid grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="glass-card p-4 h-20 shimmer rounded-2xl" />
        ))}
      </div>
      <div className="flex items-center justify-center py-12">
        <Loader2 className="size-8 text-violet-400 animate-spin" />
      </div>
    </div>
  );
}

function DigestEmpty({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="max-w-[1400px] mx-auto">
      <div className="glass-card p-16 text-center space-y-4">
        <Sparkles className="size-16 text-text-muted mx-auto" />
        <h3 className="text-xl font-semibold text-text-primary">简报生成中...</h3>
        <p className="text-text-secondary max-w-md mx-auto">
          AI正在分析文章数据，这可能需要几秒钟。请确保DeepSeek API Key已配置。
        </p>
        <button
          onClick={onRetry}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent-primary text-white text-sm font-medium hover:bg-accent-primary/90 transition-all"
        >
          <ArrowRight className="size-4" />
          重试
        </button>
      </div>
    </div>
  );
}
