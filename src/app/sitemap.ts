import type { MetadataRoute } from "next";

import { catalogProducts } from "@/lib/catalog";
import { getSiteUrl } from "@/lib/site";

/**
 * Public routes only. Internal tooling (/capture) is intentionally omitted.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteUrl();
  const now = new Date();

  return [
    {
      url: origin,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${origin}/products`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...catalogProducts.map((product) => ({
      url: `${origin}/products/${product.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
