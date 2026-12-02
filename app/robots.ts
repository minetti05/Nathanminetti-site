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
  const { searchAgents, trainingAgents, trainingBots } = siteConfig.launch;
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      // Search engines and AI search and retrieval agents
      { userAgent: [...searchAgents], allow: "/", disallow: ["/api/"] },
      // AI training crawlers
      trainingBots === "allow"
        ? { userAgent: [...trainingAgents], allow: "/", disallow: ["/api/"] }
        : { userAgent: [...trainingAgents], disallow: "/" },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
