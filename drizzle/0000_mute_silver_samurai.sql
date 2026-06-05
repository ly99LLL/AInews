CREATE TABLE `article_category` (
	`article_id` text NOT NULL,
	`category_id` integer NOT NULL,
	`confidence` real DEFAULT 1,
	`is_auto_tagged` integer DEFAULT true,
	`created_at` text DEFAULT (datetime('now')),
	FOREIGN KEY (`article_id`) REFERENCES `article`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`category_id`) REFERENCES `category`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `idx_ac_article` ON `article_category` (`article_id`);--> statement-breakpoint
CREATE INDEX `idx_ac_category` ON `article_category` (`category_id`);--> statement-breakpoint
CREATE TABLE `article` (
	`id` text PRIMARY KEY NOT NULL,
	`source_id` integer,
	`source_name` text NOT NULL,
	`source_url` text NOT NULL,
	`source_domain` text,
	`title` text NOT NULL,
	`slug` text NOT NULL,
	`description` text,
	`content` text,
	`author` text,
	`published_at` text,
	`fetched_at` text DEFAULT (datetime('now')),
	`url` text NOT NULL,
	`image_url` text,
	`language` text DEFAULT 'en',
	`read_time` integer,
	`word_count` integer,
	`score` integer DEFAULT 0,
	`popularity_score` real DEFAULT 0,
	`metadata` text,
	`categories_data` text,
	`created_at` text DEFAULT (datetime('now')),
	`updated_at` text DEFAULT (datetime('now')),
	FOREIGN KEY (`source_id`) REFERENCES `feed_source`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE UNIQUE INDEX `article_slug_unique` ON `article` (`slug`);--> statement-breakpoint
CREATE UNIQUE INDEX `idx_article_source_url` ON `article` (`source_id`,`url`);--> statement-breakpoint
CREATE INDEX `idx_article_slug` ON `article` (`slug`);--> statement-breakpoint
CREATE INDEX `idx_article_published_at` ON `article` (`published_at`);--> statement-breakpoint
CREATE INDEX `idx_article_popularity` ON `article` (`popularity_score`);--> statement-breakpoint
CREATE INDEX `idx_article_source_name` ON `article` (`source_name`);--> statement-breakpoint
CREATE TABLE `bookmark_collection` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`name` text NOT NULL,
	`color` text,
	`icon` text,
	`created_at` text DEFAULT (datetime('now'))
);
--> statement-breakpoint
CREATE TABLE `bookmark` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`article_id` text NOT NULL,
	`collection_id` text,
	`notes` text,
	`created_at` text DEFAULT (datetime('now')),
	FOREIGN KEY (`article_id`) REFERENCES `article`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`collection_id`) REFERENCES `bookmark_collection`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE UNIQUE INDEX `idx_bookmark_user_article` ON `bookmark` (`user_id`,`article_id`);--> statement-breakpoint
CREATE TABLE `category` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`slug` text NOT NULL,
	`description` text,
	`color` text,
	`icon` text,
	`parent_id` integer,
	`created_at` text DEFAULT (datetime('now'))
);
--> statement-breakpoint
CREATE UNIQUE INDEX `category_name_unique` ON `category` (`name`);--> statement-breakpoint
CREATE UNIQUE INDEX `category_slug_unique` ON `category` (`slug`);--> statement-breakpoint
CREATE TABLE `digest` (
	`id` text PRIMARY KEY NOT NULL,
	`date` text NOT NULL,
	`title` text,
	`summary` text,
	`top_story_ids` text,
	`stats` text,
	`email_sent` integer DEFAULT false,
	`created_at` text DEFAULT (datetime('now'))
);
--> statement-breakpoint
CREATE UNIQUE INDEX `digest_date_unique` ON `digest` (`date`);--> statement-breakpoint
CREATE TABLE `feed_source` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`url` text NOT NULL,
	`type` text NOT NULL,
	`source_type` text NOT NULL,
	`category` text,
	`logo_url` text,
	`is_active` integer DEFAULT true,
	`fetch_interval` integer DEFAULT 300,
	`last_fetched_at` text,
	`error_count` integer DEFAULT 0,
	`last_error` text,
	`config` text,
	`created_at` text DEFAULT (datetime('now')),
	`updated_at` text DEFAULT (datetime('now'))
);
--> statement-breakpoint
CREATE UNIQUE INDEX `idx_feed_source_url` ON `feed_source` (`url`);