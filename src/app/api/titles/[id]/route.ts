import { NextRequest, NextResponse } from "next/server";
import { getTitleById, getSimilarTitles } from "@/lib/data";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const title = getTitleById(id);

  if (!title) {
    return NextResponse.json({ error: "Title not found" }, { status: 404 });
  }

  const similar = getSimilarTitles(title);

  return NextResponse.json({
    title,
    similar,
  });
}
