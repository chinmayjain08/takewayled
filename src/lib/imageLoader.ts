/** Keep in step with [images] remote_images in netlify.toml. */
const RESIZABLE_REMOTE = /^https:\/\/([a-z0-9-]+\.supabase\.co\/storage\/v1\/object\/public\/|images\.unsplash\.com\/|catalog\.wlimg\.com\/)/i;

/** Uses Netlify's image service in production; elsewhere the original file is served. */
export default function imageLoader({ src, width, quality }: { src: string; width: number; quality?: number }): string {
  const isLocal = src.startsWith('/') && !src.startsWith('//');
  if (process.env.NEXT_PUBLIC_IMAGE_CDN !== '1' || !(isLocal || RESIZABLE_REMOTE.test(src))) return src;
  return `/.netlify/images?url=${encodeURIComponent(src)}&w=${width}&q=${quality || 75}`;
}
