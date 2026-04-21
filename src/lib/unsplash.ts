import { createApi } from "unsplash-js";
import type { UnsplashImage } from "@/types/image";

const unsplash = createApi({
  accessKey: process.env.UNSPLASH_ACCESS_KEY ?? "",
});

export async function searchImages(query: string): Promise<UnsplashImage[]> {
  if (!query.trim()) return [];

  const res = await unsplash.search.getPhotos({
    query,
    perPage: 9,
    orientation: "squarish",
  });

  if (res.errors) {
    throw new Error(res.errors.join(", "));
  }

  const results = res.response?.results ?? [];
  return results.map((p) => ({
    id: p.id,
    urlSmall: p.urls.small,
    urlRegular: p.urls.regular,
    authorName: p.user.name,
  }));
}
