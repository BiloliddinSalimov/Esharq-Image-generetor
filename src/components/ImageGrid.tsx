"use client";

import { useEffect, useState } from "react";
import type { NotionPost } from "@/types/post";
import type { UnsplashImage } from "@/types/image";
import { cn } from "@/lib/cn";
import { proxyImage } from "@/lib/proxyImage";

function ImageTile({
  img,
  selected,
  onSelect,
}: {
  img: UnsplashImage;
  selected: boolean;
  onSelect: () => void;
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (failed) return null;

  return (
    <button
      onClick={onSelect}
      className={cn(
        "group relative aspect-square overflow-hidden rounded-lg border-2 bg-neutral-900 transition",
        selected
          ? "border-cyan-400 ring-2 ring-cyan-400/40"
          : "border-transparent hover:border-neutral-600"
      )}
    >
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-neutral-800" />
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={proxyImage(img.urlSmall)}
        alt={`by ${img.authorName}`}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={cn(
          "h-full w-full object-cover transition-opacity",
          loaded ? "opacity-100" : "opacity-0"
        )}
      />
      <span className="absolute bottom-1 right-1 rounded bg-black/60 px-1.5 py-0.5 text-[10px] text-white">
        {img.authorName}
      </span>
    </button>
  );
}

interface Props {
  post: NotionPost;
  selectedImage: UnsplashImage | null;
  onSelect: (img: UnsplashImage) => void;
  onPreview: () => void;
  onBack: () => void;
}

export function ImageGrid({ post, selectedImage, onSelect, onPreview, onBack }: Props) {
  const [query, setQuery] = useState(post.coverVisualPrompt || post.title);
  const [images, setImages] = useState<UnsplashImage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function runSearch(q: string) {
    if (!q.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/images?q=${encodeURIComponent(q)}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Search failed");
      setImages(data.images ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Search failed");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    runSearch(query);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="mx-auto max-w-5xl p-6">
      <header className="mb-6 flex items-start justify-between gap-4">
        <div>
          <button
            onClick={onBack}
            className="mb-2 text-sm text-neutral-400 hover:text-neutral-200"
          >
            ← Back to posts
          </button>
          <h1 className="text-xl font-bold tracking-tight">{post.title}</h1>
          <p className="mt-1 line-clamp-2 max-w-2xl text-sm text-neutral-400">
            {post.feedCaption}
          </p>
        </div>
        <button
          onClick={onPreview}
          disabled={!selectedImage}
          className="rounded-md bg-cyan-500 px-4 py-2 text-sm font-semibold text-black transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:bg-neutral-800 disabled:text-neutral-500"
        >
          Preview →
        </button>
      </header>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          runSearch(query);
        }}
        className="mb-6 flex gap-2"
      >
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search Unsplash…"
          className="flex-1 rounded-md border border-neutral-800 bg-neutral-900 px-3 py-2 text-sm outline-none focus:border-cyan-500"
        />
        <button
          type="submit"
          className="rounded-md border border-neutral-800 bg-neutral-900 px-4 py-2 text-sm hover:bg-neutral-800"
        >
          Search
        </button>
      </form>

      {loading && <p className="text-neutral-400">Searching…</p>}
      {error && (
        <div className="rounded-md border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-300">
          {error}
        </div>
      )}

      <div className="grid grid-cols-3 gap-3">
        {images.map((img) => (
          <ImageTile
            key={img.id}
            img={img}
            selected={selectedImage?.id === img.id}
            onSelect={() => onSelect(img)}
          />
        ))}
      </div>
    </div>
  );
}
