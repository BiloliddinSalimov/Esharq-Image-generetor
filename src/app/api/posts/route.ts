import { NextResponse } from "next/server";
import { fetchDraftPosts } from "@/lib/notion";
import { mockPosts } from "@/lib/mockPosts";

export const dynamic = "force-dynamic";

export async function GET() {
  if (process.env.USE_MOCK_DATA === "true") {
    return NextResponse.json({ posts: mockPosts, source: "mock" });
  }

  try {
    const posts = await fetchDraftPosts();
    return NextResponse.json({ posts, source: "notion" });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.warn("[api/posts] Notion failed, falling back to mock:", message);
    return NextResponse.json({
      posts: mockPosts,
      source: "mock-fallback",
      notionError: message,
    });
  }
}
