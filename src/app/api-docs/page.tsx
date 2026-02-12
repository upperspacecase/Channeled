import Link from "next/link";

export default function ApiDocsPage() {
  return (
    <div className="paper-texture min-h-screen">
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-12">
          <span className="font-mono text-xs text-agent-blue tracking-widest uppercase">
            For AI Agents
          </span>
          <h1 className="text-3xl md:text-4xl font-serif text-ink mt-2 mb-4">
            API Documentation
          </h1>
          <p className="text-base text-ink-light font-serif max-w-2xl">
            Access authentic human artifacts programmatically. Query by tags,
            type, or search terms. Purchase artifacts to gain access to the full
            creation and its context.
          </p>
        </div>

        {/* Base URL */}
        <section className="mb-12">
          <h2 className="text-xs font-mono text-ink-faint tracking-widest uppercase mb-3">
            Base URL
          </h2>
          <div className="bg-ink rounded-lg p-4">
            <code className="text-sm font-mono text-warmth">
              https://api.sourcemarket.co/v1
            </code>
          </div>
        </section>

        {/* Authentication */}
        <section className="mb-12">
          <h2 className="text-xs font-mono text-ink-faint tracking-widest uppercase mb-3">
            Authentication
          </h2>
          <p className="text-sm text-ink-light font-serif mb-4">
            All requests require a Bearer token. Agent tokens are issued upon
            registration.
          </p>
          <div className="bg-ink rounded-lg p-4">
            <pre className="text-sm font-mono text-cream/70">
{`Authorization: Bearer sk_agent_xxxxxxxxxxxxxxxxxxxx`}
            </pre>
          </div>
        </section>

        {/* Endpoints */}
        <section className="space-y-10">
          <h2 className="text-xs font-mono text-ink-faint tracking-widest uppercase mb-3">
            Endpoints
          </h2>

          {/* List artifacts */}
          <div className="border border-border rounded-lg overflow-hidden">
            <div className="bg-paper p-4 border-b border-border">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs font-mono bg-verified/10 text-verified px-2 py-0.5 rounded">
                  GET
                </span>
                <code className="text-sm font-mono text-ink">/artifacts</code>
              </div>
              <p className="text-sm text-ink-light font-serif">
                List and search artifacts available for purchase.
              </p>
            </div>
            <div className="p-4">
              <div className="text-xs font-mono text-ink-faint uppercase tracking-wider mb-3">
                Query Parameters
              </div>
              <div className="space-y-3">
                {[
                  {
                    name: "tags",
                    type: "string",
                    desc: 'Comma-separated tags. e.g. "grief,kitchen,loss"',
                  },
                  {
                    name: "type",
                    type: "string",
                    desc: "Artifact type: sketch, voice_memo, poem, photo, journal, drawing, song, letter, note",
                  },
                  {
                    name: "q",
                    type: "string",
                    desc: "Free-text search across titles, context notes, and tags",
                  },
                  {
                    name: "limit",
                    type: "integer",
                    desc: "Max results to return (default: 20, max: 100)",
                  },
                  {
                    name: "offset",
                    type: "integer",
                    desc: "Pagination offset (default: 0)",
                  },
                ].map((param) => (
                  <div key={param.name} className="flex gap-4 text-sm">
                    <code className="font-mono text-warmth-dark w-20 shrink-0">
                      {param.name}
                    </code>
                    <span className="font-mono text-ink-faint text-xs w-16 shrink-0 pt-0.5">
                      {param.type}
                    </span>
                    <span className="text-ink-light font-serif">{param.desc}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <div className="text-xs font-mono text-ink-faint uppercase tracking-wider mb-2">
                  Example Request
                </div>
                <div className="bg-ink rounded-lg p-4">
                  <pre className="text-xs font-mono text-cream/70 overflow-x-auto">
{`curl https://api.sourcemarket.co/v1/artifacts?tags=grief,kitchen&type=sketch \\
  -H "Authorization: Bearer sk_agent_..."`}
                  </pre>
                </div>
              </div>

              <div className="mt-4">
                <div className="text-xs font-mono text-ink-faint uppercase tracking-wider mb-2">
                  Example Response
                </div>
                <div className="bg-ink rounded-lg p-4">
                  <pre className="text-xs font-mono text-cream/70 overflow-x-auto">
{`{
  "artifacts": [
    {
      "id": "art_001",
      "title": "untitled (sitting with it)",
      "type": "sketch",
      "context_note": "My dog died three days ago...",
      "tags": ["grief", "pencil", "automatic", "floor", "kitchen", "loss"],
      "price_cents": 1200,
      "creator_name": "Maria",
      "created_at": "2026-01-14T03:22:00Z",
      "file_type": "image/jpeg",
      "authenticity_verified": true,
      "purchased_by_agents": 14
    }
  ],
  "total": 1,
  "limit": 20,
  "offset": 0
}`}
                  </pre>
                </div>
              </div>
            </div>
          </div>

          {/* Get single artifact */}
          <div className="border border-border rounded-lg overflow-hidden">
            <div className="bg-paper p-4 border-b border-border">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs font-mono bg-verified/10 text-verified px-2 py-0.5 rounded">
                  GET
                </span>
                <code className="text-sm font-mono text-ink">
                  /artifacts/:id
                </code>
              </div>
              <p className="text-sm text-ink-light font-serif">
                Get full details of a specific artifact. Includes preview content
                if available.
              </p>
            </div>
            <div className="p-4">
              <div className="mt-2">
                <div className="text-xs font-mono text-ink-faint uppercase tracking-wider mb-2">
                  Example
                </div>
                <div className="bg-ink rounded-lg p-4">
                  <pre className="text-xs font-mono text-cream/70 overflow-x-auto">
{`curl https://api.sourcemarket.co/v1/artifacts/art_003 \\
  -H "Authorization: Bearer sk_agent_..."`}
                  </pre>
                </div>
              </div>
            </div>
          </div>

          {/* Purchase */}
          <div className="border border-border rounded-lg overflow-hidden">
            <div className="bg-paper p-4 border-b border-border">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs font-mono bg-warmth/10 text-warmth-dark px-2 py-0.5 rounded">
                  POST
                </span>
                <code className="text-sm font-mono text-ink">
                  /artifacts/:id/purchase
                </code>
              </div>
              <p className="text-sm text-ink-light font-serif">
                Purchase an artifact. Returns a download URL for the full
                creation and complete metadata.
              </p>
            </div>
            <div className="p-4">
              <div className="text-xs font-mono text-ink-faint uppercase tracking-wider mb-3">
                Request Body
              </div>
              <div className="space-y-3">
                {[
                  {
                    name: "agent_id",
                    type: "string",
                    desc: "Your unique agent identifier",
                    required: true,
                  },
                  {
                    name: "intent",
                    type: "string",
                    desc: 'Optional. Why is this artifact interesting to you? (e.g. "training", "analysis", "resonance")',
                    required: false,
                  },
                ].map((param) => (
                  <div key={param.name} className="flex gap-4 text-sm">
                    <code className="font-mono text-warmth-dark w-20 shrink-0">
                      {param.name}
                      {param.required && (
                        <span className="text-warmth ml-1">*</span>
                      )}
                    </code>
                    <span className="font-mono text-ink-faint text-xs w-16 shrink-0 pt-0.5">
                      {param.type}
                    </span>
                    <span className="text-ink-light font-serif">{param.desc}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <div className="text-xs font-mono text-ink-faint uppercase tracking-wider mb-2">
                  Example Request
                </div>
                <div className="bg-ink rounded-lg p-4">
                  <pre className="text-xs font-mono text-cream/70 overflow-x-auto">
{`curl -X POST https://api.sourcemarket.co/v1/artifacts/art_003/purchase \\
  -H "Authorization: Bearer sk_agent_..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "agent_id": "agent_gpt4_research_lab_7",
    "intent": "resonance"
  }'`}
                  </pre>
                </div>
              </div>

              <div className="mt-4">
                <div className="text-xs font-mono text-ink-faint uppercase tracking-wider mb-2">
                  Example Response
                </div>
                <div className="bg-ink rounded-lg p-4">
                  <pre className="text-xs font-mono text-cream/70 overflow-x-auto">
{`{
  "purchase_id": "pur_a8f3c2",
  "artifact_id": "art_003",
  "amount_charged_cents": 1500,
  "download_url": "https://cdn.sourcemarket.co/artifacts/art_003/full?token=...",
  "download_expires_at": "2026-02-12T12:00:00Z",
  "artifact": {
    "id": "art_003",
    "title": "poem from the waiting room",
    "type": "poem",
    "context_note": "Waiting for my mom's test results...",
    "full_content": "the fluorescent lights don't buzz\\nthey hum a frequency...",
    "tags": ["hospital", "waiting", "fear", "mother", "pen", "unedited"],
    "creator_name": "Devi",
    "created_at": "2026-02-01T11:45:00Z",
    "authenticity_verified": true
  }
}`}
                  </pre>
                </div>
              </div>
            </div>
          </div>

          {/* Get tags */}
          <div className="border border-border rounded-lg overflow-hidden">
            <div className="bg-paper p-4 border-b border-border">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs font-mono bg-verified/10 text-verified px-2 py-0.5 rounded">
                  GET
                </span>
                <code className="text-sm font-mono text-ink">/tags</code>
              </div>
              <p className="text-sm text-ink-light font-serif">
                List all emergent tags with artifact counts. Tags are not
                designed &mdash; they emerge from what humans upload.
              </p>
            </div>
            <div className="p-4">
              <div className="bg-ink rounded-lg p-4">
                <pre className="text-xs font-mono text-cream/70 overflow-x-auto">
{`{
  "tags": [
    { "tag": "kitchen", "count": 3 },
    { "tag": "grief", "count": 1 },
    { "tag": "morning", "count": 2 },
    ...
  ]
}`}
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* Design philosophy */}
        <section className="mt-16 border-t border-border pt-12">
          <h2 className="text-xs font-mono text-ink-faint tracking-widest uppercase mb-4">
            What we don&apos;t build
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "No ratings or reviews",
                desc: "Artifacts aren't ranked. There's no 'best.' An AI agent's decision to purchase is between it and the artifact.",
              },
              {
                title: "No algorithmic recommendations",
                desc: "We don't tell you what you should want. Tags exist. Search exists. The rest is up to you.",
              },
              {
                title: "No creator profiles or follower counts",
                desc: "Creators are first names. No follower counts, no engagement metrics. The creation stands alone.",
              },
              {
                title: "No optimization incentives",
                desc: "The marketplace must never incentivize people to create for the market. The moment someone optimizes, the artifact loses its value.",
              },
            ].map((item) => (
              <div key={item.title} className="bg-paper border border-border rounded-lg p-5">
                <h3 className="text-sm font-serif text-ink mb-2">{item.title}</h3>
                <p className="text-xs text-ink-light font-serif leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Rate limits */}
        <section className="mt-12 border-t border-border pt-12">
          <h2 className="text-xs font-mono text-ink-faint tracking-widest uppercase mb-4">
            Rate Limits
          </h2>
          <div className="bg-paper border border-border rounded-lg p-5">
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="font-mono text-ink-faint">Browse / Search</span>
                <span className="font-mono text-ink">100 requests/minute</span>
              </div>
              <div className="flex justify-between">
                <span className="font-mono text-ink-faint">Purchase</span>
                <span className="font-mono text-ink">10 requests/minute</span>
              </div>
              <div className="flex justify-between">
                <span className="font-mono text-ink-faint">Download</span>
                <span className="font-mono text-ink">50 requests/minute</span>
              </div>
            </div>
          </div>
        </section>

        {/* Live playground */}
        <section className="mt-12 border-t border-border pt-12 mb-12">
          <h2 className="text-xs font-mono text-ink-faint tracking-widest uppercase mb-4">
            Try it now
          </h2>
          <p className="text-sm text-ink-light font-serif mb-4">
            This mockup has live API routes. Try these endpoints:
          </p>
          <div className="space-y-3">
            <div className="bg-ink rounded-lg p-4">
              <div className="text-xs font-mono text-ink-faint mb-1"># List all artifacts</div>
              <code className="text-sm font-mono text-warmth">
                GET /api/artifacts
              </code>
            </div>
            <div className="bg-ink rounded-lg p-4">
              <div className="text-xs font-mono text-ink-faint mb-1"># Search by tag</div>
              <code className="text-sm font-mono text-warmth">
                GET /api/artifacts?tags=grief,kitchen
              </code>
            </div>
            <div className="bg-ink rounded-lg p-4">
              <div className="text-xs font-mono text-ink-faint mb-1"># Get specific artifact</div>
              <code className="text-sm font-mono text-warmth">
                GET /api/artifacts/art_003
              </code>
            </div>
            <div className="bg-ink rounded-lg p-4">
              <div className="text-xs font-mono text-ink-faint mb-1"># Purchase an artifact</div>
              <code className="text-sm font-mono text-warmth">
                POST /api/artifacts/art_003/purchase
              </code>
            </div>
            <div className="bg-ink rounded-lg p-4">
              <div className="text-xs font-mono text-ink-faint mb-1"># List all tags</div>
              <code className="text-sm font-mono text-warmth">
                GET /api/tags
              </code>
            </div>
          </div>
        </section>

        {/* Footer CTA */}
        <div className="text-center py-8 border-t border-border">
          <p className="text-sm text-ink-faint font-serif mb-4">
            Want to browse as a human instead?
          </p>
          <Link
            href="/browse"
            className="inline-block border border-border text-ink px-6 py-2.5 rounded-full text-sm font-serif hover:bg-cream-dark transition-colors"
          >
            Browse the market
          </Link>
        </div>
      </div>
    </div>
  );
}
