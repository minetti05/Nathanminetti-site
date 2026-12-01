import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import Link from "next/link";
import { CaseMedia } from "@/components/CaseMedia";
import { Text } from "@/components/Text";
import { cardImage, getAllWork, getFeaturedWork, getPage, type CaseStudy } from "@/lib/content";
import styles from "./work.module.css";

export const metadata: Metadata = pageMeta(
  "Selected Work",
  "Case studies in strategic partnerships, creative innovation and cultural collaboration for Walmart, Mastercard, Amtrak, Coca-Cola and more.",
);

const watchUrl = (c: CaseStudy, id?: string) => {
  const m = c.media;
  if (!m) return null;
  const vid = id ?? m.id;
  if (m.platform === "youtube") return `https://www.youtube.com/watch?v=${vid}`;
  if (m.platform === "vimeo") return `https://vimeo.com/${vid}`;
  return `https://open.spotify.com/album/${vid}`;
};

async function Entry({ c, priority }: { c: CaseStudy; priority: boolean }) {
  const img = await cardImage(c);
  return (
    <li className={`${styles.entry} ${styles.entryLink}`}>
      <p className={styles.entryYear}>{c.year}</p>
      <div className={styles.entryMedia}>
        {/* Decorative here: the linked title names the case. */}
        <CaseMedia src={img?.src ?? null} alt="" fit="cover" client={c.client} priority={priority} />
      </div>
      <div className={styles.entryText}>
        <p className={styles.entryClient}>
          <Text>{c.client}</Text>
          {c.project && (
            <>
              <span aria-hidden="true"> · </span>
              <Text>{c.project}</Text>
            </>
          )}
        </p>
        <h2 className={styles.entryTitle}>
          <Link href={`/work/${c.slug}`} className="stretched">
            <Text>{c.title}</Text>
          </Link>
        </h2>
        {(c.cardDek ?? c.dek) && (
          <p className={styles.entryDek}>
            <Text>{c.cardDek ?? c.dek}</Text>
          </p>
        )}
        <p className={styles.entryMeta}>
          <Text>{c.agency}</Text>
        </p>
        <p className={styles.entryRole}>
          <Text>{c.role}</Text>
        </p>
      </div>
    </li>
  );
}

const page = getPage<{ recognition: { heading: string; items: { award: string; project: string; href: string }[] } }>(
  "work",
);

export default function WorkIndex() {
  // Newest first (brief section 6).
  const all = getAllWork();
  // Featured cases in the same order as the homepage (featuredOrder); "More work" stays newest first.
  const featured = getFeaturedWork();
  const more = all.filter((c) => !c.featured);

  return (
    <>
      <header className={`wrap ${styles.pageHead}`}>
        <h1 className={styles.pageTitle}>Selected Work</h1>
      </header>


      <section className="wrap" aria-label="Featured case studies">
        <ul className={styles.ledger}>
          {featured.map((c, i) => (
            <Entry key={c.slug} c={c} priority={i < 2} />
          ))}
        </ul>
      </section>

      {/* Recognition, between the featured case studies and More work */}
      <section className={styles.recognition} aria-labelledby="recognition-heading">
        <div className={`wrap ${styles.recognitionInner}`}>
          <h2 id="recognition-heading" className={styles.recognitionLabel}>
            {page.recognition.heading}
          </h2>
          <ul className={styles.awards}>
            {page.recognition.items.map((a) => (
              <li key={a.award + a.project} className={styles.award}>
                <span className={styles.awardName}>
                  <Text>{a.award}</Text>
                </span>
                <Link href={a.href} className={`stretched ${styles.awardProject}`}>
                  <Text>{a.project}</Text>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {more.length > 0 && (
        <section className="wrap" aria-labelledby="more-heading">
          <header className={styles.moreHead}>
            <h2 id="more-heading" className={styles.moreTitle}>
              More work
            </h2>
          </header>
          <ul className={styles.more}>
            {more.map((c) => {
              const url = watchUrl(c);
              return (
                <li key={c.slug} id={c.slug} className={styles.moreItem}>
                  <p className={styles.moreYear}>{c.year}</p>
                  <h3 className={styles.moreName}>
                    <span className={styles.moreClient}>
                      <Text>{c.client}</Text>
                    </span>
                    <Text>{c.project}</Text>
                  </h3>
                  <div className={styles.moreBody}>
                    <p>
                      <Text>{c.summary}</Text>
                    </p>
                    <p className={styles.moreMeta}>
                      <Text>{c.role}</Text>
                      <span aria-hidden="true"> · </span>
                      <Text>{c.agency}</Text>
                    </p>
                    {url && (
                      <p className={styles.moreLinks}>
                        <a href={url} className="link" target="_blank" rel="noopener noreferrer">
                          {c.media?.label ?? "Watch"}
                          <span className="visually-hidden">: {c.project}</span>
                        </a>
                        {c.extraMedia?.map((m) => (
                          <a
                            key={m.id}
                            href={watchUrl(c, m.id) ?? "#"}
                            className="link"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {m.label ?? "Watch more"}
                          </a>
                        ))}
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </>
  );
}
