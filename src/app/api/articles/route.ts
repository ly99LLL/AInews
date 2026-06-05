import { NextRequest, NextResponse } from "next/server";
import { db, articles } from "@/lib/db";
import { desc, sql, eq } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = Math.max(1, Number(searchParams.get("page")) || 1);
    const limit = Math.min(100, Math.max(1, Number(searchParams.get("limit")) || 20));
    const source = searchParams.get("source");
    const sort = searchParams.get("sort") || "latest";

    const offset = (page - 1) * limit;

    let query = db.select().from(articles).$dynamic();

    // Filter by source
    if (source) {
      query = query.where(eq(articles.sourceName, source));
    }

    // Order
    if (sort === "popular") {
      query = query.orderBy(desc(articles.popularityScore));
    } else {
      query = query.orderBy(desc(articles.publishedAt));
    }

    // Count total
    const [countResult] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(articles);
    const total = countResult?.count || 0;

    // Fetch page
    const data = await query.limit(limit).offset(offset);

    return NextResponse.json({
      success: true,
      data: {
        articles: data,
        total,
        page,
        pageSize: limit,
        hasMore: offset + limit < total,
      },
    });
  } catch (error) {
    console.error("[API] Articles error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch articles" },
      { status: 500 }
    );
  }
}

// Trigger manual feed fetch
export async function POST() {
  try {
    const { fetchAllFeeds } = await import("@/lib/feeds/fetcher");
    // Fire and forget
    fetchAllFeeds().catch(console.error);

    return NextResponse.json({
      success: true,
      data: { message: "Feed fetch triggered" },
    });
  } catch (error) {
    console.error("[API] Trigger fetch error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to trigger fetch" },
      { status: 500 }
    );
  }
}
