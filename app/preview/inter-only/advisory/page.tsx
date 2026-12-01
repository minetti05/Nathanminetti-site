import type { Metadata } from "next";
import Advisory from "@/app/advisory/page";
import "../inter-only.css";

// Hidden preview: Advisory set in Inter only. Not linked, not in the sitemap, noindex.
export const metadata: Metadata = { title: "Inter-only preview", robots: { index: false, follow: false } };

export default function InterOnlyAdvisory() {
  return (
    <>
      <span className="inter-only-marker" aria-hidden="true" />
      <Advisory />
    </>
  );
}
