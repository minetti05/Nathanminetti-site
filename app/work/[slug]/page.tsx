import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { caseJsonLd } from "@/lib/structuredData";
import { pageMeta } from "@/lib/meta";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MediaPlayer } from "@/components/MediaPlayer";
import { DraftTag } from "@/components/PageBlocks";
import { Mdx } from "@/components/Mdx";
import { Text } from "@/components/Text";
import { cardImage, caseImage, galleryImages, getFeaturedWork, heroImage } from "@/lib/content";
import { Photo } from "@/components/Photo";
import { CaseGallery } from "@/components/CaseGallery";
import styles from "../work.module.css";

// One page per featured case study. "More work" entries are short entries on /work.
export const dynamicParams = false;
export function generateStaticParams() {
  return getFeaturedWork().map((c) => ({ slug: c.slug }));
}

const strip = (s?: string) => (s ?? "").replace(/\[[^\]]*\]/g, "").trim();

/** "Client: Project", or "Client: Title" when a case has no project name. */
const caseName = (c: { client: string; project?: string; title?: string }) =>
  `${c.client}: ${c.project || c.title}`;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getFeaturedWork().find((w) => w.slug === slug);
  if (!c) return {};
  // The share image matches the card image (a video still, album art or a chosen campaign image).
  const img = await cardImage(c);
  return pageMeta(caseName(c), strip(c.dek), {
    image: img ? { url: img.src, alt: img.alt || `Image for ${caseName(c)}` } : undefined,
    // Link previews lead with the case title, e.g. "Every shelter animal is a New Yorker".
    shareTitle: c.title,
  });
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const featured = getFeaturedWork();
  const i = featured.findIndex((w) => w.slug === slug);
  if (i === -1) notFound();
  const c = featured[i];
  const next = featured[(i + 1) % featured.length];
  const poster = await caseImage(c);
  const hero = heroImage(c);
  const player = c.media?.id ? (
    <MediaPlayer
      platform={c.media.platform}
      id={c.media.id}
      title={caseName(c)}
      poster={poster ? { src: poster.src, fit: poster.fit } : null}
      client={c.client}
    />
  ) : null;

  return (
    <article>
      <JsonLd data={await caseJsonLd(c)} />
      <header className={`wrap ${styles.caseHead}`}>
        <p className={styles.kicker}>
          <Link href="/work" className={styles.kickerLink}>
            Selected Work
          </Link>
        </p>
        <h1 className={styles.caseTitle}>
          <Text>{c.title}</Text>
        </h1>
        <p className={styles.caseDek}>
          <Text>{c.dek}</Text>
        </p>

        {/* Header line: Client · Year · Agency · Role */}
        <dl className={styles.credits}>
          <div>
            <dt>Client</dt>
            <dd>
              <Text>{c.client}</Text>
            </dd>
          </div>
          {c.project && (
            <div>
              <dt>Project</dt>
              <dd>
                <Text>{c.project}</Text>
              </dd>
            </div>
          )}
          <div>
            <dt>Year</dt>
            <dd>
              <Text>{c.year}</Text>
            </dd>
          </div>
          <div>
            <dt>Agency</dt>
            <dd>
              <Text>{c.agency}</Text>
            </dd>
          </div>
          <div className={styles.creditsRole}>
            <dt>My role</dt>
            <dd>
              <Text>{c.role}</Text>
            </dd>
          </div>
          {c.award && (
            <div>
              <dt>Award</dt>
              <dd className={styles.creditsAward}>
                <Text>{c.award}</Text>
              </dd>
            </div>
          )}
        </dl>
      </header>

      {!c.media?.id && c.media?.placeholder && (
        <div className={`wrap ${styles.caseMedia}`}>
          <div className={styles.mediaPending}>
            <Text>{c.media.placeholder}</Text>
          </div>
        </div>
      )}

      {/* A hero image replaces the video at the top; the video moves into the body. */}
      {hero ? (
        <div className={`wrap ${styles.caseMedia}`}>
          <Photo
            src={hero.src}
            alt={hero.alt}
            width={hero.width}
            height={hero.height}
            sizes="100vw"
            priority
            className={styles.heroImg}
          />
        </div>
      ) : (
        player && <div className={`wrap ${styles.caseMedia}`}>{player}</div>
      )}

      <div className={`wrap ${styles.caseBody}`}>
        <Mdx
          source={c.body}
          extra={{
            Gallery: () => <CaseGallery images={galleryImages(c)} credit={c.gallery?.credit} />,
            CampaignVideo: () =>
              hero && player ? (
                <section className={styles.bodyVideo} aria-label="Campaign video">
                  <p className={styles.bodyVideoLabel}>Campaign video</p>
                  {player}
                </section>
              ) : null,
          }}
        />

        {c.whyItMattered?.text && (
          <>
            <h2>Why it mattered</h2>
            <div className={styles.why}>
              <DraftTag show={!!c.whyItMattered.draft} />
              <p>
                <Text>{c.whyItMattered.text}</Text>
              </p>
            </div>
          </>
        )}

        {c.note && (
          <p className={styles.caseNote}>
            <Text>{c.note}</Text>
          </p>
        )}

        {c.press && c.press.length > 0 && (
          <>
            <h2>In the press</h2>
            {c.pressQuote && (
              <figure className={styles.pressQuote}>
                <blockquote>
                  <p>
                    “<Text>{c.pressQuote.text}</Text>”
                  </p>
                </blockquote>
                <figcaption>
                  <span aria-hidden="true">— </span>
                  <Text>{c.pressQuote.source}</Text>
                </figcaption>
              </figure>
            )}
            <ul className={styles.press}>
              {c.press.map((p) => (
                <li key={p.url}>
                  {/^https?:\/\//.test(p.url) ? (
                    <a href={p.url} className="link" target="_blank" rel="noopener noreferrer">
                      {p.outlet}
                    </a>
                  ) : (
                    <>
                      {p.outlet} <Text>{p.url}</Text>
                    </>
                  )}
                  {p.date && (
                    <>
                      {" "}
                      <span className={styles.pressDate}>{p.date}</span>
                    </>
                  )}
                </li>
              ))}
            </ul>
            {c.fanResponse && c.fanResponse.length > 0 && (
              <div className={styles.fan}>
                <h3 className={styles.fanLabel}>Fan response</h3>
                <ul className={styles.press}>
                  {c.fanResponse.map((f) => (
                    <li key={f.url}>
                      <a href={f.url} className="link" target="_blank" rel="noopener noreferrer">
                        <Text>{f.label}</Text>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </>
        )}
      </div>

      {next && next.slug !== c.slug && (
        <nav aria-label="Next case study" className={`wrap ${styles.next}`}>
          <Link href={`/work/${next.slug}`} className={styles.nextLink}>
            <span className={styles.nextLabel}>Next case study</span>
            <span className={styles.nextClient}>
              <Text>{next.client}</Text>
            </span>
            <span className={styles.nextTitle}>
              <Text>{next.title}</Text>
            </span>
          </Link>
          <Link href="/work" className={`link ${styles.allWork}`}>
            All work
          </Link>
        </nav>
      )}
    </article>
  );
}
