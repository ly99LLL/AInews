import { NextRequest, NextResponse } from "next/server";
import { summarizeArticle } from "@/lib/ai/summarizer";

export async function POST(request: NextRequest) {
  try {
    const { title, description, content } = await request.json();

    if (!title) {
      return NextResponse.json(
        { success: false, error: "Title is required" },
        { status: 400 }
      );
    }

    const summary = await summarizeArticle(title, description || "", content || "");

    if (!summary) {
      return NextResponse.json(
        { success: false, error: "AI summary unavailable. Check API key." },
        { status: 503 }
      );
    }

    return NextResponse.json({ success: true, summary });
  } catch (error) {
    console.error("[AI Summary API] Error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to generate summary" },
      { status: 500 }
    );
  }
}
