import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import Link from "next/link";
import { ClosingCta, DraftTag, PageIntro, pageStyles as s } from "@/components/PageBlocks";
import { Text } from "@/components/Text";
import { getAllWork, getPage } from "@/lib/content";
import a from "./advisory.module.css";

type Challenge = {
  title: string;
  /** Small line under the title naming who the challenge is for. */
  audience?: string;
  draft?: boolean;
  situation: string;
  bring: string;
  produces: string;
  proof?: { work: string; label?: string; line?: string }[];
};

type Advisory = {
  title: string;
  description: string;
  eyebrow: string;
  headline: string;
  intro: string;
  pov: string;
  bringHeading: string;
  bring: string[];
  challengesHeading: string;
  labels: { situation: string; bring: string; produces: string; proof: string };
  challenges: Challenge[];
  challengeGroups?: { heading: string; count: number }[];
  firstMonth?: {
    heading: string;
    draft?: boolean;
    note: string;
    outputLabel: string;
    weeks: { label: string; stage: string; what: string; output: string }[];
  };
  engagementsHeading: string;
  engagements: { name: string; id?: string; what: string; goodFor: string; cta?: { label: string; href: string } }[];
  goodForLabel: string;
  whoHeading: string;
  who: string;
  cta: { label: string; href: string };
};

const page = getPage<Advisory>("advisory");

// Featured cases have their own page; others link to their entry on the Work index.
const work = getAllWork();
const proofHref = (slug: string) => (work.find((c) => c.slug === slug)?.featured ? `/work/${slug}` : `/work#${slug}`);

export const metadata: Metadata = pageMeta(page.title, page.description);

export default function AdvisoryPage() {
  const L = page.labels;
  // Optional group headers over consecutive challenges; without them, one ungrouped list.
  let start = 0;
  const groups = (page.challengeGroups ?? [{ heading: "", count: page.challenges.length }]).map((g) => {
    const out = { ...g, start };
    start += g.count;
    return out;
  });
  return (
    <>
      <PageIntro eyebrow={page.eyebrow} title={page.headline} lead={page.intro} />

      {/* Point of view + what I bring */}
      <section className={`wrap ${s.section} ${a.pov}`} aria-label="Point of view">
        <p className={a.povText}>
          <Text>{page.pov}</Text>
        </p>
        <div className={a.bring}>
          <h2 className={s.label}>{page.bringHeading}</h2>
          <ul className={a.bringList}>
            {page.bring.map((b) => (
              <li key={b}>
                <Text>{b}</Text>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Four client challenges */}
      <section className={`wrap ${s.section}`} aria-labelledby="challenges-heading">
        <header className={s.sectionHead}>
          <h2 id="challenges-heading" className={s.sectionTitle}>
            {page.challengesHeading}
          </h2>
        </header>
        {groups.map((g) => {
          const groupItems = page.challenges
            .map((c, i) => ({ c, i }))
            .slice(g.start, g.start + g.count);
          return (
            <div key={g.heading || "all"} className={a.group}>
              {g.heading && <h3 className={a.groupHeading}>{g.heading}</h3>}
              <ol className={a.challenges} start={g.start + 1}>
                {groupItems.map(({ c, i }) => (
            <li key={c.title} className={i < groups[0].count ? `${a.challenge} ${a.challengeLead}` : a.challenge}>
              <div className={a.challengeHead}>
                <span className={a.num} aria-hidden="true">
                  {i + 1}
                </span>
                {c.audience && (
                  <p className={a.challengeAudience}>
                    <Text>{c.audience}</Text>
                  </p>
                )}
                <h4 className={a.challengeTitle}>
                  <Text>{c.title}</Text>
                </h4>
                {c.draft && (
                  <p className={a.challengeDraft}>
                    <DraftTag />
                  </p>
                )}
              </div>
              <div className={a.challengeBody}>
                <dl className={a.facts}>
                  <div>
                    <dt className={s.label}>{L.situation}</dt>
                    <dd>
                      <Text>{c.situation}</Text>
                    </dd>
                  </div>
                  <div>
                    <dt className={s.label}>{L.bring}</dt>
                    <dd>
                      <Text>{c.bring}</Text>
                    </dd>
                  </div>
                  <div>
                    <dt className={s.label}>{L.produces}</dt>
                    <dd>
                      <Text>{c.produces}</Text>
                    </dd>
                  </div>
                </dl>
                {c.proof && c.proof.length > 0 && (
                  // Compact text links to the case studies, e.g. "Proof: Background Joys · SpongeBob"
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
            </div>
          );
        })}
      </section>

      {/* A typical first month (illustrative) */}
      {page.firstMonth && (
        <section className={`wrap ${s.section}`} aria-labelledby="month-heading">
          <header className={s.sectionHead}>
            <h2 id="month-heading" className={s.sectionTitle}>
              {page.firstMonth.heading}
            </h2>
          </header>
          <div className={a.monthNote}>
            <DraftTag show={!!page.firstMonth.draft} />
            <p>
              <Text>{page.firstMonth.note}</Text>
            </p>
          </div>
          <ol className={a.weeks}>
            {page.firstMonth.weeks.map((w) => (
              <li key={w.label} className={a.week}>
                <p className={s.label}>
                  {w.label} · {w.stage}
                </p>
                <p className={a.weekWhat}>
                  <Text>{w.what}</Text>
                </p>
                <p className={s.label}>{page.firstMonth!.outputLabel}</p>
                <p className={a.weekOutput}>
                  <Text>{w.output}</Text>
                </p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* Engagement types */}
      <section className={`wrap ${s.section}`} aria-labelledby="engage-heading">
        <header className={s.sectionHead}>
          <h2 id="engage-heading" className={s.sectionTitle}>
            {page.engagementsHeading}
          </h2>
        </header>
        <ul className={a.engagements}>
          {page.engagements.map((e) => (
            <li key={e.name} id={e.id} className={a.engagement}>
              <h3 className={a.engagementName}>
                <Text>{e.name}</Text>
              </h3>
              <p className={a.engagementWhat}>
                <Text>{e.what}</Text>
              </p>
              <p className={s.label}>{page.goodForLabel}</p>
              <p className={a.engagementFor}>
                <Text>{e.goodFor}</Text>
              </p>
              {e.cta && (
                <Link href={e.cta.href} className={`btn btn-secondary ${a.engagementCta}`}>
                  {e.cta.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* Who I work with */}
      <section className={`wrap ${s.section} ${a.who}`} aria-labelledby="who-heading">
        <h2 id="who-heading" className={s.label}>
          {page.whoHeading}
        </h2>
        <p className={a.whoText}>
          <Text>{page.who}</Text>
        </p>
      </section>

      <ClosingCta label={page.cta.label} href={page.cta.href} />
    </>
  );
}
