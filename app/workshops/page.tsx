import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { practiceJsonLd } from "@/lib/structuredData";
import { pageMeta } from "@/lib/meta";
import { DraftTag, PageIntro, pageStyles as s } from "@/components/PageBlocks";
import { Text } from "@/components/Text";
import Link from "next/link";
import { getAllWork, getPage } from "@/lib/content";
import w from "./workshops.module.css";

type CaseLink = { work: string; label?: string };

type Workshop = {
  title: string;
  lines: string[];
  /** Flagship only */
  problem?: string;
  audience?: string;
  leaveWith?: string[];
  /** Short cards */
  summary?: string;
  for?: string;
  see?: CaseLink[];
};

type Workshops = {
  title: string;
  description: string;
  eyebrow: string;
  headline: string;
  intro: string;
  howHeading: string;
  howLead?: string;
  how: { label: string; value: string; detail?: string }[];
  labels: { problem: string; audience: string; leaveWith: string; for: string; see: string };
  workshops: Workshop[];
  agenda?: {
    heading: string;
    draft?: boolean;
    note: string;
    beforeLabel: string;
    before: string;
    afterLabel: string;
    after: string;
    afterwards?: string;
    items: { time: string; title: string; detail?: string }[];
  };
  cta: { label: string; href: string };
};

const page = getPage<Workshops>("workshops");
const L = page.labels;

// Featured cases have their own page; others link to their entry on the Work index.
const work = getAllWork();
const proofHref = (slug: string) => (work.find((c) => c.slug === slug)?.featured ? `/work/${slug}` : `/work#${slug}`);

export const metadata: Metadata = pageMeta(page.title, page.description);

/** Compact text links to case studies, e.g. "See: Background Joys · SpongeBob" */
function SeeLinks({ links }: { links?: CaseLink[] }) {
  if (!links || links.length === 0) return null;
  return (
    <p className={w.proof}>
      <span className={w.proofLabel}>{L.see}:</span>{" "}
      {links.map((p, k) => (
        <span key={p.work}>
          {k > 0 && <span aria-hidden="true"> · </span>}
          <Link href={proofHref(p.work)} className="link">
            {p.label ?? p.work}
          </Link>
        </span>
      ))}
    </p>
  );
}

/** The flagship in full: the problem, who it's for, and what you leave with. */
function FlagshipBody({ ws }: { ws: Workshop }) {
  return (
    <div className={w.body}>
      <dl className={w.details}>
        {ws.problem && (
          <div>
            <dt className={s.label}>{L.problem}</dt>
            <dd>
              <Text>{ws.problem}</Text>
            </dd>
          </div>
        )}
        {ws.audience && (
          <div>
            <dt className={s.label}>{L.audience}</dt>
            <dd>
              <Text>{ws.audience}</Text>
            </dd>
          </div>
        )}
      </dl>
      {ws.leaveWith && ws.leaveWith.length > 0 && (
        <div className={w.deliverables}>
          <h4 className={s.label}>{L.leaveWith}</h4>
          <ol className={w.outputs}>
            {ws.leaveWith.map((o) => (
              <li key={o}>
                <Text>{o}</Text>
              </li>
            ))}
          </ol>
        </div>
      )}
      <SeeLinks links={ws.see} />
    </div>
  );
}

/** A short card: two sentences, a "For:" line, and links where given. */
function CardBody({ ws }: { ws: Workshop }) {
  return (
    <div className={w.cardBody}>
      {ws.summary && (
        <p className={w.cardSummary}>
          <Text>{ws.summary}</Text>
        </p>
      )}
      {ws.for && (
        <p className={w.cardFor}>
          <span className={w.proofLabel}>{L.for}:</span> <Text>{ws.for}</Text>
        </p>
      )}
      <SeeLinks links={ws.see} />
    </div>
  );
}

export default function WorkshopsPage() {
  const [flagship, ...others] = page.workshops;

  return (
    <>
      <JsonLd data={practiceJsonLd("/workshops")} />
      <PageIntro eyebrow={page.eyebrow} title={page.headline} lead={page.intro} />

      {/* How the workshops work */}
      <section className={`wrap ${s.section}`} aria-labelledby="how-heading">
        <header className={s.sectionHead}>
          <h2 id="how-heading" className={s.sectionTitle}>
            {page.howHeading}
          </h2>
        </header>
        {page.howLead && (
          <p className={w.howLead}>
            <Text>{page.howLead}</Text>
          </p>
        )}
        <dl className={w.how}>
          {page.how.map((h) => (
            <div key={h.label}>
              <dt className={s.label}>{h.label}</dt>
              <dd>
                <Text>{h.value}</Text>
                {h.detail && (
                  <span className={w.howDetail}>
                    <Text>{h.detail}</Text>
                  </span>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={`wrap ${s.section}`} aria-label="Workshops">
        {/* Flagship: first and largest */}
        {flagship && (
          <article className={w.flagship}>
            <header className={w.flagshipHead}>
              <h3 className={w.flagshipTitle}>
                <Text>{flagship.title}</Text>
              </h3>
              <ul className={w.lines}>
                {flagship.lines.map((l) => (
                  <li key={l}>
                    <Text>{l}</Text>
                  </li>
                ))}
              </ul>
            </header>
            <FlagshipBody ws={flagship} />
          </article>
        )}

        {/* Sample agenda for the flagship (illustrative) */}
        {page.agenda && (
          <section className={w.agenda} aria-labelledby="agenda-heading">
            <header className={w.agendaHead}>
              <h3 id="agenda-heading" className={w.agendaTitle}>
                {page.agenda.heading}
              </h3>
              <DraftTag show={!!page.agenda.draft} />
              <p className={w.agendaNote}>
                <Text>{page.agenda.note}</Text>
              </p>
            </header>
            <div className={w.agendaBody}>
              <p className={w.agendaEdge}>
                <span className={s.label}>{page.agenda.beforeLabel}</span>
                <Text>{page.agenda.before}</Text>
              </p>
              <ol className={w.agendaList}>
                {page.agenda.items.map((it) => (
                  <li key={it.time} className={w.agendaItem}>
                    <span className={w.agendaTime}>{it.time}</span>
                    <span>
                      <span className={w.agendaItemTitle}>
                        <Text>{it.title}</Text>
                      </span>
                      {it.detail && (
                        <span className={w.agendaDetail}>
                          <Text>{it.detail}</Text>
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ol>
              <p className={w.agendaEdge}>
                <span className={s.label}>{page.agenda.afterLabel}</span>
                <Text>{page.agenda.after}</Text>
              </p>
              {page.agenda.afterwards && (
                <p className={w.agendaAfterwards}>
                  <Text>{page.agenda.afterwards}</Text>
                </p>
              )}
            </div>
          </section>
        )}

        {others.map((ws) => (
          <article key={ws.title} className={w.workshop}>
            <header className={w.workshopHead}>
              <h3 className={w.workshopTitle}>
                <Text>{ws.title}</Text>
              </h3>
              <ul className={w.lines}>
                {ws.lines.map((l) => (
                  <li key={l}>
                    <Text>{l}</Text>
                  </li>
                ))}
              </ul>
            </header>
            <CardBody ws={ws} />
          </article>
        ))}
      </section>


      {/* Closing button, matching Advisory's "Start a Partnership Audit" */}
      <section className={`wrap ${s.section}`}>
        <Link href={page.cta.href} className="btn btn-primary">
          {page.cta.label}
        </Link>
      </section>
    </>
  );
}
