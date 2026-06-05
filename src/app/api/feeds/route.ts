import { NextResponse } from "next/server";
import { DEFAULT_FEED_SOURCES } from "@/lib/feeds/sources";

export async function GET() {
  try {
    const sources = DEFAULT_FEED_SOURCES.map((s) => ({
      name: s.name,
      url: s.url,
      type: s.type,
      sourceType: s.sourceType,
      category: s.category,
      fetchInterval: s.fetchInterval,
    }));

    return NextResponse.json({
      success: true,
      data: {
        sources,
        total: sources.length,
        active: sources.length,
      },
    });
  } catch (error) {
    console.error("[API] Feeds error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch feeds" },
      { status: 500 }
    );
  }
}
