/**
 * Resolves a local `/Videos/<filename>` path to an optional external CDN / object
 * storage base URL (such as Vercel Blob, Cloudflare R2, AWS S3, or Cloudinary)
 * configured via `NEXT_PUBLIC_VIDEO_BASE_URL`.
 *
 * When `NEXT_PUBLIC_VIDEO_BASE_URL` is unset, returns the original local path.
 */
export function resolveVideoUrl(src: string): string {
  if (!src) return src;
  if (/^https?:\/\//i.test(src)) return src;

  const base = process.env.NEXT_PUBLIC_VIDEO_BASE_URL?.trim().replace(/\/+$/, "");
  if (!base) return src;

  if (src.startsWith("/Videos/")) {
    const fileName = src.slice("/Videos/".length);
    return `${base}/${fileName}`;
  }

  return `${base}${src.startsWith("/") ? "" : "/"}${src}`;
}
