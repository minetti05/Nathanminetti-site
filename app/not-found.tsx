import type { Metadata } from "next";
import Link from "next/link";
import { Text } from "@/components/Text";
import s from "./not-found.module.css";

// A 404 status already keeps this page out of search results.
export const metadata: Metadata = { title: "Page not found" };

/** Custom 404, set like the homepage's closing section. */
export default function NotFound() {
  return (
    <section className={`wrap ${s.notFound}`} aria-labelledby="not-found-heading">
      <h1 id="not-found-heading" className={s.heading}>
        <Text>This page didn’t make the final cut.</Text>
      </h1>
      <p className={s.line}>
        <Text>Try the work instead.</Text>
      </p>
      <Link href="/work" className={`btn btn-primary ${s.button}`}>
        See selected work
      </Link>
    </section>
  );
}
