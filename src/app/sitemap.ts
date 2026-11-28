
import type { MetadataRoute } from "next";
import { siteUrl, seoPages } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    {
      url: siteUrl.toString(),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...Object.values(seoPages).map((page) => ({
      url: new URL("/" + page.slug, siteUrl).toString(),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...["about", "contact", "privacy-policy", "terms"].map((slug) => ({
      url: new URL("/" + slug, siteUrl).toString(),
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}
