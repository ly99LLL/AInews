import OpenAI from "openai";

// DeepSeek API is OpenAI-compatible
export const deepseek = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY || "sk-placeholder",
  baseURL: process.env.DEEPSEEK_BASE_URL || "https://api.deepseek.com",
});

export const DEEPSEEK_MODEL = "deepseek-chat";
// deepseek-reasoner is also available for complex reasoning tasks
export const DEEPSEEK_REASONER = "deepseek-reasoner";

export function isDeepSeekConfigured(): boolean {
  const key = process.env.DEEPSEEK_API_KEY;
  return !!key && key !== "sk-placeholder" && key.length > 10;
}
