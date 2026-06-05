import { sqliteTable, text, integer, real, uniqueIndex, index } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

// ============================================================
// FEED SOURCES
// ============================================================

export const feedSources = sqliteTable(
  "feed_source",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    name: text("name").notNull(),
    url: text("url").notNull(),
    type: text("type").notNull(), // 'rss' | 'atom' | 'api' | 'scrape'
    sourceType: text("source_type").notNull(), // 'research' | 'news' | 'blog' | 'social'
    category: text("category"),
    logoUrl: text("logo_url"),
    isActive: integer("is_active", { mode: "boolean" }).default(true),
    fetchInterval: integer("fetch_interval").default(300),
    lastFetchedAt: text("last_fetched_at"),
    errorCount: integer("error_count").default(0),
    lastError: text("last_error"),
    config: text("config"), // JSON string
    createdAt: text("created_at").default(sql`(datetime('now'))`),
    updatedAt: text("updated_at").default(sql`(datetime('now'))`),
  },
  (table) => [uniqueIndex("idx_feed_source_url").on(table.url)]
);

// ============================================================
// ARTICLES (main table)
// ============================================================

export const articles = sqliteTable(
  "article",
  {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    sourceId: integer("source_id").references(() => feedSources.id, { onDelete: "set null" }),
    sourceName: text("source_name").notNull(),
    sourceUrl: text("source_url").notNull(),
    sourceDomain: text("source_domain"),
    title: text("title").notNull(),
    slug: text("slug").notNull().unique(),
    description: text("description"),
    content: text("content"),
    author: text("author"),
    publishedAt: text("published_at"), // ISO 8601 string
    fetchedAt: text("fetched_at").default(sql`(datetime('now'))`),
    url: text("url").notNull(),
    imageUrl: text("image_url"),
    language: text("language").default("en"),
    readTime: integer("read_time"),
    wordCount: integer("word_count"),
    score: integer("score").default(0),
    popularityScore: real("popularity_score").default(0),
    metadata: text("metadata"), // JSON string
    categoriesData: text("categories_data"), // JSON string: {name,slug,color}[]
    createdAt: text("created_at").default(sql`(datetime('now'))`),
    updatedAt: text("updated_at").default(sql`(datetime('now'))`),
  },
  (table) => [
    uniqueIndex("idx_article_source_url").on(table.sourceId, table.url),
    index("idx_article_slug").on(table.slug),
    index("idx_article_published_at").on(table.publishedAt),
    index("idx_article_popularity").on(table.popularityScore),
    index("idx_article_source_name").on(table.sourceName),
  ]
);

// ============================================================
// CATEGORIES
// ============================================================

export const categories = sqliteTable("category", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull().unique(),
  slug: text("slug").notNull().unique(),
  description: text("description"),
  color: text("color"),
  icon: text("icon"),
  parentId: integer("parent_id"),
  createdAt: text("created_at").default(sql`(datetime('now'))`),
});

export const articleCategories = sqliteTable(
  "article_category",
  {
    articleId: text("article_id")
      .references(() => articles.id, { onDelete: "cascade" })
      .notNull(),
    categoryId: integer("category_id")
      .references(() => categories.id, { onDelete: "cascade" })
      .notNull(),
    confidence: real("confidence").default(1.0),
    isAutoTagged: integer("is_auto_tagged", { mode: "boolean" }).default(true),
    createdAt: text("created_at").default(sql`(datetime('now'))`),
  },
  (table) => [index("idx_ac_article").on(table.articleId), index("idx_ac_category").on(table.categoryId)]
);

// ============================================================
// BOOKMARKS
// ============================================================

export const bookmarkCollections = sqliteTable(
  "bookmark_collection",
  {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    userId: text("user_id").notNull(),
    name: text("name").notNull(),
    color: text("color"),
    icon: text("icon"),
    createdAt: text("created_at").default(sql`(datetime('now'))`),
  }
);

export const bookmarks = sqliteTable(
  "bookmark",
  {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    userId: text("user_id").notNull(),
    articleId: text("article_id")
      .references(() => articles.id, { onDelete: "cascade" })
      .notNull(),
    collectionId: text("collection_id").references(() => bookmarkCollections.id, {
      onDelete: "set null",
    }),
    notes: text("notes"),
    createdAt: text("created_at").default(sql`(datetime('now'))`),
  },
  (table) => [uniqueIndex("idx_bookmark_user_article").on(table.userId, table.articleId)]
);

// ============================================================
// DIGESTS
// ============================================================

export const digests = sqliteTable("digest", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  date: text("date").notNull().unique(),
  title: text("title"),
  summary: text("summary"),
  topStoryIds: text("top_story_ids"), // JSON array
  stats: text("stats"), // JSON
  emailSent: integer("email_sent", { mode: "boolean" }).default(false),
  createdAt: text("created_at").default(sql`(datetime('now'))`),
});

// ============================================================
// TYPE EXPORTS
// ============================================================

export type FeedSource = typeof feedSources.$inferSelect;
export type Article = typeof articles.$inferSelect;
export type NewArticle = typeof articles.$inferInsert;
export type Category = typeof categories.$inferSelect;
export type ArticleCategory = typeof articleCategories.$inferSelect;
export type Bookmark = typeof bookmarks.$inferSelect;
export type BookmarkCollection = typeof bookmarkCollections.$inferSelect;
export type Digest = typeof digests.$inferSelect;
