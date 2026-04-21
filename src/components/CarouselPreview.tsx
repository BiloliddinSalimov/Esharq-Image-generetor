"use client";

import { useMemo, useRef, useState } from "react";
import type { NotionPost } from "@/types/post";
import type { UnsplashImage } from "@/types/image";
import { SlideCard } from "./SlideCard";
import { cn } from "@/lib/cn";

interface Props {
  post: NotionPost;
  image: UnsplashImage;
  onChangeImage: () => void;
  onBack: () => void;
}

export function CarouselPreview({ post, image, onChangeImage, onBack }: Props) {
  const slides = useMemo(() => {
    const arr = [
      { key: "cover", label: "Slide 1", text: post.coverText },
      { key: "s2", label: "Slide 2", text: post.slides.slide2Text },
      { key: "s3", label: "Slide 3", text: post.slides.slide3Text },
      { key: "s4", label: "Slide 4", text: post.slides.slide4Text },
      { key: "s5", label: "Slide 5", text: post.slides.slide5Text },
      { key: "s6", label: "Slide 6", text: post.slides.slide6Text },
      { key: "cta", label: "CTA", text: post.ctaSlideText },
    ].filter((s) => s.text && s.text.trim().length > 0);
    return arr;
  }, [post]);

  const [activeIdx, setActiveIdx] = useState(0);
  const [exporting, setExporting] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const total = slides.length;
  const current = slides[activeIdx];

  async function exportPng() {
    if (!cardRef.current) return;
    setExporting(true);
    try {
      const html2canvas = (await import("html2canvas")).default;
      const canvas = await html2canvas(cardRef.current, {
        scale: 2,
        backgroundColor: "#000",
        useCORS: true,
        logging: false,
      });
      const dataUrl = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = `esharq-day${post.day ?? 0}-slide${activeIdx + 1}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
    } finally {
      setExporting(false);
    }
  }

  async function exportAllPng() {
    if (!cardRef.current) return;
    setExporting(true);
    const original = activeIdx;
    try {
      const html2canvas = (await import("html2canvas")).default;
      for (let i = 0; i < slides.length; i++) {
        setActiveIdx(i);
        // wait a tick for re-render
        await new Promise((r) => requestAnimationFrame(() => r(null)));
        await new Promise((r) => setTimeout(r, 120));
        if (!cardRef.current) continue;
        const canvas = await html2canvas(cardRef.current, {
          scale: 2,
          backgroundColor: "#000",
          useCORS: true,
          logging: false,
        });
        const dataUrl = canvas.toDataURL("image/png");
        const a = document.createElement("a");
        a.href = dataUrl;
        a.download = `esharq-day${post.day ?? 0}-slide${i + 1}.png`;
        document.body.appendChild(a);
        a.click();
        a.remove();
      }
    } finally {
      setActiveIdx(original);
      setExporting(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl p-6">
      <header className="mb-6">
        <button
          onClick={onBack}
          className="mb-2 text-sm text-neutral-400 hover:text-neutral-200"
        >
          ← Back to posts
        </button>
        <h1 className="text-xl font-bold tracking-tight">{post.title}</h1>
        <p className="text-xs text-neutral-500">
          Day {post.day ?? "—"} · {post.pillar ?? "No pillar"}
        </p>
      </header>

      <div className="mb-4 flex flex-wrap gap-2">
        {slides.map((s, i) => (
          <button
            key={s.key}
            onClick={() => setActiveIdx(i)}
            className={cn(
              "rounded-md border px-3 py-1.5 text-xs font-medium transition",
              i === activeIdx
                ? "border-cyan-400 bg-cyan-400/10 text-cyan-300"
                : "border-neutral-800 bg-neutral-900 text-neutral-400 hover:text-neutral-200"
            )}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[auto_1fr]">
        <div className="flex justify-center">
          {current && (
            <SlideCard
              ref={cardRef}
              image={image}
              text={current.text}
              index={activeIdx + 1}
              total={total}
            />
          )}
        </div>

        <div className="flex flex-col gap-3">
          <button
            onClick={exportPng}
            disabled={exporting}
            className="rounded-md bg-cyan-500 px-4 py-2 text-sm font-semibold text-black hover:bg-cyan-400 disabled:opacity-50"
          >
            {exporting ? "Exporting…" : "PNG Export (current slide)"}
          </button>
          <button
            onClick={exportAllPng}
            disabled={exporting}
            className="rounded-md border border-cyan-500/40 bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-300 hover:bg-cyan-500/20 disabled:opacity-50"
          >
            Export all slides
          </button>
          <button
            onClick={onChangeImage}
            className="rounded-md border border-neutral-800 bg-neutral-900 px-4 py-2 text-sm hover:bg-neutral-800"
          >
            Change Image
          </button>

          <div className="mt-4 rounded-md border border-neutral-800 bg-neutral-900/60 p-3 text-xs text-neutral-400">
            <p className="font-semibold text-neutral-200">Feed caption</p>
            <p className="mt-1 whitespace-pre-wrap">{post.feedCaption}</p>
            {post.hashtags && (
              <>
                <p className="mt-3 font-semibold text-neutral-200">Hashtags</p>
                <p className="mt-1 whitespace-pre-wrap">{post.hashtags}</p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
