import RssParser from "rss-parser";
import { XMLParser } from "fast-xml-parser";
import type { RawFeedItem } from "./normalizer";
import type { FeedSourceConfig } from "../types";

const rssParser = new RssParser({
  timeout: 15000,
  headers: {
    "User-Agent": "AINEWS/1.0 (AI News Aggregator)",
    Accept: "application/rss+xml, application/atom+xml, application/xml, text/xml",
  },
});

const xmlParser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
  isArray: (name) => ["entry", "item", "link"].includes(name),
});

/**
 * Parse RSS/Atom feed content into normalized RawFeedItems.
 */
export async function parseFeed(
  content: string,
  source: FeedSourceConfig
): Promise<RawFeedItem[]> {
  if (source.type === "api") {
    return parseApiResponse(content, source);
  }

  if (source.type === "atom") {
    return parseAtomFeed(content, source);
  }

  // Default: use rss-parser (handles both RSS 2.0 and Atom)
  return parseWithRssParser(content, source);
}

async function parseWithRssParser(
  content: string,
  source: FeedSourceConfig
): Promise<RawFeedItem[]> {
  try {
    const feed = await rssParser.parseString(content);

    return (feed.items || []).map((item) => ({
      title: item.title || "Untitled",
      url: item.link || "",
      description: item.contentSnippet || item.content || item.summary || "",
      content: item.content || "",
      author: item.creator || item.author || undefined,
      publishedAt: item.isoDate || item.pubDate || undefined,
      imageUrl: extractImageFromRssItem(item),
      sourceName: source.name,
      sourceUrl: source.url,
      sourceDomain: extractDomain(source.url),
      metadata: {
        guid: item.guid || undefined,
        categories: item.categories || [],
      },
    }));
  } catch (error) {
    console.error(`[Parser] rss-parser failed for ${source.name}:`, error);
    return [];
  }
}

async function parseAtomFeed(
  content: string,
  source: FeedSourceConfig
): Promise<RawFeedItem[]> {
  try {
    const parsed = xmlParser.parse(content);
    const feed = parsed.feed || parsed;
    const entries = feed.entry || [];

    return entries.map((entry: Record<string, unknown>) => {
      const title =
        typeof entry.title === "string"
          ? entry.title
          : (entry.title as Record<string, string>)?.__text || "Untitled";

      const links = Array.isArray(entry.link) ? entry.link : [entry.link];
      const mainLink =
        links.find(
          (l: Record<string, string>) =>
            !l["@_rel"] || l["@_rel"] === "alternate"
        ) || links[0];
      const url =
        typeof mainLink === "string"
          ? mainLink
          : (mainLink as Record<string, string>)?.["@_href"] || "";

      const summary =
        typeof entry.summary === "string"
          ? entry.summary
          : (entry.summary as Record<string, string>)?.__text || "";

      const content =
        typeof entry.content === "string"
          ? entry.content
          : (entry.content as Record<string, string>)?.__text || "";

      const published =
        (entry.published as string) || (entry.updated as string) || undefined;

      // Extract authors
      const authors = Array.isArray(entry.author) ? entry.author : [entry.author].filter(Boolean);
      const authorNames = authors
        .map((a: unknown) =>
          typeof a === "string" ? a : (a as Record<string, string>)?.name || ""
        )
        .filter(Boolean);

      return {
        title: cleanArxivTitle(title),
        url,
        description: summary,
        content: content || summary,
        author: authorNames.join(", ") || undefined,
        publishedAt: published,
        sourceName: source.name,
        sourceUrl: source.url,
        sourceDomain: extractDomain(source.url),
        metadata: {
          id: entry.id || undefined,
        },
      };
    });
  } catch (error) {
    console.error(`[Parser] Atom parsing failed for ${source.name}:`, error);
    return [];
  }
}

async function parseApiResponse(
  content: string,
  source: FeedSourceConfig
): Promise<RawFeedItem[]> {
  try {
    const data = JSON.parse(content);
    const config = source.config || {};

    // Get items from response using configurable path
    const responsePath = (config.responsePath as string) || "hits";
    const items: Record<string, unknown>[] =
      data[responsePath] || data.data || data.results || data.items || [];

    return items.map((item: Record<string, unknown>) => {
      const title =
        (item.title as string) || (item.name as string) || "Untitled";

      // Hacker News style
      let url = (item.url as string) || (item.link as string) || "";
      if (!url && item.objectID) {
        url = `https://news.ycombinator.com/item?id=${item.objectID}`;
      }
      // If there's a story_url (HN API), prefer that
      const storyUrl = (item.story_url as string) || (item.storyUrl as string);
      if (storyUrl) url = storyUrl;

      const author =
        (item.author as string) ||
        (item.by as string) ||
        (item.creator as string) ||
        undefined;

      const publishedAt =
        (item.created_at as string) ||
        (item.publishedAt as string) ||
        (item.date as string) ||
        undefined;

      const description =
        (item.description as string) ||
        (item.summary as string) ||
        (item.story_text as string) ||
        (item.comment_text as string) ||
        "";

      const points = (item.points as number) || (item.score as number) || 0;
      const numComments =
        (item.num_comments as number) || (item.comments_count as number) || 0;

      return {
        title,
        url,
        description,
        author,
        publishedAt,
        sourceName: source.name,
        sourceUrl: source.url,
        sourceDomain: extractDomain(source.url),
        metadata: {
          id: item.objectID || item.id || undefined,
          points,
          numComments,
          tags: item._tags || [],
        },
      };
    });
  } catch (error) {
    console.error(`[Parser] API parsing failed for ${source.name}:`, error);
    return [];
  }
}

/**
 * Extract image URL from RSS item's various fields.
 */
function extractImageFromRssItem(item: RssParser.Item): string | undefined {
  // media:content
  const mediaContent = (item as Record<string, unknown>)["media:content"];
  if (mediaContent) {
    const mediaUrl =
      typeof mediaContent === "string"
        ? mediaContent
        : (mediaContent as Record<string, string>)?.["@_url"];
    if (mediaUrl) return mediaUrl;
  }

  // enclosure
  if (item.enclosure?.url && item.enclosure.type?.startsWith("image")) {
    return item.enclosure.url;
  }

  // itunes:image
  const itunesImage = (item as Record<string, unknown>)["itunes:image"];
  if (typeof itunesImage === "string") return itunesImage;
  if (itunesImage && typeof itunesImage === "object") {
    return (itunesImage as Record<string, string>)?.["@_href"];
  }

  return undefined;
}

/**
 * Clean arXiv title (remove "Title:" prefix, etc.).
 */
function cleanArxivTitle(title: string): string {
  return title
    .replace(/^\[[\d.]+\]\s*/, "")
    .replace(/^Title:\s*/i, "")
    .replace(/\s+/g, " ")
    .trim();
}

function extractDomain(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}
