import type { Article, Category, FeedSource, Bookmark, BookmarkCollection, Digest } from "./db/schema";

// ============================================================
// API Response Types
// ============================================================

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  hasMore: boolean;
  cursor?: string;
  page: number;
  pageSize: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

// ============================================================
// Article with Relations
// ============================================================

export interface ArticleWithRelations extends Article {
  categories?: Category[];
  isBookmarked?: boolean;
  relatedArticles?: ArticleCard[];
  aiSummary?: string;
}

export interface ArticleCard {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  sourceName: string;
  sourceDomain: string | null;
  sourceUrl: string;
  url: string;
  imageUrl: string | null;
  publishedAt: Date | null;
  readTime: number | null;
  score: number;
  popularityScore: number;
  categories: { name: string; slug: string; color: string }[];
  isBookmarked: boolean;
}

// ============================================================
// Search Types
// ============================================================

export interface SearchParams {
  q: string;
  mode?: "hybrid" | "fulltext" | "vector";
  category?: string;
  source?: string;
  dateFrom?: string;
  dateTo?: string;
  page?: number;
  pageSize?: number;
  sort?: "relevance" | "latest" | "popular";
}

export interface SearchResult {
  article: ArticleCard;
  relevanceScore: number;
  matchedFields: string[];
}

export interface SearchFacets {
  categories: { name: string; slug: string; count: number }[];
  sources: { name: string; count: number }[];
  dateHistogram: { date: string; count: number }[];
}

// ============================================================
// Feed Types
// ============================================================

export interface FeedSourceConfig {
  name: string;
  url: string;
  type: "rss" | "atom" | "api" | "scrape";
  sourceType: "research" | "news" | "blog" | "social";
  category?: string;
  logoUrl?: string;
  fetchInterval?: number;
  config?: Record<string, unknown>;
}

// ============================================================
// SSE Event Types
// ============================================================

export type SSEEventType =
  | "connected"
  | "article:new"
  | "article:batch"
  | "article:trending"
  | "digest:ready"
  | "feed:status"
  | "stats:update"
  | "keepalive";

export interface SSEEvent {
  type: SSEEventType;
  clientId?: string;
  data?: unknown;
  timestamp: string;
}

// ============================================================
// Stats Types
// ============================================================

export interface SiteStats {
  totalArticles: number;
  todayArticles: number;
  activeSources: number;
  totalCategories: number;
}
