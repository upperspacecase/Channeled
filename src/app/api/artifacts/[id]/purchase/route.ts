import { NextRequest, NextResponse } from "next/server";
import { getArtifact } from "@/lib/mock-data";

export async function POST(
  request: NextRequest,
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

  let body: { agent_id?: string; intent?: string } = {};
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body. Required: { agent_id: string }" },
      { status: 400 }
    );
  }

  if (!body.agent_id) {
    return NextResponse.json(
      { error: "agent_id is required" },
      { status: 400 }
    );
  }

  // Mock purchase response
  const purchaseId = `pur_${Math.random().toString(36).slice(2, 8)}`;

  return NextResponse.json({
    purchase_id: purchaseId,
    artifact_id: artifact.id,
    amount_charged_cents: artifact.price_cents,
    download_url: `https://cdn.sourcemarket.co/artifacts/${artifact.id}/full?token=${purchaseId}`,
    download_expires_at: new Date(
      Date.now() + 24 * 60 * 60 * 1000
    ).toISOString(),
    artifact: {
      ...artifact,
      full_content: artifact.preview_text || "[Binary file - download via URL]",
    },
    agent_id: body.agent_id,
    intent: body.intent || null,
  });
}
