import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { photoJsonLd } from "@/lib/structuredData";
import { pageMeta } from "@/lib/meta";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Photo } from "@/components/Photo";
import { Text } from "@/components/Text";
import { ContactSheet } from "@/components/ContactSheet";
import { Statement } from "@/components/Statement";
import { getPhotoProjects } from "@/lib/content";
import { siteConfig } from "@/site.config";
import styles from "../photography.module.css";

const projects = () => getPhotoProjects().filter((p) => p.images.length > 0);

export const dynamicParams = false;
export function generateStaticParams() {
  return projects().map((p) => ({ project: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ project: string }> }): Promise<Metadata> {
  const { project } = await params;
  const p = projects().find((x) => x.slug === project);
  if (!p) return {};
  // The series shares its own cover (photo 01), not the site's default image.
  const cover = p.images[0];
  return pageMeta(`${p.title} · Photography`, `${p.title}: ${p.images.length} instant film photographs by Nathan Minetti.`, {
    image: cover?.src ? { url: cover.src, alt: cover.alt } : undefined,
  });
}

export default async function Gallery({ params }: { params: Promise<{ project: string }> }) {
  if (!siteConfig.photography.enabled) notFound();
  const { project } = await params;
  const all = projects();
  const i = all.findIndex((x) => x.slug === project);
  if (i === -1) notFound();
  const p = all[i];
  const next = all[(i + 1) % all.length];

  const cover = p.images[0];
  const paras = p.body ? p.body.split(/\n\s*\n/) : [];
  const para = (t: string, k: number) => (
    <p key={k}>
      <Text>{t}</Text>
    </p>
  );

  return (
    <article>
      <JsonLd data={photoJsonLd(p)} />
      <header className={`wrap ${styles.galleryHead}`}>
        <p className={styles.kicker}>
          <Link href="/photography" className={styles.kickerLink}>
            Photography
          </Link>
        </p>
        <h1 className={styles.galleryTitle}>{p.title}</h1>
        <p className={styles.count}>{p.images.length} photographs</p>

        {/* Desktop: the cover (photo 01) on the left, the statement on the right. Phones: stacked. */}
        <div className={styles.intro2}>
          <figure className={styles.cover}>
            <Photo
              src={cover.src!}
              alt={cover.alt}
              width={cover.width!}
              height={cover.height!}
              sizes="(min-width: 62rem) 50vw, 100vw"
              priority
              className={styles.coverImg}
              // Whole photo, bounded by the screen height for tall images
              style={{ width: `min(100%, calc(80svh * ${cover.width} / ${cover.height}))` }}
            />
          </figure>
          {paras.length > 0 && (
            <Statement first={para(paras[0], 0)} rest={paras.slice(1).map((t, k) => para(t, k + 1))} />
          )}
        </div>
      </header>

      {/* Every photo, 01 included, in series order. Tapping one opens the full-screen viewer. */}
      <ContactSheet
        images={p.images.map((im) => ({ src: im.src!, alt: im.alt, width: im.width!, height: im.height! }))}
      />

      {next && next.slug !== p.slug && (
        <nav aria-label="Next series" className={`wrap ${styles.next}`}>
          <Link href={`/photography/${next.slug}`} className={styles.nextLink}>
            <span className={styles.nextLabel}>Next series</span>
            <span className={styles.nextTitle}>{next.title}</span>
          </Link>
          <Link href="/photography" className={`link ${styles.allLink}`}>
            All series
          </Link>
        </nav>
      )}
    </article>
  );
}
