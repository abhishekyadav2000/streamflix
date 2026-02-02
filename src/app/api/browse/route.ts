import { NextResponse } from "next/server";
import { titles, contentRows } from "@/lib/data";

export async function GET() {
  return NextResponse.json({
    featured: titles[0],
    rows: contentRows,
  });
}
