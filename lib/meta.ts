import { smartQuotes } from "./typography";
import { shareAlt } from "./shareAlt";
import type { Metadata } from "next";
import { siteConfig } from "@/site.config";

/** Title + description for a page, repeated into its Open Graph and Twitter cards. */
export function pageMeta(
  title: string,
  description: string,
  opts: { absolute?: boolean; image?: { url: string; alt: string }; shareTitle?: string } = {},
): Metadata {
  // Curly quotes and apostrophes in titles and descriptions too
  title = smartQuotes(title);
  description = smartQuotes(description);
  if (opts.shareTitle) opts = { ...opts, shareTitle: smartQuotes(opts.shareTitle) };
  const full = opts.shareTitle
    ? `${opts.shareTitle} · ${siteConfig.name}`
    : opts.absolute
      ? title
      : `${title} · ${siteConfig.name}`;
  return {
    title: opts.absolute ? { absolute: title } : title,
    description,
    // A page that sets its own openGraph replaces the site's, so the share image is restated here.
    openGraph: {
      title: full,
      description,
      url: "./",
      siteName: siteConfig.name,
      type: "website",
      locale: "en_US",
      // Case pages share their own image (a video still or album art), described by its alt text.
      images: opts.image
        ? [{ url: opts.image.url, alt: smartQuotes(opts.image.alt) }]
        : [{ url: "/opengraph-image", width: 1200, height: 630, alt: shareAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: full,
      description,
      images: opts.image ? [{ url: opts.image.url, alt: smartQuotes(opts.image.alt) }] : [{ url: "/twitter-image", alt: shareAlt }],
    },
  };
}
