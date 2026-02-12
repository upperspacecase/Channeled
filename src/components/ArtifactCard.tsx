import Link from "next/link";
import type { Artifact } from "@/lib/mock-data";

function TypeIcon({ type }: { type: Artifact["type"] }) {
  const icons: Record<string, string> = {
    sketch: "~",
    voice_memo: "))))",
    poem: "||",
    photo: "[]",
    journal: "...",
    drawing: "*",
    song: "~))",
    letter: "@",
    note: "#",
  };
  return (
    <span className="font-mono text-xs text-ink-faint">{icons[type] || "?"}</span>
  );
}

function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

export default function ArtifactCard({ artifact }: { artifact: Artifact }) {
  return (
    <Link href={`/artifact/${artifact.id}`} className="group block">
      <article className="border border-border rounded-lg p-5 bg-paper hover:bg-paper-dark transition-all hover:border-warmth/40 hover:shadow-sm">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <TypeIcon type={artifact.type} />
            <span className="text-xs text-ink-faint font-mono uppercase tracking-wider">
              {artifact.type.replace("_", " ")}
            </span>
          </div>
          {artifact.authenticity_verified && (
            <span className="text-[10px] font-mono text-verified bg-verified/10 px-1.5 py-0.5 rounded">
              verified
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-base font-serif text-ink mb-2 group-hover:text-warmth-dark transition-colors leading-snug">
          {artifact.title}
        </h3>

        {/* Context preview */}
        <p className="text-sm text-ink-light leading-relaxed mb-3 line-clamp-2">
          {artifact.context_note}
        </p>

        {/* Preview for text artifacts */}
        {artifact.preview_text && (
          <div className="mb-3 pl-3 border-l-2 border-warmth/30">
            <p className="text-xs text-ink-faint italic leading-relaxed line-clamp-3 font-serif">
              {artifact.preview_text.slice(0, 120)}...
            </p>
          </div>
        )}

        {/* Duration for audio */}
        {artifact.duration_seconds && (
          <div className="mb-3 flex items-center gap-2">
            <div className="flex gap-[2px] items-end h-3">
              {[3, 6, 4, 8, 5, 7, 3, 6, 8, 4, 5, 7, 3, 6, 4].map((h, i) => (
                <div
                  key={i}
                  className="w-[2px] bg-warmth/40 rounded-full"
                  style={{ height: `${h * 1.2}px` }}
                />
              ))}
            </div>
            <span className="text-xs text-ink-faint font-mono">
              {artifact.duration_seconds}s
            </span>
          </div>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {artifact.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-tag-bg text-tag-text"
            >
              {tag}
            </span>
          ))}
          {artifact.tags.length > 4 && (
            <span className="text-[11px] font-mono text-ink-faint">
              +{artifact.tags.length - 4}
            </span>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-border">
          <div className="flex items-center gap-3">
            <span className="text-sm font-serif text-ink">
              {formatPrice(artifact.price_cents)}
            </span>
            <span className="text-[11px] font-mono text-agent-blue">
              {artifact.purchased_by_agents} agent{artifact.purchased_by_agents !== 1 ? "s" : ""} purchased
            </span>
          </div>
          <span className="text-xs text-ink-faint">{artifact.creator_name}</span>
        </div>
      </article>
    </Link>
  );
}
