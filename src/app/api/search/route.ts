import { NextRequest, NextResponse } from "next/server";
import { searchTitles } from "@/lib/data";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get("q") || "";

  if (!query.trim()) {
    return NextResponse.json({ results: [] });
  }

  const results = searchTitles(query);
  return NextResponse.json({ results });
}
