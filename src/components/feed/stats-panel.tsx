"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils/cn";
import type { SiteStats } from "@/lib/types";
import { LiveIndicator } from "./live-indicator";
import { Database, Radio, TrendingUp, Globe } from "lucide-react";

interface StatsPanelProps {
  stats: SiteStats;
  className?: string;
}

export function StatsPanel({ stats, className }: StatsPanelProps) {
  const items = [
    {
      icon: Database,
      label: "收录文章",
      value: stats.totalArticles.toLocaleString(),
      color: "text-violet-400",
    },
    {
      icon: Radio,
      label: "活跃数据源",
      value: stats.activeSources.toString(),
      color: "text-cyan-400",
    },
    {
      icon: TrendingUp,
      label: "今日新增",
      value: stats.todayArticles.toLocaleString(),
      color: "text-emerald-400",
    },
    {
      icon: Globe,
      label: "覆盖领域",
      value: stats.totalCategories.toString(),
      color: "text-amber-400",
    },
  ];

  return (
    <div className={cn("glass-card p-5 space-y-4", className)}>
      <LiveIndicator active />

      <div className="space-y-3">
        {items.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center justify-between"
          >
            <div className="flex items-center gap-2 text-sm text-text-secondary">
              <item.icon className={cn("size-4", item.color)} />
              <span>{item.label}</span>
            </div>
            <span className="text-sm font-semibold text-text-primary tabular-nums">
              {item.value}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
