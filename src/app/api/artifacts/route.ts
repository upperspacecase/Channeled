import { NextRequest, NextResponse } from "next/server";
import { searchArtifacts, artifacts } from "@/lib/mock-data";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;

  const tags = searchParams.get("tags")?.split(",").filter(Boolean);
  const type = searchParams.get("type") || undefined;
  const q = searchParams.get("q") || undefined;
  const limit = Math.min(parseInt(searchParams.get("limit") || "20"), 100);
  const offset = parseInt(searchParams.get("offset") || "0");

  let results = searchArtifacts(q, tags, type);
  const total = results.length;

  results = results.slice(offset, offset + limit);

  return NextResponse.json({
    artifacts: results,
    total,
    limit,
    offset,
  });
}
