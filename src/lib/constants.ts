export const APP_NAME = "AINEWS";
export const APP_DESCRIPTION = "实时AI信息聚合平台 — 追踪人工智能前沿动态，精准垂直搜索，不再错过任何重要突破。";
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export const CATEGORIES = [
  { name: "大语言模型", slug: "llm", color: "#a855f7", icon: "brain" },
  { name: "计算机视觉", slug: "computer-vision", color: "#f97316", icon: "eye" },
  { name: "自然语言处理", slug: "nlp", color: "#22c55e", icon: "message-square" },
  { name: "机器人", slug: "robotics", color: "#ef4444", icon: "bot" },
  { name: "AI伦理与安全", slug: "ai-ethics", color: "#eab308", icon: "shield" },
  { name: "AI Agent", slug: "ai-agents", color: "#06b6d4", icon: "sparkles" },
  { name: "多模态AI", slug: "multimodal", color: "#ec4899", icon: "layers" },
  { name: "强化学习", slug: "reinforcement-learning", color: "#8b5cf6", icon: "trending-up" },
  { name: "生成式AI", slug: "generative-ai", color: "#14b8a6", icon: "wand-2" },
  { name: "AI基础设施", slug: "ai-infrastructure", color: "#6366f1", icon: "cpu" },
] as const;

export const SOURCE_TYPES = {
  research: { label: "研究", color: "bg-violet-500/20 text-violet-400 border-violet-500/30" },
  news: { label: "新闻", color: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30" },
  blog: { label: "博客", color: "bg-amber-500/20 text-amber-400 border-amber-500/30" },
  social: { label: "社区", color: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" },
} as const;

export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,
} as const;
