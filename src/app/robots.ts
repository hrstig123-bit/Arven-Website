import type { MetadataRoute } from "next";

import { getSiteUrl } from "@/lib/site";

/**
 * Allow the public homepage; keep the still-capture tool out of crawlers.
 */
export default function robots(): MetadataRoute.Robots {
  const origin = getSiteUrl();

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/capture", "/capture/"],
    },
    sitemap: `${origin}/sitemap.xml`,
  };
}
