"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, ChevronDown, ChevronUp, Loader2, Brain } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface AiSummaryProps {
  title: string;
  description: string;
  content?: string;
}

export function AiSummary({ title, description, content }: AiSummaryProps) {
  const [expanded, setExpanded] = useState(false);
  const [summary, setSummary] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  async function generateSummary() {
    if (summary) {
      setExpanded(!expanded);
      return;
    }

    setExpanded(true);
    setLoading(true);
    setError(false);

    try {
      const res = await fetch("/api/ai-summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, content: content?.substring(0, 2000) }),
      });
      const data = await res.json();
      if (data.success) {
        setSummary(data.summary);
      } else {
        setError(true);
      }
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="glass-card overflow-hidden">
      <button
        onClick={generateSummary}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-white/[0.02] transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="size-9 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
            <Brain className="size-4 text-violet-400" />
          </div>
          <div>
            <p className="text-sm font-semibold text-text-primary">AI 智能摘要</p>
            <p className="text-xs text-text-muted">
              {summary ? "DeepSeek 生成" : "点击生成中文摘要"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {loading ? (
            <Loader2 className="size-4 text-violet-400 animate-spin" />
          ) : summary ? (
            <ChevronUp className={cn("size-4 text-text-muted transition-transform", expanded && "rotate-180")} />
          ) : (
            <Sparkles className="size-4 text-violet-400" />
          )}
        </div>
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 border-t border-white/[0.05]">
              {loading ? (
                <div className="flex items-center gap-3 py-6 text-sm text-text-muted">
                  <Loader2 className="size-4 animate-spin text-violet-400" />
                  DeepSeek 正在分析文章...
                </div>
              ) : error ? (
                <div className="py-4 text-sm text-red-400">
                  AI摘要生成失败，请稍后重试。
                </div>
              ) : summary ? (
                <div className="pt-4">
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-violet-500/5 border border-violet-500/10">
                    <Sparkles className="size-4 text-violet-400 shrink-0 mt-0.5" />
                    <p className="text-sm text-text-secondary leading-relaxed">{summary}</p>
                  </div>
                </div>
              ) : null}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
