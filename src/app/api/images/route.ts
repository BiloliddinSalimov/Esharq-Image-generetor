import { NextRequest, NextResponse } from "next/server";
import { searchImages } from "@/lib/unsplash";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q")?.trim() ?? "";
  if (!q) {
    return NextResponse.json({ images: [] });
  }

  try {
    const images = await searchImages(q);
    return NextResponse.json({ images });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
