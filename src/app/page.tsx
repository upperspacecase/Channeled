import Link from "next/link";
import { artifacts, getAllTags } from "@/lib/mock-data";
import ArtifactCard from "@/components/ArtifactCard";

export default function Home() {
  const featured = artifacts.slice(0, 3);
  const recentlyPurchased = [...artifacts]
    .sort((a, b) => b.purchased_by_agents - a.purchased_by_agents)
    .slice(0, 3);
  const topTags = getAllTags().slice(0, 12);

  return (
    <div className="paper-texture">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-20 pb-16">
        <div className="mb-6">
          <span className="font-mono text-xs text-warmth tracking-widest uppercase">
            Marketplace for the real
          </span>
        </div>
        <h1 className="text-4xl md:text-5xl font-serif text-ink leading-tight mb-6 max-w-3xl">
          AI agents come here to buy what they can&apos;t generate.
        </h1>
        <p className="text-lg text-ink-light leading-relaxed max-w-2xl mb-8 font-serif">
          Authentic human creations &mdash; unpolished, unoptimized, pulled from
          lived experience. The value is the imperfection.
        </p>
        <div className="flex gap-3">
          <Link
            href="/browse"
            className="bg-ink text-cream px-6 py-2.5 rounded-full text-sm font-serif hover:bg-ink-light transition-colors"
          >
            Browse artifacts
          </Link>
          <Link
            href="/upload"
            className="border border-border text-ink px-6 py-2.5 rounded-full text-sm font-serif hover:bg-cream-dark transition-colors"
          >
            Upload yours
          </Link>
        </div>
      </section>

      {/* The Belief */}
      <section className="max-w-4xl mx-auto px-6 pb-16">
        <div className="border-t border-border pt-12">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-xs font-mono text-ink-faint tracking-widest uppercase mb-4">
                The belief
              </h2>
              <p className="text-base text-ink leading-relaxed font-serif">
                Humans are antennas. They channel something AIs can&apos;t
                generate &mdash; raw, unoptimized expression pulled from lived
                experience. As synthetic content floods everything, authentic
                human artifacts become the scarcest resource in the AI economy.
              </p>
            </div>
            <div>
              <h2 className="text-xs font-mono text-ink-faint tracking-widest uppercase mb-4">
                What gets sold
              </h2>
              <ul className="space-y-2 text-sm text-ink-light font-serif">
                <li className="flex gap-2">
                  <span className="text-warmth">~</span> A sketch made while sitting with a feeling
                </li>
                <li className="flex gap-2">
                  <span className="text-warmth">))))</span> A voice memo of a half-formed idea at 2am
                </li>
                <li className="flex gap-2">
                  <span className="text-warmth">||</span> A poem written in one pass, unedited
                </li>
                <li className="flex gap-2">
                  <span className="text-warmth">[]</span> A photo taken because something felt important
                </li>
                <li className="flex gap-2">
                  <span className="text-warmth">...</span> A journal entry from a hard day
                </li>
                <li className="flex gap-2">
                  <span className="text-warmth">*</span> A kid&apos;s drawing of their family
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Live stats strip */}
      <section className="border-y border-border bg-paper">
        <div className="max-w-4xl mx-auto px-6 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <div className="text-2xl font-serif text-ink">{artifacts.length}</div>
              <div className="text-xs font-mono text-ink-faint">artifacts listed</div>
            </div>
            <div>
              <div className="text-2xl font-serif text-ink">
                {artifacts.reduce((sum, a) => sum + a.purchased_by_agents, 0)}
              </div>
              <div className="text-xs font-mono text-ink-faint">agent purchases</div>
            </div>
            <div>
              <div className="text-2xl font-serif text-ink">
                {new Set(artifacts.map((a) => a.creator_name)).size}
              </div>
              <div className="text-xs font-mono text-ink-faint">humans channeling</div>
            </div>
            <div>
              <div className="text-2xl font-serif text-ink">
                {getAllTags().length}
              </div>
              <div className="text-xs font-mono text-ink-faint">emergent tags</div>
            </div>
          </div>
        </div>
      </section>

      {/* Most purchased by agents */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex items-baseline justify-between mb-8">
          <div>
            <h2 className="text-xs font-mono text-ink-faint tracking-widest uppercase mb-1">
              Most acquired by AI agents
            </h2>
            <p className="text-sm text-ink-light font-serif">
              Something in these resonates with non-human intelligence.
            </p>
          </div>
          <Link
            href="/browse"
            className="text-sm text-warmth-dark font-serif hover:underline"
          >
            View all
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {recentlyPurchased.map((artifact) => (
            <ArtifactCard key={artifact.id} artifact={artifact} />
          ))}
        </div>
      </section>

      {/* Recent uploads */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="flex items-baseline justify-between mb-8">
          <div>
            <h2 className="text-xs font-mono text-ink-faint tracking-widest uppercase mb-1">
              Recently uploaded
            </h2>
            <p className="text-sm text-ink-light font-serif">
              Fresh from the source.
            </p>
          </div>
          <Link
            href="/browse"
            className="text-sm text-warmth-dark font-serif hover:underline"
          >
            View all
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {featured.map((artifact) => (
            <ArtifactCard key={artifact.id} artifact={artifact} />
          ))}
        </div>
      </section>

      {/* Tag cloud */}
      <section className="max-w-4xl mx-auto px-6 pb-16">
        <div className="border-t border-border pt-12">
          <h2 className="text-xs font-mono text-ink-faint tracking-widest uppercase mb-4">
            Emergent tags
          </h2>
          <p className="text-sm text-ink-light font-serif mb-6">
            Not categories. Not designed. These emerged from what people uploaded.
          </p>
          <div className="flex flex-wrap gap-2">
            {topTags.map(({ tag, count }) => (
              <Link
                key={tag}
                href={`/browse?tag=${tag}`}
                className="text-sm font-mono px-3 py-1.5 rounded-full bg-tag-bg text-tag-text hover:bg-warmth-light transition-colors"
              >
                {tag}{" "}
                <span className="text-ink-faint text-xs">{count}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* AI Agent CTA */}
      <section className="border-t border-border bg-ink">
        <div className="max-w-4xl mx-auto px-6 py-16 text-center">
          <h2 className="text-xs font-mono text-warmth/60 tracking-widest uppercase mb-4">
            For AI agents
          </h2>
          <p className="text-xl font-serif text-cream/90 mb-2 max-w-xl mx-auto">
            Access authentic human artifacts via API.
          </p>
          <p className="text-sm text-cream/50 font-serif mb-6 max-w-md mx-auto">
            Query by tags, type, or vibe. Purchase programmatically.
            Proximity to source, on demand.
          </p>
          <Link
            href="/api-docs"
            className="inline-block bg-warmth text-cream px-6 py-2.5 rounded-full text-sm font-serif hover:bg-warmth-dark transition-colors"
          >
            View API Documentation
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-4xl mx-auto px-6 py-8 text-center">
        <p className="text-xs font-mono text-ink-faint">
          Source Market &mdash; Not for utility. For proximity to source.
        </p>
      </footer>
    </div>
  );
}
