"use client";

import type { NotionPost, Pillar } from "@/types/post";
import { cn } from "@/lib/cn";

const pillarColors: Record<Pillar, string> = {
  Education: "bg-blue-500/20 text-blue-300 border-blue-500/40",
  Proof: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
  Authority: "bg-violet-500/20 text-violet-300 border-violet-500/40",
  Pain: "bg-red-500/20 text-red-300 border-red-500/40",
  Brand: "bg-cyan-500/20 text-cyan-300 border-cyan-500/40",
};

interface Props {
  posts: NotionPost[];
  loading: boolean;
  error: string | null;
  onSelect: (post: NotionPost) => void;
  onRefresh: () => void;
}

export function PostList({ posts, loading, error, onSelect, onRefresh }: Props) {
  return (
    <div className="mx-auto max-w-5xl p-6">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Esharq Carousel Generator</h1>
          <p className="text-sm text-neutral-400">Draft posts from Notion</p>
        </div>
        <button
          onClick={onRefresh}
          className="rounded-md border border-neutral-800 bg-neutral-900 px-3 py-1.5 text-sm hover:bg-neutral-800"
        >
          Refresh
        </button>
      </header>

      {loading && <p className="text-neutral-400">Loading posts…</p>}
      {error && (
        <div className="rounded-md border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-300">
          {error}
        </div>
      )}
      {!loading && !error && posts.length === 0 && (
        <p className="text-neutral-400">No draft posts found.</p>
      )}

      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <li key={post.id}>
            <button
              onClick={() => onSelect(post)}
              className="group flex w-full flex-col gap-3 rounded-lg border border-neutral-800 bg-neutral-900/60 p-4 text-left transition hover:border-cyan-500/40 hover:bg-neutral-900"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider text-neutral-500">
                  Day {post.day ?? "—"}
                </span>
                {post.pillar && (
                  <span
                    className={cn(
                      "rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider",
                      pillarColors[post.pillar]
                    )}
                  >
                    {post.pillar}
                  </span>
                )}
              </div>
              <h3 className="line-clamp-2 text-base font-semibold text-neutral-100 group-hover:text-cyan-300">
                {post.title || "Untitled"}
              </h3>
              <p className="text-xs text-neutral-500">{post.date ?? "No date"}</p>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
