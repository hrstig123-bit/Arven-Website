/**
 * Public site origin for absolute SEO URLs (sitemap, robots, metadataBase).
 *
 * Set `NEXT_PUBLIC_SITE_URL` when a real production domain is known
 * (e.g. https://www.example.com). Do not hardcode a brand domain here.
 *
 * Fallbacks: Vercel deployment URL, then local development.
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");
  if (explicit) return explicit;

  const vercel = process.env.VERCEL_URL?.trim().replace(/\/$/, "");
  if (vercel) {
    return vercel.startsWith("http") ? vercel : `https://${vercel}`;
  }

  return "http://localhost:3000";
}
