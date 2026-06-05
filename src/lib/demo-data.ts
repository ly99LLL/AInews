import type { ArticleCard as ArticleCardType, SiteStats } from "./types";

// ============================================================
// DEMO ARTICLES — Beautiful mock data for demo mode
// ============================================================

export const DEMO_ARTICLES: ArticleCardType[] = [
  {
    id: "demo-1",
    title: "GPT-5: OpenAI's Next Generation Language Model Shows Human-Level Reasoning",
    slug: "gpt5-openai-next-generation",
    description:
      "OpenAI has unveiled GPT-5, demonstrating unprecedented reasoning capabilities across complex scientific and mathematical benchmarks. The model achieves near-human performance on graduate-level physics and mathematics problems, solving 89% of PhD-level science questions correctly.",
    sourceName: "OpenAI Blog",
    sourceDomain: "openai.com",
    sourceUrl: "https://openai.com",
    url: "https://openai.com/blog/gpt-5",
    imageUrl: null,
    publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    readTime: 8,
    score: 98,
    popularityScore: 95,
    categories: [
      { name: "大语言模型", slug: "llm", color: "#a855f7" },
      { name: "生成式AI", slug: "generative-ai", color: "#14b8a6" },
    ],
    isBookmarked: false,
  },
  {
    id: "demo-2",
    title:
      "Attention Is All You Need: The Transformer Architecture That Changed Everything — A 9-Year Retrospective",
    slug: "attention-is-all-you-need-transformer",
    description:
      "A comprehensive review of the Transformer architecture, 9 years after its introduction. This paper surveys the impact of self-attention mechanisms across NLP, computer vision, and multimodal AI systems, highlighting how the original 2017 paper sparked a revolution.",
    sourceName: "ArXiv cs.AI",
    sourceDomain: "arxiv.org",
    sourceUrl: "https://arxiv.org",
    url: "https://arxiv.org/abs/1706.03762",
    imageUrl: null,
    publishedAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
    readTime: 25,
    score: 95,
    popularityScore: 88,
    categories: [
      { name: "自然语言处理", slug: "nlp", color: "#22c55e" },
      { name: "大语言模型", slug: "llm", color: "#a855f7" },
    ],
    isBookmarked: false,
  },
  {
    id: "demo-3",
    title: "Claude 4: Anthropic's Constitutional AI Sets New Safety Standards",
    slug: "claude-4-anthropic-constitutional-ai",
    description:
      "Anthropic releases Claude 4 with groundbreaking constitutional AI techniques, setting new benchmarks for safe and aligned AI behavior while maintaining competitive performance. Features include improved reasoning transparency and reduced hallucination rates.",
    sourceName: "Anthropic Research",
    sourceDomain: "anthropic.com",
    sourceUrl: "https://anthropic.com",
    url: "https://www.anthropic.com/research/claude-4",
    imageUrl: null,
    publishedAt: new Date(Date.now() - 8 * 60 * 60 * 1000),
    readTime: 12,
    score: 92,
    popularityScore: 90,
    categories: [
      { name: "AI伦理与安全", slug: "ai-ethics", color: "#eab308" },
      { name: "大语言模型", slug: "llm", color: "#a855f7" },
    ],
    isBookmarked: false,
  },
  {
    id: "demo-4",
    title:
      "Gemini 3 Ultra: Google DeepMind's Multimodal Breakthrough Unifies All Modalities",
    slug: "gemini-3-ultra-deepmind-multimodal",
    description:
      "Google DeepMind announces Gemini 3 Ultra, capable of processing text, images, audio, and video natively in a single unified architecture, achieving state-of-the-art results across all modalities and setting new records on MMLU and multimodal benchmarks.",
    sourceName: "Google DeepMind",
    sourceDomain: "deepmind.google",
    sourceUrl: "https://deepmind.google",
    url: "https://deepmind.google/discover/blog/gemini-3-ultra",
    imageUrl: null,
    publishedAt: new Date(Date.now() - 12 * 60 * 60 * 1000),
    readTime: 10,
    score: 90,
    popularityScore: 85,
    categories: [
      { name: "多模态AI", slug: "multimodal", color: "#ec4899" },
    ],
    isBookmarked: false,
  },
  {
    id: "demo-5",
    title:
      "Llama 4: Meta's 400B Parameter Open-Source Model Challenges Proprietary Giants",
    slug: "llama-4-meta-open-source",
    description:
      "Meta releases Llama 4 with 400B parameters under an open-source license, offering free access to cutting-edge language model capabilities. The model achieves competitive performance with top proprietary models on standard benchmarks.",
    sourceName: "Meta AI Blog",
    sourceDomain: "ai.meta.com",
    sourceUrl: "https://ai.meta.com",
    url: "https://ai.meta.com/blog/llama-4",
    imageUrl: null,
    publishedAt: new Date(Date.now() - 18 * 60 * 60 * 1000),
    readTime: 7,
    score: 88,
    popularityScore: 82,
    categories: [
      { name: "大语言模型", slug: "llm", color: "#a855f7" },
      { name: "生成式AI", slug: "generative-ai", color: "#14b8a6" },
    ],
    isBookmarked: false,
  },
  {
    id: "demo-6",
    title:
      "AI Agents Are Taking Over: The New Era of Autonomous Software Engineering",
    slug: "ai-agents-autonomous-software-engineering",
    description:
      "The rise of AI coding agents like Devin, Cursor Agent, and Claude Code is transforming software development. This analysis explores implications for the future of programming careers, productivity metrics, and the evolving role of human engineers.",
    sourceName: "TechCrunch AI",
    sourceDomain: "techcrunch.com",
    sourceUrl: "https://techcrunch.com",
    url: "https://techcrunch.com/2026/06/01/ai-agents-software-engineering",
    imageUrl: null,
    publishedAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
    readTime: 6,
    score: 85,
    popularityScore: 78,
    categories: [
      { name: "AI Agent", slug: "ai-agents", color: "#06b6d4" },
    ],
    isBookmarked: false,
  },
  {
    id: "demo-7",
    title:
      "Scaling Laws 3.0: New Research Reveals Optimal Compute Allocation for Foundation Models",
    slug: "scaling-laws-3-optimal-compute",
    description:
      "Researchers from multiple top institutions publish an updated analysis of neural scaling laws, revealing new optimal strategies for allocating compute between model size and dataset size, with implications for the next generation of foundation model training.",
    sourceName: "ArXiv cs.LG",
    sourceDomain: "arxiv.org",
    sourceUrl: "https://arxiv.org",
    url: "https://arxiv.org/abs/2605.12345",
    imageUrl: null,
    publishedAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
    readTime: 30,
    score: 82,
    popularityScore: 72,
    categories: [
      { name: "AI基础设施", slug: "ai-infrastructure", color: "#6366f1" },
      { name: "研究论文", slug: "research", color: "#a855f7" },
    ],
    isBookmarked: false,
  },
  {
    id: "demo-8",
    title:
      "NVIDIA Blackwell Ultra: Next-Gen AI Chips Promise 5x Training Speedup for LLMs",
    slug: "nvidia-blackwell-ultra-ai-chips",
    description:
      "NVIDIA unveils the Blackwell Ultra architecture at Computex 2026, promising 5x training speedup for large language models and 10x more efficient inference for production AI workloads, with 288GB of HBM4 memory.",
    sourceName: "The Verge AI",
    sourceDomain: "theverge.com",
    sourceUrl: "https://theverge.com",
    url: "https://www.theverge.com/2026/6/1/nvidia-blackwell-ultra",
    imageUrl: null,
    publishedAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
    readTime: 5,
    score: 80,
    popularityScore: 75,
    categories: [
      { name: "AI基础设施", slug: "ai-infrastructure", color: "#6366f1" },
    ],
    isBookmarked: false,
  },
  {
    id: "demo-9",
    title:
      "Video Generation Wars 2026: Sora 2 vs Veo 3 vs Kling 2.0 — Comprehensive Benchmark",
    slug: "video-generation-sora-veo-kling-comparison",
    description:
      "A detailed comparison of the leading AI video generation models. We evaluate text-to-video quality, temporal consistency, prompt adherence, and creative control across all major platforms with over 500 test prompts.",
    sourceName: "Hugging Face Blog",
    sourceDomain: "huggingface.co",
    sourceUrl: "https://huggingface.co",
    url: "https://huggingface.co/blog/video-generation-comparison-2026",
    imageUrl: null,
    publishedAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
    readTime: 15,
    score: 78,
    popularityScore: 70,
    categories: [
      { name: "生成式AI", slug: "generative-ai", color: "#14b8a6" },
      { name: "计算机视觉", slug: "computer-vision", color: "#f97316" },
    ],
    isBookmarked: false,
  },
  {
    id: "demo-10",
    title: "DeepSeek V4: Open-Source MoE Model with 1M Token Context Window",
    slug: "deepseek-v4-open-source-moe",
    description:
      "DeepSeek releases V4, a Mixture-of-Experts model with 1 million token context window, achieving GPT-5-competitive performance at a fraction of the training cost. The open-source release includes weights, code, and training methodology.",
    sourceName: "Reddit r/MachineLearning",
    sourceDomain: "reddit.com",
    sourceUrl: "https://reddit.com/r/MachineLearning",
    url: "https://www.reddit.com/r/MachineLearning/comments/deepseek-v4",
    imageUrl: null,
    publishedAt: new Date(Date.now() - 10 * 60 * 60 * 1000),
    readTime: 4,
    score: 86,
    popularityScore: 80,
    categories: [
      { name: "大语言模型", slug: "llm", color: "#a855f7" },
    ],
    isBookmarked: false,
  },
  {
    id: "demo-11",
    title:
      "AI-Powered Drug Discovery: Insilico Medicine's AI-Designed Drug Enters Phase III Trials",
    slug: "ai-drug-discovery-insilico-phase3",
    description:
      "Insilico Medicine's AI-designed drug for idiopathic pulmonary fibrosis enters Phase III clinical trials, marking a major milestone for AI-driven pharmaceutical research and demonstrating the practical impact of deep learning in medicine.",
    sourceName: "MIT Technology Review AI",
    sourceDomain: "technologyreview.com",
    sourceUrl: "https://technologyreview.com",
    url: "https://www.technologyreview.com/2026/06/01/ai-drug-discovery-phase3",
    imageUrl: null,
    publishedAt: new Date(Date.now() - 14 * 60 * 60 * 1000),
    readTime: 9,
    score: 75,
    popularityScore: 68,
    categories: [
      { name: "AI Agent", slug: "ai-agents", color: "#06b6d4" },
    ],
    isBookmarked: false,
  },
  {
    id: "demo-12",
    title:
      "The State of AI 2026: Annual Report Reveals Explosive Growth in Enterprise Adoption",
    slug: "state-of-ai-2026-annual-report",
    description:
      "The annual State of AI report reveals that enterprise AI adoption has doubled year-over-year, with 78% of Fortune 500 companies now deploying generative AI in production. Investment in AI startups reached $200B in the first half of 2026.",
    sourceName: "VentureBeat AI",
    sourceDomain: "venturebeat.com",
    sourceUrl: "https://venturebeat.com",
    url: "https://venturebeat.com/ai/state-of-ai-2026-report",
    imageUrl: null,
    publishedAt: new Date(Date.now() - 20 * 60 * 60 * 1000),
    readTime: 11,
    score: 72,
    popularityScore: 65,
    categories: [
      { name: "AI基础设施", slug: "ai-infrastructure", color: "#6366f1" },
    ],
    isBookmarked: false,
  },
];

export const DEMO_STATS: SiteStats = {
  totalArticles: 12847,
  todayArticles: 1203,
  activeSources: 20,
  totalCategories: 10,
};

// ============================================================
// DEMO ARTICLE FULL CONTENT (for detail page)
// ============================================================

export const DEMO_ARTICLE_DETAIL: Record<
  string,
  {
    title: string;
    description: string;
    content: string;
    author: string;
    sourceName: string;
    sourceUrl: string;
    url: string;
    readTime: number;
    publishedAt: Date;
    categories: { name: string; slug: string; color: string }[];
  }
> = {
  "gpt5-openai-next-generation": {
    title: "GPT-5: OpenAI's Next Generation Language Model Shows Human-Level Reasoning",
    description:
      "OpenAI has unveiled GPT-5, demonstrating unprecedented reasoning capabilities across complex scientific and mathematical benchmarks.",
    content: `# GPT-5: The Next Frontier

OpenAI has officially announced GPT-5, the latest iteration of their groundbreaking language model series. This release represents a significant leap forward in AI capabilities, particularly in reasoning, mathematics, and scientific understanding.

## Key Achievements

**PhD-Level Science Questions**: GPT-5 achieves 89% accuracy on a comprehensive set of PhD-level science questions, compared to GPT-4's 63%. This includes graduate-level physics, chemistry, and biology problems that require multi-step reasoning.

**Mathematical Reasoning**: On the MATH benchmark (competition mathematics), GPT-5 scores 95.2%, up from GPT-4's 72.4%. The model can now solve complex calculus problems, prove theorems, and derive novel mathematical insights.

**Code Generation**: GPT-5 demonstrates the ability to write complex software systems from high-level specifications, handling multi-file projects with proper architecture, testing, and documentation.

## Technical Innovations

The improvements come from several key innovations:

1. **Enhanced Reasoning Architecture**: A novel chain-of-thought mechanism that allows the model to explore multiple reasoning paths before committing to an answer.

2. **Expanded Context Window**: 1 million tokens of context, enabling the model to process entire codebases, book series, or research paper collections in a single session.

3. **Multimodal Integration**: Native support for text, images, audio, and video input, allowing the model to reason across modalities seamlessly.

4. **Improved Factual Grounding**: A sophisticated retrieval system that grounds responses in verified sources, significantly reducing hallucination rates.

## Safety and Alignment

OpenAI emphasizes that GPT-5 includes enhanced safety measures:
- Constitutional AI principles built into the training process
- Real-time safety monitoring during inference
- Improved refusal mechanisms for harmful requests
- External red-teaming by 200+ independent researchers

## Implications

The release of GPT-5 marks a significant milestone toward AGI. Its ability to perform at near-human levels on complex reasoning tasks suggests that AI systems may soon surpass human experts in many cognitive domains.

However, OpenAI cautions that GPT-5 still has limitations, including occasional errors on highly specialized topics and challenges with truly novel problem-solving that requires creative insight beyond pattern matching.`,
    author: "OpenAI Research Team",
    sourceName: "OpenAI Blog",
    sourceUrl: "https://openai.com/blog",
    url: "https://openai.com/blog/gpt-5",
    readTime: 8,
    publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    categories: [
      { name: "大语言模型", slug: "llm", color: "#a855f7" },
      { name: "生成式AI", slug: "generative-ai", color: "#14b8a6" },
    ],
  },
};

// Helper: build detail data for any demo article
export function getDemoArticleDetail(slug: string) {
  const card = DEMO_ARTICLES.find((a) => a.slug === slug);
  if (!card) return null;

  const detail = DEMO_ARTICLE_DETAIL[slug];

  return {
    article: {
      id: card.id,
      title: card.title,
      slug: card.slug,
      description: detail?.description || card.description || "",
      content: detail?.content || card.description || "",
      author: detail?.author || null,
      sourceName: card.sourceName,
      sourceDomain: card.sourceDomain,
      sourceUrl: card.sourceUrl,
      url: card.url,
      imageUrl: card.imageUrl,
      publishedAt: card.publishedAt,
      readTime: card.readTime,
      categories: card.categories,
    },
    related: DEMO_ARTICLES.filter((a) => a.id !== card.id)
      .slice(0, 5)
      .map((a) => ({
        id: a.id,
        title: a.title,
        slug: a.slug,
      })),
  };
}
