import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { practiceJsonLd } from "@/lib/structuredData";
import { pageMeta } from "@/lib/meta";
import Link from "next/link";
import { PageIntro, pageStyles as s } from "@/components/PageBlocks";
import { Text } from "@/components/Text";
import { getAllWork, getPage } from "@/lib/content";
import a from "./advisory.module.css";

type Challenge = {
  /** The client's question, used as the card title (shown in curly quotation marks). */
  question: string;
  /** One or two sentences at Body size. */
  description: string;
  proof?: { work: string; label?: string }[];
};

type Advisory = {
  title: string;
  description: string;
  eyebrow: string;
  headline: string;
  sub?: string;
  intro: string;
  challengesHeading: string;
  labels: { proof: string };
  challenges: Challenge[];
  startHeading: string;
  start: string[];
  cta: { label: string; href: string };
};

const page = getPage<Advisory>("advisory");

// Featured cases have their own page; others link to their entry on the Work index.
const work = getAllWork();
const proofHref = (slug: string) => (work.find((c) => c.slug === slug)?.featured ? `/work/${slug}` : `/work#${slug}`);

export const metadata: Metadata = pageMeta(page.title, page.description);

/** Order: intro, Where I can help (four numbered cards), How it starts, then the button. */
export default function AdvisoryPage() {
  const L = page.labels;
  return (
    <>
      <JsonLd data={practiceJsonLd("/advisory")} />
      <PageIntro eyebrow={page.eyebrow} title={page.headline} sub={page.sub} lead={page.intro} />

      {/* Where I can help: four numbered cards, each titled by the client's question */}
      <section className={`wrap ${s.section}`} aria-labelledby="challenges-heading">
        <header className={s.sectionHead}>
          <h2 id="challenges-heading" className={s.sectionTitle}>
            {page.challengesHeading}
          </h2>
        </header>
        <ol className={a.challenges}>
          {page.challenges.map((c, i) => (
            <li key={c.question} className={a.challenge}>
              <div className={a.challengeHead}>
                <span className={a.num} aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className={a.challengeTitle}>
                  “<Text>{c.question}</Text>”
                </h3>
              </div>
              <div className={a.challengeBody}>
                <p className={a.description}>
                  <Text>{c.description}</Text>
                </p>
                {c.proof && c.proof.length > 0 && (
                  // Compact text links to the case studies, e.g. "See: SpongeBob · Background Joys"
                  <p className={a.proof}>
                    <span className={a.proofLabel}>{L.proof}:</span>{" "}
                    {c.proof.map((p, k) => (
                      <span key={p.work}>
                        {k > 0 && <span aria-hidden="true"> · </span>}
                        <Link href={proofHref(p.work)} className="link">
                          {p.label ?? p.work}
                        </Link>
                      </span>
                    ))}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* How it starts: two paragraphs at Body size, then the button */}
      <section className={`wrap ${s.section}`} aria-labelledby="start-heading">
        <header className={s.sectionHead}>
          <h2 id="start-heading" className={s.sectionTitle}>
            {page.startHeading}
          </h2>
        </header>
        <div className={a.start}>
          {page.start.map((t, k) => (
            <p key={k}>
              <Text>{t}</Text>
            </p>
          ))}
          <Link href={page.cta.href} className={`btn btn-primary ${a.startCta}`}>
            {page.cta.label}
          </Link>
        </div>
      </section>
    </>
  );
}
