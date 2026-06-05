import { deepseek, DEEPSEEK_MODEL, isDeepSeekConfigured } from "./client";

export async function summarizeArticle(
  title: string,
  description: string,
  content?: string
): Promise<string | null> {
  if (!isDeepSeekConfigured()) return null;

  try {
    const text = [title, description, content?.substring(0, 2000)]
      .filter(Boolean)
      .join("\n\n");

    const response = await deepseek.chat.completions.create({
      model: DEEPSEEK_MODEL,
      messages: [
        {
          role: "system",
          content: "你是一个AI技术内容摘要助手。用2-3句简洁中文总结技术文章的核心发现和意义。",
        },
        {
          role: "user",
          content: `请用中文简要总结以下AI文章的核心内容（2-3句话，总计不超过100字）：\n\n${text}`,
        },
      ],
      temperature: 0.5,
      max_tokens: 200,
    });

    return response.choices[0]?.message?.content?.trim() || null;
  } catch (error) {
    console.error("[Summarizer] Failed:", error);
    return null;
  }
}

export async function categorizeArticle(
  title: string,
  description: string
): Promise<Array<{ name: string; slug: string; color: string }> | null> {
  if (!isDeepSeekConfigured()) return null;

  const categories = [
    { name: "大语言模型", slug: "llm", color: "#a855f7" },
    { name: "计算机视觉", slug: "computer-vision", color: "#f97316" },
    { name: "自然语言处理", slug: "nlp", color: "#22c55e" },
    { name: "机器人", slug: "robotics", color: "#ef4444" },
    { name: "AI Agent", slug: "ai-agents", color: "#06b6d4" },
    { name: "AI伦理与安全", slug: "ai-ethics", color: "#eab308" },
    { name: "多模态AI", slug: "multimodal", color: "#ec4899" },
    { name: "生成式AI", slug: "generative-ai", color: "#14b8a6" },
    { name: "强化学习", slug: "reinforcement-learning", color: "#8b5cf6" },
    { name: "AI基础设施", slug: "ai-infrastructure", color: "#6366f1" },
  ];

  try {
    const response = await deepseek.chat.completions.create({
      model: DEEPSEEK_MODEL,
      messages: [
        {
          role: "system",
          content: `你是一个AI文章分类器。从以下类别中选择最匹配的1-3个：${categories.map((c) => c.name).join(", ")}。只返回JSON数组，如["大语言模型","AI Agent"]。`,
        },
        {
          role: "user",
          content: `标题：${title}\n描述：${description?.substring(0, 300)}`,
        },
      ],
      temperature: 0.3,
      max_tokens: 100,
    });

    const text = response.choices[0]?.message?.content?.trim() || "[]";
    const names: string[] = JSON.parse(text);
    return names
      .map((n) => categories.find((c) => c.name === n))
      .filter(Boolean) as Array<{ name: string; slug: string; color: string }>;
  } catch {
    return null;
  }
}

export async function generateTrendingTopics(
  articleTitles: string[]
): Promise<string[]> {
  if (!isDeepSeekConfigured() || articleTitles.length === 0) return [];

  try {
    const response = await deepseek.chat.completions.create({
      model: DEEPSEEK_MODEL,
      messages: [
        {
          role: "system",
          content: "分析以下文章标题，提取5个最热门的技术话题关键词（中文）。只返回JSON字符串数组。",
        },
        { role: "user", content: articleTitles.slice(0, 50).join("\n") },
      ],
      temperature: 0.5,
      max_tokens: 150,
    });

    const text = response.choices[0]?.message?.content?.trim() || "[]";
    return JSON.parse(text).slice(0, 5);
  } catch {
    return [];
  }
}
