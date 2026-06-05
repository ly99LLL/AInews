"use client";

import { motion } from "motion/react";
import { StatsPanel } from "./stats-panel";
import type { SiteStats } from "@/lib/types";
import { Search, TrendingUp, Sparkles } from "lucide-react";
import Link from "next/link";

interface HeroSectionProps {
  stats: SiteStats;
}

export function HeroSection({ stats }: HeroSectionProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Main hero */}
      <motion.div
        className="lg:col-span-2 glass-card p-8 md:p-10 relative overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      >
        {/* Background glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10">
          <motion.div
            className="flex items-center gap-2 mb-4"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-medium text-cyan-400">
              <Sparkles className="size-3" />
              AI驱动的信息聚合
            </span>
          </motion.div>

          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight mb-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <span className="gradient-text">AINEWS</span>
            <br />
            <span className="text-text-primary">
              实时AI信息
              <span className="text-text-secondary">聚合平台</span>
            </span>
          </motion.h1>

          <motion.p
            className="text-text-secondary text-lg max-w-xl mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            追踪全球人工智能前沿动态。越过模型记忆墙，提供最及时、最精准的垂直AI资讯。
            从论文到新闻，从代码到产品，一站式掌握AI脉搏。
          </motion.p>

          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Link
              href="/search"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white/[0.06] border border-white/[0.1] text-sm text-text-secondary hover:bg-white/[0.1] hover:border-white/[0.2] transition-all"
            >
              <Search className="size-4" />
              开始搜索...
            </Link>
            <Link
              href="/trending"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-accent-primary/10 border border-accent-primary/20 text-sm text-accent-primary hover:bg-accent-primary/20 transition-all"
            >
              <TrendingUp className="size-4" />
              查看趋势
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Stats panel */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
      >
        <StatsPanel stats={stats} />
      </motion.div>
    </div>
  );
}
