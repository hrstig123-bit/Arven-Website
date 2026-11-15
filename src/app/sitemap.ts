import type { MetadataRoute } from "next";

import { getSiteUrl } from "@/lib/site";

/**
 * Public routes only. Internal tooling (/capture) is intentionally omitted.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteUrl();

  return [
    {
      url: origin,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
