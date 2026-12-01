import type { MetadataRoute } from "next";
import { baseUrl, siteConfig } from "@/site.config";

export default function robots(): MetadataRoute.Robots {
  if (!siteConfig.launch.indexable) {
    // Closed to crawlers until launch, except the review agents named in site.config.ts.
    const review = [...siteConfig.launch.reviewAgents];
    return {
      rules: [
        ...(review.length ? [{ userAgent: review, allow: "/", disallow: ["/api/"] }] : []),
        { userAgent: "*", disallow: "/" },
      ],
    };
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/"] },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
