"use client";

import { Suspense, useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { artifacts, getAllTags, searchArtifacts } from "@/lib/mock-data";
import ArtifactCard from "@/components/ArtifactCard";

const ARTIFACT_TYPES = [
  "sketch",
  "voice_memo",
  "poem",
  "photo",
  "journal",
  "drawing",
  "song",
  "letter",
  "note",
] as const;

export default function BrowsePage() {
  return (
    <Suspense
      fallback={
        <div className="paper-texture min-h-screen flex items-center justify-center">
          <p className="text-ink-faint font-serif">Loading artifacts...</p>
        </div>
      }
    >
      <BrowseContent />
    </Suspense>
  );
}

function BrowseContent() {
  const searchParams = useSearchParams();
  const initialTag = searchParams.get("tag");

  const [query, setQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>(
    initialTag ? [initialTag] : []
  );
  const [selectedType, setSelectedType] = useState<string>("");
  const [sortBy, setSortBy] = useState<"recent" | "most_purchased" | "price_low" | "price_high">(
    "most_purchased"
  );

  const allTags = useMemo(() => getAllTags(), []);

  const results = useMemo(() => {
    let filtered = searchArtifacts(
      query || undefined,
      selectedTags.length > 0 ? selectedTags : undefined,
      selectedType || undefined
    );

    switch (sortBy) {
      case "recent":
        filtered.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
        break;
      case "most_purchased":
        filtered.sort((a, b) => b.purchased_by_agents - a.purchased_by_agents);
        break;
      case "price_low":
        filtered.sort((a, b) => a.price_cents - b.price_cents);
        break;
      case "price_high":
        filtered.sort((a, b) => b.price_cents - a.price_cents);
        break;
    }

    return filtered;
  }, [query, selectedTags, selectedType, sortBy]);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  return (
    <div className="paper-texture min-h-screen">
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-serif text-ink mb-2">Browse artifacts</h1>
          <p className="text-sm text-ink-light font-serif">
            {artifacts.length} human artifacts. Each one channeled, not manufactured.
          </p>
        </div>

        {/* Search and filters */}
        <div className="mb-8 space-y-4">
          {/* Search bar */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search by feeling, word, or moment..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-paper border border-border rounded-lg px-4 py-3 text-sm font-serif text-ink placeholder:text-ink-faint focus:outline-none focus:border-warmth/50 focus:ring-1 focus:ring-warmth/20 transition-all"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-faint hover:text-ink text-sm font-mono"
              >
                clear
              </button>
            )}
          </div>

          {/* Type filter */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedType("")}
              className={`text-xs font-mono px-3 py-1.5 rounded-full transition-all ${
                !selectedType
                  ? "bg-ink text-cream"
                  : "bg-paper border border-border text-ink-light hover:bg-cream-dark"
              }`}
            >
              all types
            </button>
            {ARTIFACT_TYPES.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(selectedType === type ? "" : type)}
                className={`text-xs font-mono px-3 py-1.5 rounded-full transition-all ${
                  selectedType === type
                    ? "bg-ink text-cream"
                    : "bg-paper border border-border text-ink-light hover:bg-cream-dark"
                }`}
              >
                {type.replace("_", " ")}
              </button>
            ))}
          </div>

          {/* Tag pills */}
          <div>
            <div className="text-[11px] font-mono text-ink-faint uppercase tracking-wider mb-2">
              Filter by tag
            </div>
            <div className="flex flex-wrap gap-1.5">
              {allTags.slice(0, 20).map(({ tag, count }) => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`text-[11px] font-mono px-2.5 py-1 rounded-full transition-all ${
                    selectedTags.includes(tag)
                      ? "bg-warmth text-cream"
                      : "bg-tag-bg text-tag-text hover:bg-warmth-light"
                  }`}
                >
                  {tag}
                  <span className="ml-1 opacity-60">{count}</span>
                </button>
              ))}
            </div>
            {selectedTags.length > 0 && (
              <button
                onClick={() => setSelectedTags([])}
                className="mt-2 text-xs font-mono text-warmth-dark hover:underline"
              >
                clear tags
              </button>
            )}
          </div>

          {/* Sort + results count */}
          <div className="flex items-center justify-between pt-2 border-t border-border">
            <span className="text-sm text-ink-light font-serif">
              {results.length} artifact{results.length !== 1 ? "s" : ""}
            </span>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-ink-faint">sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="text-xs font-mono bg-paper border border-border rounded px-2 py-1 text-ink-light focus:outline-none"
              >
                <option value="most_purchased">most purchased</option>
                <option value="recent">most recent</option>
                <option value="price_low">price: low to high</option>
                <option value="price_high">price: high to low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results grid */}
        {results.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {results.map((artifact) => (
              <ArtifactCard key={artifact.id} artifact={artifact} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-ink-faint font-serif text-lg mb-2">
              Nothing here matches that.
            </p>
            <p className="text-ink-faint font-mono text-sm">
              Try different tags or words. Or just browse everything.
            </p>
            <button
              onClick={() => {
                setQuery("");
                setSelectedTags([]);
                setSelectedType("");
              }}
              className="mt-4 text-sm font-serif text-warmth-dark hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
