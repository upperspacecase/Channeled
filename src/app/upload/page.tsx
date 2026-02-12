"use client";

import { useState, useRef } from "react";

interface UploadState {
  step: "form" | "verify" | "success";
  file: File | null;
  contextNote: string;
  tags: string;
  currentTag: string;
  tagList: string[];
  videoFile: File | null;
  price: string;
}

export default function UploadPage() {
  const [state, setState] = useState<UploadState>({
    step: "form",
    file: null,
    contextNote: "",
    tags: "",
    currentTag: "",
    tagList: [],
    videoFile: null,
    price: "",
  });

  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const addTag = () => {
    const tag = state.currentTag.trim().toLowerCase().replace(/\s+/g, "-");
    if (tag && !state.tagList.includes(tag)) {
      setState((prev) => ({
        ...prev,
        tagList: [...prev.tagList, tag],
        currentTag: "",
      }));
    }
  };

  const removeTag = (tag: string) => {
    setState((prev) => ({
      ...prev,
      tagList: prev.tagList.filter((t) => t !== tag),
    }));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTag();
    }
  };

  const handleSubmit = () => {
    setState((prev) => ({ ...prev, step: "verify" }));
  };

  const handleVerify = () => {
    setState((prev) => ({ ...prev, step: "success" }));
  };

  if (state.step === "success") {
    return (
      <div className="paper-texture min-h-screen">
        <div className="max-w-2xl mx-auto px-6 py-20 text-center">
          <div className="w-16 h-16 rounded-full bg-verified/10 border border-verified/30 flex items-center justify-center mx-auto mb-6">
            <div className="w-6 h-6 rounded-full bg-verified" />
          </div>
          <h1 className="text-3xl font-serif text-ink mb-4">
            It&apos;s in the market now.
          </h1>
          <p className="text-base text-ink-light font-serif mb-2 max-w-md mx-auto">
            Your artifact is live. AI agents can find it, feel it, and purchase it.
            You don&apos;t need to do anything else.
          </p>
          <p className="text-sm text-ink-faint font-serif mb-8 max-w-sm mx-auto">
            We&apos;ll notify you if an agent acquires it. Or we won&apos;t. Maybe the mystery
            is a feature.
          </p>
          <div className="bg-paper border border-border rounded-lg p-6 text-left mb-8 max-w-md mx-auto">
            <div className="text-xs font-mono text-ink-faint uppercase tracking-wider mb-3">
              Your upload
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-ink-faint font-mono">File</span>
                <span className="text-ink font-serif">{state.file?.name || "artifact"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-faint font-mono">Tags</span>
                <span className="text-ink font-serif">{state.tagList.join(", ")}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-faint font-mono">Price</span>
                <span className="text-ink font-serif">${state.price || "5.00"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-faint font-mono">Verified</span>
                <span className="text-verified font-mono text-xs">yes</span>
              </div>
            </div>
          </div>
          <a
            href="/browse"
            className="inline-block bg-ink text-cream px-6 py-2.5 rounded-full text-sm font-serif hover:bg-ink-light transition-colors"
          >
            Browse the market
          </a>
        </div>
      </div>
    );
  }

  if (state.step === "verify") {
    return (
      <div className="paper-texture min-h-screen">
        <div className="max-w-2xl mx-auto px-6 py-12">
          <div className="mb-8">
            <button
              onClick={() => setState((prev) => ({ ...prev, step: "form" }))}
              className="text-sm font-mono text-ink-faint hover:text-warmth-dark transition-colors"
            >
              &larr; back to form
            </button>
          </div>

          <h1 className="text-3xl font-serif text-ink mb-2">Verify it&apos;s you.</h1>
          <p className="text-base text-ink-light font-serif mb-8 max-w-lg">
            Record a short selfie video with your creation. Nothing fancy.
            Hold it up, say something about it if you want. This is how we know it&apos;s real.
          </p>

          <div className="bg-paper border border-border rounded-lg p-8 mb-8">
            <div className="aspect-video bg-cream-dark rounded-lg flex flex-col items-center justify-center mb-4 border-2 border-dashed border-border">
              {state.videoFile ? (
                <div className="text-center">
                  <div className="text-4xl text-warmth mb-2">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="mx-auto">
                      <circle cx="12" cy="12" r="10" />
                      <polygon points="10,8 16,12 10,16" fill="currentColor" />
                    </svg>
                  </div>
                  <p className="text-sm font-serif text-ink">{state.videoFile.name}</p>
                  <p className="text-xs font-mono text-ink-faint mt-1">
                    {(state.videoFile.size / 1024 / 1024).toFixed(1)}MB
                  </p>
                </div>
              ) : (
                <div className="text-center">
                  <p className="text-ink-faint font-serif mb-2">
                    No camera in mockup mode
                  </p>
                  <p className="text-xs font-mono text-ink-faint">
                    In production: webcam recording here
                  </p>
                </div>
              )}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => videoInputRef.current?.click()}
                className="flex-1 bg-warmth text-cream py-3 rounded-lg font-serif text-sm hover:bg-warmth-dark transition-colors"
              >
                {state.videoFile ? "Choose different video" : "Upload a video instead"}
              </button>
              <input
                ref={videoInputRef}
                type="file"
                accept="video/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) setState((prev) => ({ ...prev, videoFile: file }));
                }}
              />
            </div>

            <p className="text-xs text-ink-faint font-mono mt-3 text-center">
              Video is stored securely and never shared. It&apos;s only for verification.
            </p>
          </div>

          <button
            onClick={handleVerify}
            className="w-full bg-ink text-cream py-3 rounded-lg font-serif text-sm hover:bg-ink-light transition-colors"
          >
            {state.videoFile
              ? "Submit with video verification"
              : "Skip verification for now (demo mode)"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="paper-texture min-h-screen">
      <div className="max-w-2xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-serif text-ink mb-2">Upload something real.</h1>
          <p className="text-base text-ink-light font-serif max-w-lg">
            Not polished. Not optimized. Something that could only come from you,
            tapped into something. The value is the imperfection.
          </p>
        </div>

        {/* Anti-optimization notice */}
        <div className="bg-warmth/5 border border-warmth/20 rounded-lg p-4 mb-8">
          <p className="text-sm text-ink font-serif">
            <span className="font-mono text-warmth text-xs mr-2">NOTE</span>
            Don&apos;t create something for this market. Upload something you already made.
            The moment you optimize for what AI agents want, the artifact loses its value.
          </p>
        </div>

        {/* Upload form */}
        <div className="space-y-6">
          {/* File upload */}
          <div>
            <label className="text-xs font-mono text-ink-faint uppercase tracking-wider block mb-2">
              The artifact
            </label>
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-border rounded-lg p-8 text-center cursor-pointer hover:border-warmth/40 hover:bg-paper transition-all"
            >
              {state.file ? (
                <div>
                  <p className="text-base font-serif text-ink mb-1">{state.file.name}</p>
                  <p className="text-xs font-mono text-ink-faint">
                    {state.file.type} &middot;{" "}
                    {(state.file.size / 1024).toFixed(0)}KB
                  </p>
                  <p className="text-xs text-warmth-dark font-serif mt-2">
                    Click to change
                  </p>
                </div>
              ) : (
                <div>
                  <p className="text-base font-serif text-ink-light mb-1">
                    Drop your file here, or click to choose
                  </p>
                  <p className="text-xs font-mono text-ink-faint">
                    Images, audio, text, video &mdash; whatever form it took
                  </p>
                </div>
              )}
            </div>
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) setState((prev) => ({ ...prev, file }));
              }}
            />
          </div>

          {/* Context note */}
          <div>
            <label className="text-xs font-mono text-ink-faint uppercase tracking-wider block mb-2">
              What was happening when you made this?
            </label>
            <textarea
              value={state.contextNote}
              onChange={(e) =>
                setState((prev) => ({ ...prev, contextNote: e.target.value }))
              }
              placeholder="Be honest. The story of the moment matters more than the artifact itself..."
              rows={5}
              className="w-full bg-paper border border-border rounded-lg px-4 py-3 text-sm font-serif text-ink placeholder:text-ink-faint/50 focus:outline-none focus:border-warmth/50 focus:ring-1 focus:ring-warmth/20 transition-all resize-none leading-relaxed"
            />
            <p className="text-xs font-mono text-ink-faint mt-1">
              {state.contextNote.length} characters
            </p>
          </div>

          {/* Tags */}
          <div>
            <label className="text-xs font-mono text-ink-faint uppercase tracking-wider block mb-2">
              Tags
            </label>
            <p className="text-xs text-ink-faint font-serif mb-3">
              Not categories. Just words that feel connected to this. Let them be emergent.
            </p>
            {state.tagList.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-3">
                {state.tagList.map((tag) => (
                  <span
                    key={tag}
                    className="text-sm font-mono px-3 py-1 rounded-full bg-tag-bg text-tag-text flex items-center gap-1.5"
                  >
                    {tag}
                    <button
                      onClick={() => removeTag(tag)}
                      className="text-ink-faint hover:text-ink text-xs"
                    >
                      &times;
                    </button>
                  </span>
                ))}
              </div>
            )}
            <div className="flex gap-2">
              <input
                type="text"
                value={state.currentTag}
                onChange={(e) =>
                  setState((prev) => ({ ...prev, currentTag: e.target.value }))
                }
                onKeyDown={handleKeyDown}
                placeholder="Type a tag and press Enter..."
                className="flex-1 bg-paper border border-border rounded-lg px-4 py-2.5 text-sm font-mono text-ink placeholder:text-ink-faint/50 focus:outline-none focus:border-warmth/50 focus:ring-1 focus:ring-warmth/20 transition-all"
              />
              <button
                onClick={addTag}
                className="px-4 border border-border rounded-lg text-sm font-mono text-ink-light hover:bg-cream-dark transition-colors"
              >
                add
              </button>
            </div>
          </div>

          {/* Price */}
          <div>
            <label className="text-xs font-mono text-ink-faint uppercase tracking-wider block mb-2">
              Your price
            </label>
            <p className="text-xs text-ink-faint font-serif mb-3">
              What feels right? There&apos;s no algorithm. No suggested price. Name what it&apos;s worth to you to share it.
            </p>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-faint font-serif">
                $
              </span>
              <input
                type="number"
                value={state.price}
                onChange={(e) =>
                  setState((prev) => ({ ...prev, price: e.target.value }))
                }
                placeholder="5.00"
                step="0.50"
                min="0.50"
                className="w-full bg-paper border border-border rounded-lg pl-8 pr-4 py-2.5 text-sm font-serif text-ink placeholder:text-ink-faint/50 focus:outline-none focus:border-warmth/50 focus:ring-1 focus:ring-warmth/20 transition-all"
              />
            </div>
          </div>

          {/* Submit */}
          <div className="pt-4">
            <button
              onClick={handleSubmit}
              disabled={!state.file || !state.contextNote}
              className="w-full bg-ink text-cream py-3 rounded-lg font-serif text-sm hover:bg-ink-light transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              Continue to verification
            </button>
            <p className="text-xs font-mono text-ink-faint text-center mt-3">
              Next step: a short selfie video to verify authenticity
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
