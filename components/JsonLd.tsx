import { siteConfig } from "@/site.config";

/**
 * Structured data for search engines and AI agents.
 * Renders nothing until launch.indexable is true, so the preview site is unchanged.
 */
export function JsonLd({ data }: { data: object }) {
  if (!siteConfig.launch.indexable) return null;
  return (
    <script
      type="application/ld+json"
      // "<" escaped so the content can't close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
