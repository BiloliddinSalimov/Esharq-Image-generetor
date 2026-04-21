export function proxyImage(url: string): string {
  return `/api/image-proxy?url=${encodeURIComponent(url)}`;
}
