import { deepseek, DEEPSEEK_MODEL, isDeepSeekConfigured } from "./client";
import type { ArticleCard } from "../types";

// ============================================================
// DIGEST COMPOSER — Generates the daily AI briefing
// ============================================================

export interface DailyDigestData {
  date: string;
  headline: string;           // One-line summary of the day
  executiveSummary: string;   // 2-3 sentence overview
  keyStories: KeyStory[];     // Top 6 stories
  keyTakeaways: string[];     // 5 bullet points with emoji
  trendingTopics: string[];   // Top 5 trending topics
  stats: DigestStats;
  sourceBreakdown: { name: string; count: number; color: string }[];
}

export interface KeyStory {
  title: string;
  slug: string;
  sourceName: string;
  whyImportant: string;       // One sentence: why this matters
  category: string;
  categoryColor: string;
  readTime: number;
}

export interface DigestStats {
  totalArticles: number;
  researchPapers: number;
  newsArticles: number;
  companyBlogs: number;
}

function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    llm: "#a855f7",
    nlp: "#22c55e",
    "computer-vision": "#f97316",
    robotics: "#ef4444",
    "ai-agents": "#06b6d4",
    "ai-ethics": "#eab308",
    multimodal: "#ec4899",
    "generative-ai": "#14b8a6",
    "reinforcement-learning": "#8b5cf6",
    "ai-infrastructure": "#6366f1",
  };
  return colors[category] || "#a855f7";
}

function getCategoryName(category: string): string {
  // Handle AI-returned variants
  const clean = category.toLowerCase().trim();
  const names: Record<string, string> = {
    llm: "大语言模型",
    "llm/nlp": "大语言模型",
    nlp: "自然语言处理",
    "computer-vision": "计算机视觉",
    cv: "计算机视觉",
    robotics: "机器人",
    "ai-agents": "AI Agent",
    "ai-agent": "AI Agent",
    agent: "AI Agent",
    "ai-ethics": "AI伦理",
    "ai-ethics-safety": "AI伦理",
    safety: "AI伦理",
    multimodal: "多模态AI",
    "multimodal-ai": "多模态AI",
    "generative-ai": "生成式AI",
    genai: "生成式AI",
    "reinforcement-learning": "强化学习",
    rl: "强化学习",
    "ai-infrastructure": "AI基础设施",
    infrastructure: "AI基础设施",
    hardware: "AI基础设施",
  };
  for (const [key, value] of Object.entries(names)) {
    if (clean.includes(key)) return value;
  }
  return "综合";
}

export async function composeDailyDigest(
  articles: ArticleCard[],
  dateStr: string
): Promise<DailyDigestData> {
  if (!isDeepSeekConfigured() || articles.length === 0) {
    return generateFallbackDigest(articles, dateStr);
  }

  try {
    // Build article summaries for the AI
    const articleSummaries = articles
      .slice(0, 30)
      .map(
        (a, i) =>
          `[${i + 1}] ${a.title} (来源: ${a.sourceName}, 分类: ${a.categories?.map((c) => c.name).join(", ") || "未分类"})`
      )
      .join("\n");

    const prompt = `你是一位资深的AI行业分析师。请根据下面${dateStr}的AI资讯列表，生成一份专业的"AI每日早报"。

要求：
1. **headline**: 用一句有力的话概括当天的AI大事件（中文，15字以内）
2. **executiveSummary**: 用2-3句话总结当天最重要的动态（中文，80字以内）
3. **keyStories**: 从列表中选出最重要的6条新闻，对每条给出：
   - 新闻标题（保持原意，可适度精简到20字以内）
   - whyImportant: 一句话解释为什么这条新闻重要（中文，15字以内）
4. **keyTakeaways**: 5条核心要点，每条以emoji开头，用简洁的语言表达（每条15字以内）
5. **trendingTopics**: 5个当天最热门的话题关键词（中文）

请以JSON格式返回，不要包含任何markdown代码块标记：
{
  "headline": "...",
  "executiveSummary": "...",
  "keyStories": [
    {"title": "...", "whyImportant": "...", "category": "llm/nlp/cv/..."}
  ],
  "keyTakeaways": ["...", "..."],
  "trendingTopics": ["...", "..."]
}

资讯列表：
${articleSummaries}`;

    const response = await deepseek.chat.completions.create({
      model: DEEPSEEK_MODEL,
      messages: [
        {
          role: "system",
          content: "你是一位专业的AI行业分析师，擅长提炼和总结AI领域的重要动态。你返回的总是纯JSON，不包含markdown代码块。",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 2000,
    });

    const content = response.choices[0]?.message?.content?.trim() || "";
    // Extract JSON (handle possible markdown wrapping)
    const jsonStr = content.replace(/```json\s*/g, "").replace(/```\s*/g, "");
    const aiResult = JSON.parse(jsonStr);

    // Calculate stats
    const stats = computeStats(articles);

    // Build key stories with article data
    const enrichedStories: KeyStory[] = aiResult.keyStories
      .slice(0, 6)
      .map((story: { title: string; whyImportant: string; category: string }, i: number) => {
        // Try to match with original article
        const match = findBestMatch(story.title, articles);
        return {
          title: story.title,
          slug: match?.slug || `story-${i}`,
          sourceName: match?.sourceName || "综合报道",
          whyImportant: story.whyImportant,
          category: getCategoryName(story.category),
          categoryColor: getCategoryColor(story.category),
          readTime: match?.readTime || 5,
        };
      });

    return {
      date: dateStr,
      headline: aiResult.headline,
      executiveSummary: aiResult.executiveSummary,
      keyStories: enrichedStories,
      keyTakeaways: aiResult.keyTakeaways.slice(0, 5),
      trendingTopics: aiResult.trendingTopics.slice(0, 5),
      stats,
      sourceBreakdown: computeSourceBreakdown(articles),
    };
  } catch (error) {
    console.error("[DigestComposer] AI failed, using fallback:", error);
    return generateFallbackDigest(articles, dateStr);
  }
}

function computeStats(articles: ArticleCard[]): DigestStats {
  const researchPapers = articles.filter((a) => a.sourceName.startsWith("ArXiv")).length;
  const companyBlogs = articles.filter((a) =>
    ["OpenAI", "Anthropic", "DeepMind", "Meta AI", "Hugging Face"].some((s) =>
      a.sourceName.includes(s)
    )
  ).length;
  const newsArticles = articles.length - researchPapers - companyBlogs;

  return {
    totalArticles: articles.length,
    researchPapers,
    newsArticles: Math.max(0, newsArticles),
    companyBlogs,
  };
}

function computeSourceBreakdown(
  articles: ArticleCard[]
): { name: string; count: number; color: string }[] {
  const map = new Map<string, number>();
  const colors = ["#a855f7", "#06b6d4", "#f97316", "#22c55e", "#eab308", "#ec4899", "#6366f1"];
  let colorIdx = 0;

  for (const a of articles) {
    map.set(a.sourceName, (map.get(a.sourceName) || 0) + 1);
  }

  return Array.from(map.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 7)
    .map(([name, count]) => ({
      name,
      count,
      color: colors[colorIdx++ % colors.length],
    }));
}

function findBestMatch(
  aiTitle: string,
  articles: ArticleCard[]
): ArticleCard | undefined {
  const titleLower = aiTitle.toLowerCase();
  // Find article with most word overlap
  let best: { article: ArticleCard; score: number } | undefined;

  for (const a of articles) {
    const aLower = a.title.toLowerCase();
    const words = titleLower.split(/\s+/);
    const matches = words.filter((w) => w.length > 2 && aLower.includes(w)).length;
    const score = matches / words.length;
    if (!best || score > best.score) {
      best = { article: a, score };
    }
  }

  return best?.score && best.score > 0.3 ? best.article : undefined;
}

function generateFallbackDigest(
  articles: ArticleCard[],
  dateStr: string
): DailyDigestData {
  const top = articles.slice(0, 6);
  const stats = computeStats(articles);

  return {
    date: dateStr,
    headline: "AI领域持续创新，多项突破性成果发布",
    executiveSummary: `在${dateStr}，全球AI领域共收录${articles.length}篇重要资讯，涵盖大语言模型、计算机视觉、AI Agent等多个前沿方向。多家顶级机构发布了重要研究成果和技术突破。`,
    keyStories: top.map((a) => ({
      title: a.title,
      slug: a.slug,
      sourceName: a.sourceName,
      whyImportant: "今日热门关注",
      category: a.categories?.[0]?.name || "综合",
      categoryColor: a.categories?.[0]?.color || "#a855f7",
      readTime: a.readTime || 5,
    })),
    keyTakeaways: [
      "🧠 大语言模型持续进化，性能边界不断突破",
      "🤖 AI Agent应用加速落地，多场景展现价值",
      "🔬 学术研究保持活力，顶会论文质量提升",
      "🏭 产业应用深化，AI与传统行业深度融合",
      "🌍 全球AI治理讨论升温，安全议题受关注",
    ],
    trendingTopics: ["大语言模型", "AI Agent", "多模态", "AI安全", "开源模型"],
    stats,
    sourceBreakdown: computeSourceBreakdown(articles),
  };
}
