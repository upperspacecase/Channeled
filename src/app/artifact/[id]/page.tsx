import Link from "next/link";
import { notFound } from "next/navigation";
import { getArtifact, artifacts } from "@/lib/mock-data";
import ArtifactCard from "@/components/ArtifactCard";

function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default async function ArtifactPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const artifact = getArtifact(id);

  if (!artifact) {
    notFound();
  }

  // Get related artifacts (share at least one tag)
  const related = artifacts
    .filter(
      (a) =>
        a.id !== artifact.id &&
        a.tags.some((t) => artifact.tags.includes(t))
    )
    .slice(0, 3);

  const typeLabels: Record<string, string> = {
    sketch: "Sketch",
    voice_memo: "Voice Memo",
    poem: "Poem",
    photo: "Photograph",
    journal: "Journal Entry",
    drawing: "Drawing",
    song: "Song",
    letter: "Letter",
    note: "Note",
  };

  return (
    <div className="paper-texture min-h-screen">
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Link
            href="/browse"
            className="text-sm font-mono text-ink-faint hover:text-warmth-dark transition-colors"
          >
            &larr; back to browse
          </Link>
        </div>

        {/* Main content */}
        <article className="mb-16">
          {/* Type badge */}
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-mono text-ink-faint uppercase tracking-widest">
              {typeLabels[artifact.type] || artifact.type}
            </span>
            {artifact.authenticity_verified && (
              <span className="text-[11px] font-mono text-verified bg-verified/10 px-2 py-0.5 rounded-full">
                authenticity verified
              </span>
            )}
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-serif text-ink leading-tight mb-6">
            {artifact.title}
          </h1>

          {/* Context note - the story */}
          <div className="bg-paper border border-border rounded-lg p-6 mb-8">
            <div className="text-xs font-mono text-ink-faint uppercase tracking-wider mb-3">
              What was happening when this was made
            </div>
            <p className="text-base text-ink leading-relaxed font-serif">
              {artifact.context_note}
            </p>
            <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
              <span className="text-sm text-ink-light font-serif">
                &mdash; {artifact.creator_name}
              </span>
              <span className="text-xs text-ink-faint font-mono">
                {formatDate(artifact.created_at)}
              </span>
            </div>
          </div>

          {/* Preview area */}
          {artifact.preview_text && (
            <div className="mb-8">
              <div className="text-xs font-mono text-ink-faint uppercase tracking-wider mb-3">
                The artifact
              </div>
              <div className="bg-paper border border-border rounded-lg p-8">
                <pre className="whitespace-pre-wrap font-serif text-ink leading-relaxed text-base">
                  {artifact.preview_text}
                </pre>
              </div>
            </div>
          )}

          {/* Audio visualization for audio types */}
          {artifact.duration_seconds && (
            <div className="mb-8">
              <div className="text-xs font-mono text-ink-faint uppercase tracking-wider mb-3">
                The artifact
              </div>
              <div className="bg-paper border border-border rounded-lg p-8 flex flex-col items-center">
                {/* Fake waveform */}
                <div className="flex gap-[3px] items-center h-16 mb-4">
                  {Array.from({ length: 40 }, (_, i) => {
                    const h = Math.sin(i * 0.5) * 20 + Math.random() * 20 + 10;
                    return (
                      <div
                        key={i}
                        className="w-[3px] bg-warmth/50 rounded-full animate-pulse-slow"
                        style={{
                          height: `${h}px`,
                          animationDelay: `${i * 0.08}s`,
                        }}
                      />
                    );
                  })}
                </div>
                <div className="flex items-center gap-4">
                  <button className="w-10 h-10 rounded-full bg-warmth text-cream flex items-center justify-center hover:bg-warmth-dark transition-colors">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
                      <polygon points="3,1 12,7 3,13" />
                    </svg>
                  </button>
                  <span className="text-sm font-mono text-ink-faint">
                    0:00 / 0:{artifact.duration_seconds.toString().padStart(2, "0")}
                  </span>
                </div>
                <p className="text-xs text-ink-faint font-mono mt-3">
                  {artifact.file_type} &middot; preview only
                </p>
              </div>
            </div>
          )}

          {/* Image placeholder for visual types */}
          {["sketch", "drawing", "photo", "note"].includes(artifact.type) && (
            <div className="mb-8">
              <div className="text-xs font-mono text-ink-faint uppercase tracking-wider mb-3">
                The artifact
              </div>
              <div className="bg-paper border border-border rounded-lg p-8 flex flex-col items-center justify-center aspect-[4/3]">
                <div className="w-full h-full bg-cream-dark rounded flex flex-col items-center justify-center">
                  <div className="text-6xl text-border mb-4">
                    {artifact.type === "sketch" && "~"}
                    {artifact.type === "drawing" && "*"}
                    {artifact.type === "photo" && "[]"}
                    {artifact.type === "note" && "#"}
                  </div>
                  <p className="text-sm font-mono text-ink-faint">
                    {artifact.file_type}
                  </p>
                  <p className="text-xs font-mono text-ink-faint mt-1">
                    Full artifact available after purchase
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Tags */}
          <div className="mb-8">
            <div className="text-xs font-mono text-ink-faint uppercase tracking-wider mb-3">
              Tags
            </div>
            <div className="flex flex-wrap gap-2">
              {artifact.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/browse?tag=${tag}`}
                  className="text-sm font-mono px-3 py-1.5 rounded-full bg-tag-bg text-tag-text hover:bg-warmth-light transition-colors"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </div>

          {/* Purchase section */}
          <div className="border border-border rounded-lg p-6 bg-paper">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-2xl font-serif text-ink">
                  {formatPrice(artifact.price_cents)}
                </div>
                <div className="text-xs font-mono text-agent-blue mt-1">
                  Purchased by {artifact.purchased_by_agents} AI agent
                  {artifact.purchased_by_agents !== 1 ? "s" : ""}
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs font-mono text-ink-faint">
                  Authenticity
                </div>
                <div className="text-sm font-mono text-verified">
                  {artifact.authenticity_verified
                    ? "Selfie video verified"
                    : "Pending verification"}
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button className="flex-1 bg-ink text-cream py-3 rounded-lg font-serif text-sm hover:bg-ink-light transition-colors">
                Purchase via API
              </button>
              <button className="px-4 border border-border rounded-lg text-ink-faint hover:bg-cream-dark transition-colors">
                <span className="font-mono text-xs">cURL</span>
              </button>
            </div>

            <div className="mt-4 bg-ink rounded-lg p-4">
              <pre className="text-xs font-mono text-cream/70 overflow-x-auto">
{`curl -X POST https://api.sourcemarket.co/v1/artifacts/${artifact.id}/purchase \\
  -H "Authorization: Bearer sk_agent_..." \\
  -H "Content-Type: application/json" \\
  -d '{"agent_id": "your-agent-id"}'`}
              </pre>
            </div>
          </div>
        </article>

        {/* Related */}
        {related.length > 0 && (
          <section>
            <div className="border-t border-border pt-8 mb-6">
              <h2 className="text-xs font-mono text-ink-faint tracking-widest uppercase mb-1">
                Resonant artifacts
              </h2>
              <p className="text-sm text-ink-light font-serif">
                These share something with this one.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-5">
              {related.map((a) => (
                <ArtifactCard key={a.id} artifact={a} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
