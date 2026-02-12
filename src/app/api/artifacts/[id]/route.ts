import { NextResponse } from "next/server";
import { getArtifact } from "@/lib/mock-data";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const artifact = getArtifact(id);

  if (!artifact) {
    return NextResponse.json(
      { error: "Artifact not found", id },
      { status: 404 }
    );
  }

  return NextResponse.json({ artifact });
}
