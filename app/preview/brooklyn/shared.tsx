import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@/components/Photo";
import { Text } from "@/components/Text";
import { getPhotoProjects } from "@/lib/content";
import styles from "../../photography/photography.module.css";
import v from "./preview.module.css";

/*
 * Hidden layout comparison for the photography series pages (Brooklyn Holds Its Breath).
 * Not linked anywhere, not in the sitemap, always noindex. Delete /app/preview when a layout is chosen.
 */
export const previewMeta: Metadata = {
  title: "Layout preview",
  robots: { index: false, follow: false, nocache: true },
};

export function getSeries() {
  const all = getPhotoProjects().filter((p) => p.images.length > 0);
  const i = all.findIndex((p) => p.slug === "brooklyn-holds-its-breath");
  return { p: all[i], next: all[(i + 1) % all.length] };
}

export const num = (n: number, total: number) =>
  `${String(n).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;

/** Option switcher shown only on the preview pages. */
export function PreviewBar({ current }: { current: "a" | "b" }) {
  return (
    <div className={`wrap ${v.bar}`}>
      <span>Layout preview (hidden page)</span>
      <nav aria-label="Layout options" className={v.barNav}>
        <Link href="/preview/brooklyn/a" aria-current={current === "a" ? "page" : undefined}>
          A · Contact sheet
        </Link>
        <Link href="/preview/brooklyn/b" aria-current={current === "b" ? "page" : undefined}>
          B · Photobook
        </Link>
      </nav>
    </div>
  );
}

/** Same in both options: title, the first photo large as the cover, then the statement. */
export function CoverAndStatement({ p }: { p: ReturnType<typeof getSeries>["p"] }) {
  const cover = p.images[0];
  return (
    <header className={`wrap ${styles.galleryHead}`}>
      <p className={styles.kicker}>
        <Link href="/photography" className={styles.kickerLink}>
          Photography
        </Link>
      </p>
      <h1 className={styles.galleryTitle}>{p.title}</h1>
      <p className={styles.count}>{p.images.length} photographs</p>
      <figure className={v.cover}>
        <Photo
          src={cover.src!}
          alt={cover.alt}
          width={cover.width!}
          height={cover.height!}
          sizes="(min-width: 62rem) 70vw, 100vw"
          priority
          className={v.coverImg}
          style={{ width: `min(100%, 72rem, calc(80svh * ${cover.width} / ${cover.height}))` }}
        />
      </figure>
      {p.body && (
        <div className={styles.statement}>
          {p.body.split(/\n\s*\n/).map((para, k) => (
            <p key={k}>
              <Text>{para}</Text>
            </p>
          ))}
        </div>
      )}
    </header>
  );
}

export function NextSeries({ next }: { next: ReturnType<typeof getSeries>["next"] }) {
  return (
    <nav aria-label="Next series" className={`wrap ${styles.next}`}>
      <Link href={`/photography/${next.slug}`} className={styles.nextLink}>
        <span className={styles.nextLabel}>Next series</span>
        <span className={styles.nextTitle}>{next.title}</span>
      </Link>
      <Link href="/photography" className={`link ${styles.allLink}`}>
        All series
      </Link>
    </nav>
  );
}
