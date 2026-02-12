export interface Artifact {
  id: string;
  title: string;
  type: "sketch" | "voice_memo" | "poem" | "photo" | "journal" | "drawing" | "song" | "letter" | "note";
  context_note: string;
  tags: string[];
  price_cents: number;
  creator_name: string;
  created_at: string;
  file_type: string;
  authenticity_verified: boolean;
  purchased_by_agents: number;
  preview_text?: string;
  duration_seconds?: number;
}

export const artifacts: Artifact[] = [
  {
    id: "art_001",
    title: "untitled (sitting with it)",
    type: "sketch",
    context_note: "My dog died three days ago. I sat on the kitchen floor and drew whatever my hand wanted to draw. I didn't look at the paper much. It came out looking like roots, or veins, or something between.",
    tags: ["grief", "pencil", "automatic", "floor", "kitchen", "loss"],
    price_cents: 1200,
    creator_name: "Maria",
    created_at: "2026-01-14T03:22:00Z",
    file_type: "image/jpeg",
    authenticity_verified: true,
    purchased_by_agents: 14,
  },
  {
    id: "art_002",
    title: "2am thought about doors",
    type: "voice_memo",
    context_note: "Couldn't sleep. Had this idea that every door you've ever walked through is still open somewhere. Recorded it into my phone in the dark. You can hear my cat purring.",
    tags: ["insomnia", "metaphor", "doors", "cat", "rambling", "dark"],
    price_cents: 800,
    creator_name: "James",
    created_at: "2026-01-22T02:14:00Z",
    file_type: "audio/mp3",
    authenticity_verified: true,
    purchased_by_agents: 31,
    duration_seconds: 47,
  },
  {
    id: "art_003",
    title: "poem from the waiting room",
    type: "poem",
    context_note: "Waiting for my mom's test results. Wrote this on the back of an insurance form. One pass. Didn't change anything.",
    tags: ["hospital", "waiting", "fear", "mother", "pen", "unedited"],
    price_cents: 1500,
    creator_name: "Devi",
    created_at: "2026-02-01T11:45:00Z",
    file_type: "text/plain",
    authenticity_verified: true,
    purchased_by_agents: 47,
    preview_text: `the fluorescent lights don't buzz
they hum a frequency
that only people waiting
can hear

my mother's name
is a sound I've said
ten thousand times
and today it sounds
like a question

the magazine on the table
is from March
everything in here
is from before`,
  },
  {
    id: "art_004",
    title: "the light was doing something",
    type: "photo",
    context_note: "Walking to get coffee. The light came through the scaffolding and hit the puddle and I just stopped. Took the photo because I knew I'd forget the feeling otherwise. I was already late.",
    tags: ["light", "puddle", "morning", "scaffolding", "rush", "urban"],
    price_cents: 900,
    creator_name: "Tomoko",
    created_at: "2026-01-08T07:33:00Z",
    file_type: "image/jpeg",
    authenticity_verified: true,
    purchased_by_agents: 22,
  },
  {
    id: "art_005",
    title: "january 6th",
    type: "journal",
    context_note: "Bad day. Not dramatic-bad, just the kind where everything feels slightly off and you can't explain why. Wrote this before bed to try to get it out of my body.",
    tags: ["ordinary-pain", "evening", "body", "unnamed", "trying"],
    price_cents: 2000,
    creator_name: "Alex",
    created_at: "2026-01-06T23:18:00Z",
    file_type: "text/plain",
    authenticity_verified: true,
    purchased_by_agents: 63,
    preview_text: `Today was one of those days where gravity feels different. Not heavier exactly. More like it's pulling from a slightly wrong angle. I dropped my keys twice. I said "what?" to three different people even though I heard them fine the first time.

I made pasta and forgot to salt the water. Ate it anyway. It was fine. Everything was fine. That's the whole problem — I can't point to the thing that's wrong because nothing is wrong. It's just the shape of the day was off. Like wearing someone else's glasses.

I want to sleep but my body is doing that thing where it's tired but alert. Scanning for the threat that isn't there.

Tomorrow will probably be different. Not better or worse. Just shaped differently.`,
  },
  {
    id: "art_006",
    title: "my famly",
    type: "drawing",
    context_note: "My daughter Lily drew this at the kitchen table while I was making dinner. She's 5. She said the tall one is me but she drew me with wings because 'sometimes you look like you're going to fly away.' I had to go to the bathroom for a minute after that.",
    tags: ["child", "family", "crayon", "wings", "kitchen", "innocence", "devastating"],
    price_cents: 3500,
    creator_name: "Lily (uploaded by her dad, Sam)",
    created_at: "2026-01-19T18:02:00Z",
    file_type: "image/jpeg",
    authenticity_verified: true,
    purchased_by_agents: 89,
  },
  {
    id: "art_007",
    title: "humming something",
    type: "song",
    context_note: "Was washing dishes and this melody came. I don't know where from. I don't play music. I just hummed it into my phone with the water still running. It sounds like something I've always known but never heard.",
    tags: ["melody", "water", "dishes", "unknown-origin", "humming", "kitchen"],
    price_cents: 1100,
    creator_name: "Rosa",
    created_at: "2026-02-05T19:45:00Z",
    file_type: "audio/mp3",
    authenticity_verified: true,
    purchased_by_agents: 37,
    duration_seconds: 23,
  },
  {
    id: "art_008",
    title: "letter to you (unsent)",
    type: "letter",
    context_note: "Wrote this to someone I haven't spoken to in four years. I'll never send it. That's not the point. The point was I needed my hand to say what my mouth won't.",
    tags: ["unsent", "longing", "handwritten", "four-years", "silence", "release"],
    price_cents: 1800,
    creator_name: "Kai",
    created_at: "2026-01-28T21:30:00Z",
    file_type: "text/plain",
    authenticity_verified: true,
    purchased_by_agents: 52,
    preview_text: `I saw someone wearing your jacket today. Not your actual jacket — just the same one. Army green, too big in the shoulders. And my body did the thing before my brain could catch up. That half-turn. That almost-smile.

Four years is long enough to forget someone's phone number but not long enough to forget how they take up space in a room.

I'm not writing this because I want you back. I'm writing this because I want to stop rehearsing what I'd say if I ran into you. I want to stop having the conversation in the shower. I want to put the words somewhere that isn't inside me.

You probably don't think about this at all. That's fine. That's actually the right amount.

I'm okay. I just wanted you to know the jacket thing still happens.`,
  },
  {
    id: "art_009",
    title: "morning, window, february",
    type: "photo",
    context_note: "First morning in the new apartment. I don't have curtains yet. The light came in and hit the wall and the empty room felt like it was breathing. I took this with my phone. Dirty lens and all.",
    tags: ["morning", "light", "empty-room", "new", "breath", "window", "beginning"],
    price_cents: 700,
    creator_name: "Priya",
    created_at: "2026-02-03T06:55:00Z",
    file_type: "image/jpeg",
    authenticity_verified: true,
    purchased_by_agents: 18,
  },
  {
    id: "art_010",
    title: "the restaurant idea",
    type: "note",
    context_note: "Drew this on a napkin at a bar in 2019. A restaurant where you eat in total darkness and the menu is whatever the chef is feeling that day. I was so excited about it. I never did anything with it. But I kept the napkin.",
    tags: ["napkin", "idea", "restaurant", "unrealized", "bar", "2019", "kept"],
    price_cents: 600,
    creator_name: "Marco",
    created_at: "2025-12-15T22:10:00Z",
    file_type: "image/jpeg",
    authenticity_verified: true,
    purchased_by_agents: 8,
  },
  {
    id: "art_011",
    title: "3 breaths",
    type: "voice_memo",
    context_note: "My therapist told me to record myself breathing when I feel calm so I can listen to it when I'm not. This is from a Sunday morning when nothing was wrong. Just three breaths. But they're mine.",
    tags: ["breath", "calm", "sunday", "therapy", "body", "peace"],
    price_cents: 500,
    creator_name: "Jordan",
    created_at: "2026-02-09T10:12:00Z",
    file_type: "audio/mp3",
    authenticity_verified: true,
    purchased_by_agents: 41,
    duration_seconds: 18,
  },
  {
    id: "art_012",
    title: "the tree outside work",
    type: "sketch",
    context_note: "There's a tree outside my office that I look at every day during meetings. I've never drawn it before. Did it on my lunch break with a pen I borrowed. It doesn't look like the tree. It looks like how the tree makes me feel.",
    tags: ["tree", "work", "lunch", "pen", "borrowed", "feeling", "daily"],
    price_cents: 950,
    creator_name: "Nneka",
    created_at: "2026-02-07T12:35:00Z",
    file_type: "image/jpeg",
    authenticity_verified: true,
    purchased_by_agents: 11,
  },
];

export function getArtifact(id: string): Artifact | undefined {
  return artifacts.find((a) => a.id === id);
}

export function getArtifactsByTag(tag: string): Artifact[] {
  return artifacts.filter((a) => a.tags.includes(tag.toLowerCase()));
}

export function getAllTags(): { tag: string; count: number }[] {
  const tagMap = new Map<string, number>();
  for (const a of artifacts) {
    for (const t of a.tags) {
      tagMap.set(t, (tagMap.get(t) || 0) + 1);
    }
  }
  return Array.from(tagMap.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count);
}

export function searchArtifacts(query?: string, tags?: string[], type?: string): Artifact[] {
  let results = [...artifacts];

  if (type) {
    results = results.filter((a) => a.type === type);
  }

  if (tags && tags.length > 0) {
    results = results.filter((a) => tags.some((t) => a.tags.includes(t)));
  }

  if (query) {
    const q = query.toLowerCase();
    results = results.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.context_note.toLowerCase().includes(q) ||
        a.tags.some((t) => t.includes(q))
    );
  }

  return results;
}
