import { generateSlug, generateUniqueSlug } from "../utils/slug";
import { estimateReadTime, countWords } from "../utils/reading-time";

export interface RawFeedItem {
  title: string;
  url: string;
  description?: string;
  content?: string;
  author?: string;
  publishedAt?: string;
  imageUrl?: string;
  sourceName: string;
  sourceUrl: string;
  sourceDomain?: string;
  metadata?: Record<string, unknown>;
}

export interface NormalizedArticle {
  title: string;
  slug: string;
  url: string;
  description: string | null;
  content: string | null;
  author: string | null;
  publishedAt: Date | null;
  imageUrl: string | null;
  sourceName: string;
  sourceUrl: string;
  sourceDomain: string;
  readTime: number;
  wordCount: number;
  language: string;
  metadata: Record<string, unknown>;
}

export function normalizeArticle(raw: RawFeedItem): NormalizedArticle {
  const title = cleanTitle(raw.title);
  const description = raw.description ? cleanDescription(raw.description) : null;
  const content = raw.content ? cleanContent(raw.content) : null;
  const author = raw.author ? cleanAuthor(raw.author) : null;
  const publishedAt = raw.publishedAt ? parseDate(raw.publishedAt) : null;
  const url = normalizeUrl(raw.url);
  const sourceDomain = raw.sourceDomain || extractDomain(raw.sourceUrl);
  const imageUrl = raw.imageUrl ? normalizeUrl(raw.imageUrl) : null;

  const fullText = [title, description, content].filter(Boolean).join(" ");
  const wordCount = countWords(fullText);
  const readTime = estimateReadTime(fullText);

  const language = detectLanguage(title, description || "");

  const metadata = {
    ...raw.metadata,
    originalUrl: raw.url,
    sourceDomain,
  };

  return {
    title,
    slug: generateUniqueSlug(title),
    url,
    description,
    content,
    author,
    publishedAt,
    imageUrl,
    sourceName: raw.sourceName,
    sourceUrl: raw.sourceUrl,
    sourceDomain,
    readTime,
    wordCount,
    language,
    metadata,
  };
}

function cleanTitle(title: string): string {
  return title
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function cleanDescription(html: string): string {
  // Strip HTML tags
  let text = html.replace(/<[^>]*>/g, " ");
  // Decode HTML entities
  text = text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&mdash;/g, "—")
    .replace(/&ndash;/g, "–");
  // Collapse whitespace
  text = text.replace(/\s+/g, " ").trim();
  // Truncate
  if (text.length > 500) {
    text = text.substring(0, 497) + "...";
  }
  return text;
}

function cleanContent(content: string): string {
  // Light cleaning — preserve some formatting
  return content
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

function cleanAuthor(author: string): string {
  // Take first author if multiple
  return author.split(/[,;]/)[0].trim();
}

function parseDate(dateStr: string): Date | null {
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return null;
    return d;
  } catch {
    return null;
  }
}

function normalizeUrl(url: string): string {
  try {
    const u = new URL(url);
    // Strip common tracking params
    const trackingParams = [
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_term",
      "utm_content",
      "fbclid",
      "gclid",
      "ref",
    ];
    for (const param of trackingParams) {
      u.searchParams.delete(param);
    }
    return u.toString();
  } catch {
    return url;
  }
}

function extractDomain(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function detectLanguage(title: string, description: string): string {
  const text = title + " " + description;
  const chineseChars = (text.match(/[一-鿿]/g) || []).length;
  const totalChars = text.replace(/\s/g, "").length;
  if (totalChars > 0 && chineseChars / totalChars > 0.3) {
    return "zh";
  }
  return "en";
}
