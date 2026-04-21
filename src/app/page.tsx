"use client";

import { useCallback, useEffect, useState } from "react";
import type { NotionPost } from "@/types/post";
import type { UnsplashImage } from "@/types/image";
import { PostList } from "@/components/PostList";
import { ImageGrid } from "@/components/ImageGrid";
import { CarouselPreview } from "@/components/CarouselPreview";

type Screen = "list" | "images" | "preview";

export default function Home() {
  const [screen, setScreen] = useState<Screen>("list");
  const [posts, setPosts] = useState<NotionPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedPost, setSelectedPost] = useState<NotionPost | null>(null);
  const [selectedImage, setSelectedImage] = useState<UnsplashImage | null>(null);

  const loadPosts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/posts", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to load posts");
      setPosts(data.posts ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load posts");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  if (screen === "images" && selectedPost) {
    return (
      <ImageGrid
        post={selectedPost}
        selectedImage={selectedImage}
        onSelect={setSelectedImage}
        onPreview={() => selectedImage && setScreen("preview")}
        onBack={() => {
          setScreen("list");
          setSelectedImage(null);
        }}
      />
    );
  }

  if (screen === "preview" && selectedPost && selectedImage) {
    return (
      <CarouselPreview
        post={selectedPost}
        image={selectedImage}
        onChangeImage={() => setScreen("images")}
        onBack={() => {
          setScreen("list");
          setSelectedImage(null);
        }}
      />
    );
  }

  return (
    <PostList
      posts={posts}
      loading={loading}
      error={error}
      onSelect={(p) => {
        setSelectedPost(p);
        setSelectedImage(null);
        setScreen("images");
      }}
      onRefresh={loadPosts}
    />
  );
}
