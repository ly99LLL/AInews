# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**AINEWS** — 实时AI信息聚合平台。Aggregates AI news from 40+ RSS/API sources (Chinese & international), stores in SQLite, and generates AI-powered daily digests via DeepSeek API. Dark glassmorphism UI with Next.js 16 App Router + Tailwind v4.

## Commands

```bash
npm run go          # Start dev server (--turbo), auto-seeds & background-refreshes
npm run build       # Production build + type check
npm run seed        # Manual: clear old data, re-fetch from all 40+ sources
npm run lint        # ESLint (Biome installed but not fully configured)
```

No test suite yet. `vitest` and `@playwright/test` are installed but not implemented.

## Architecture

### Data Flow

```
40+ RSS/API sources → parser.ts → normalizer.ts → SQLite (better-sqlite3)
                              ↓
                    scheduled every 30min by scheduler.ts
                              ↓
              pages query SQLite directly (server components)
                              ↓
         /api/digest → DeepSeek API → AI-generated daily briefing
```

### Key Layers

| Layer | Entry Point | Purpose |
|-------|-------------|---------|
| Database | `src/lib/db/index.ts` | SQLite via better-sqlite3 + Drizzle ORM. DB file at `data/ainews.db` |
| Schema | `src/lib/db/schema.ts` | 7 tables: article, feed_source, category, article_category, bookmark, bookmark_collection, digest |
| Feeds | `src/lib/feeds/sources.ts` | 40+ source definitions (ArXiv, Chinese media, international tech blogs) |
| Fetcher | `src/lib/feeds/fetcher.ts` | Orchestrates fetch→parse→normalize→dedup→insert. Date validation: rejects >30d old and >1d future |
| Scheduler | `src/lib/feeds/scheduler.ts` | Singleton. Starts on first homepage load. Auto-fetches every 30min |
| AI Client | `src/lib/ai/client.ts` | OpenAI-compatible client pointed at DeepSeek (`api.deepseek.com`). Key in `.env.local` |
| Digest | `src/lib/ai/digest-composer.ts` | Sends article list to DeepSeek, parses JSON response into structured digest |
| Demo Data | `src/lib/demo-data.ts` | 12 mock articles + stats. Used as fallback when DB is empty |

### Page Routes (App Router)

- `/` — Homepage: hero + live stats + 100-article grid (last 30 days). Triggers auto-scheduler on first load
- `/article/[slug]` — Article detail with AI summary button, source links, related articles
- `/digest` — AI-generated daily briefing (yesterday's news, DeepSeek-powered)
- `/discover` — Browse all articles
- `/trending` — Sorted by popularityScore
- `/papers` — ArXiv-only filter
- `/search?q=` — Full-text search via SQLite LIKE on title/description/content
- `/category/[tag]` — Category landing pages
- `/bookmarks` — Saved articles (UI only, auth not wired)
- `/settings` — Preferences (UI only)

### API Routes

- `GET /api/articles` — Paginated article list + `POST` to trigger manual fetch
- `GET /api/articles/[id]` — Single article
- `GET /api/digest` — Generate AI digest from yesterday's articles (strict date filter)
- `POST /api/ai-summary` — Generate AI summary for a single article
- `GET /api/feeds` — List configured feed sources
- `GET /api/sse` — SSE endpoint (keepalive only, not yet wired to real events)

### Design System

- **Theme**: Dark-only. CSS custom properties in `src/app/globals.css` using Tailwind v4 `@theme`
- **Signature style**: `.glass-card` — `backdrop-blur-xl bg-white/[0.04] border-white/[0.08] rounded-2xl`
- **Accent colors**: Violet (`oklch(0.65 0.24 290)`) + Cyan (`oklch(0.72 0.18 195)`)
- **UI primitives**: `src/components/ui/` — Button, Card, Badge, Input, Skeleton, Tooltip, Separator, ScrollArea (Radix-based, shadcn-style)
- **Layout**: Sidebar (collapsible, 240px/68px) + TopBar (Cmd+K search) via `AppShell`

## Critical Conventions

### Database Queries (SQLite)
All pages use dynamic imports for DB access to avoid build-time connection errors:
```ts
const { db, articles } = await import("@/lib/db");
const { desc, eq } = await import("drizzle-orm");
```
Use `.all()` (not `.execute()`) to get rows from better-sqlite3 via Drizzle. Dates stored as ISO strings; convert with `new Date()` on read.

### Date Filtering
Three strict time windows:
- **Fetcher**: rejects `< 30 days ago` and `> tomorrow` (timezone error guard)
- **Homepage**: `gte(publishedAt, 30daysAgo)`, limit 100
- **Digest**: `gte(yesterdayStart) AND lt(todayStart)`, fallback to last 3 days

### API Keys
DeepSeek key in `.env.local` (gitignored via `.env*`). Check with `isDeepSeekConfigured()`. App degrades gracefully to demo data without it.

### Adding New Feed Sources
Edit `src/lib/feeds/sources.ts`. Each source needs: name, url, type (`rss`|`atom`|`api`|`scrape`), sourceType, fetchInterval. ArXiv and most feeds are `type: "rss"` — the `rss-parser` library handles both RSS 2.0 and Atom.

### Demo Mode
When `isDatabaseConnected()` returns false (empty articles table), all pages fall back to `DEMO_ARTICLES` from `src/lib/demo-data.ts`. Homepage shows a green "实时数据" badge when live, cyan "演示模式" when using demo data.

## Notes

- `docker-compose.yml` exists for PostgreSQL+Redis but is **not used** — the app runs entirely on SQLite
- `node_modules/next/dist/docs/` contains Next.js 16 breaking-change docs (referenced by AGENTS.md)
- The app name was changed from "DarkNews" → "AI新闻" → "AINEWS". Some legacy references may remain in comments
- Read `src/app/globals.css` for the full design token palette before modifying UI
