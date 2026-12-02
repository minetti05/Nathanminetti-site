/**
 * Site-wide settings. This is the one file to change when you switch a feature on or off.
 * Page copy does not live here: it lives in /content.
 */
export const siteConfig = {
  name: "Nathan Minetti",
  url: "https://nathanminetti.com",
  /** Where the site lives until launch. Share images, canonical URLs and the sitemap use it while launch.indexable is false. */
  previewUrl: "https://nathanminetti-site.vercel.app",
  email: "nathanminetti@gmail.com",
  linkedin: "https://www.linkedin.com/in/nathanminetti",

  /**
   * Search engines. false = every page carries noindex and robots.txt blocks crawlers.
   * Switch to true only on launch day, once nathanminetti.com points at Vercel.
   */
  launch: {
    indexable: false,
    /**
     * Before launch, these user agents may still read the site so it can be reviewed.
     * Claude-User is the fetcher Claude uses when you ask it to look at a page; it is not
     * Anthropic's training crawler (ClaudeBot) or search indexer (Claude-SearchBot), which
     * stay blocked. Pages keep their noindex tag either way. Empty the list to close it.
     */
    reviewAgents: ["Claude-User"],

    /**
     * After launch only. Search engines and AI search and retrieval agents, named and allowed
     * in robots.txt (everything else is allowed too, through the "*" rule).
     */
    searchAgents: [
      "Googlebot",
      "Bingbot",
      "OAI-SearchBot",
      "ChatGPT-User",
      "Claude-SearchBot",
      "Claude-User",
      "PerplexityBot",
      "Perplexity-User",
    ],
    /** Crawlers that collect pages to train AI models. */
    trainingAgents: ["GPTBot", "ClaudeBot", "Google-Extended", "CCBot"],
    /** "allow" or "block" the training crawlers after launch. Nathan chose allow (2026-12-02). */
    trainingBots: "allow" as "allow" | "block",
  },

  /**
   * Brands & Culture is built but hidden at launch.
   * false → removed from the nav, homepage, footer and sitemap; the page returns 404.
   * true  → appears everywhere automatically.
   */
  brandsAndCulture: {
    enabled: false,
  },

  /**
   * Photography: on. Switch off to hide it everywhere.
   * false → removed from the nav, homepage and footer; the pages return 404.
   * true  → appears everywhere. Only projects that have images listed are shown.
   */
  photography: {
    enabled: true,
  },
} as const;

export type NavItem = { label: string; href: string };

/** Main navigation, in order. Contact is rendered separately as a button. */
export function getNavItems(): NavItem[] {
  const items: NavItem[] = [
    { label: "Advisory", href: "/advisory" },
    { label: "Workshops", href: "/workshops" },
    { label: "Selected Work", href: "/work" },
    ...(siteConfig.photography.enabled ? [{ label: "Photography", href: "/photography" }] : []),
    { label: "About", href: "/about" },
  ];
  if (siteConfig.brandsAndCulture.enabled) {
    items.push({ label: "Brands & Culture", href: "/brands-and-culture" });
  }
  return items;
}

export const contactItem: NavItem = { label: "Contact", href: "/contact" };

/**
 * The site's public address for metadata (share images, canonical URLs, sitemap, structured data):
 * the Vercel address before launch, nathanminetti.com once launch.indexable is switched on.
 */
export const baseUrl = siteConfig.launch.indexable ? siteConfig.url : siteConfig.previewUrl;
