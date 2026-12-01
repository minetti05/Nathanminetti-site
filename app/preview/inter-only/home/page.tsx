import type { Metadata } from "next";
import Home from "@/app/page";
import "../inter-only.css";

// Hidden preview: the homepage set in Inter only. Not linked, not in the sitemap, noindex.
export const metadata: Metadata = { title: "Inter-only preview", robots: { index: false, follow: false } };

export default function InterOnlyHome() {
  return (
    <>
      <span className="inter-only-marker" aria-hidden="true" />
      <Home />
    </>
  );
}
