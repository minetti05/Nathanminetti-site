import type { Metadata } from "next";
import Link from "next/link";
import { Text } from "@/components/Text";
import { getAllWork, getPage } from "@/lib/content";
import u from "./uncredited.module.css";
import { smartQuotes } from "@/lib/typography";

type Uncredited = {
  title: string;
  description: string;
  eyebrow: string;
  logline: string;
  premiseHeading: string;
  premise: string;
  formatHeading: string;
  format: string;
  seasonHeading: string;
  episodes: { country: string; line: string }[];
  whyNowHeading: string;
  whyNow: string;
  howHeading: string;
  how: string;
  creatorHeading: string;
  creator: string;
  creditsLabel: string;
  credits: { work: string; label: string; role: string }[];
  askHeading: string;
  ask: string;
  cta: { label: string; href: string };
  footerNote: string;
};

const page = getPage<Uncredited>("uncredited");

// Unlisted: never in the nav or sitemap, and noindex whatever the launch setting.
export const metadata: Metadata = {
  title: "Uncredited",
  description: smartQuotes(page.description),
  robots: { index: false, follow: false, nocache: true },
};

function Block({ id, heading, children }: { id: string; heading: string; children: React.ReactNode }) {
  return (
    <section className={`wrap ${u.block}`} aria-labelledby={id}>
      <h2 id={id} className={u.rail}>
        {heading}
      </h2>
      <div className={u.body}>{children}</div>
    </section>
  );
}

export default function UncreditedPage() {
  // Only credits whose case page exists are shown.
  const slugs = new Set(getAllWork().map((c) => c.slug));
  const credits = page.credits.filter((c) => slugs.has(c.work));

  return (
    <article className={u.page}>
      <header className={`wrap ${u.head}`}>
        <p className={u.eyebrow}>{page.eyebrow}</p>
        <h1 className={u.title}>{page.title}</h1>
        <p className={u.logline}>
          <Text>{page.logline}</Text>
        </p>
      </header>

      <Block id="premise" heading={page.premiseHeading}>
        <p className={u.lead}>
          <Text>{page.premise}</Text>
        </p>
      </Block>

      <Block id="format" heading={page.formatHeading}>
        <p>
          <Text>{page.format}</Text>
        </p>
      </Block>

      <Block id="season" heading={page.seasonHeading}>
        <ol className={u.episodes}>
          {page.episodes.map((e, i) => (
            <li key={e.country} className={u.episode}>
              <span className={u.epNum}>{i + 1}</span>
              <p className={u.epText}>
                <strong className={u.country}>{e.country}</strong> <Text>{e.line}</Text>
              </p>
            </li>
          ))}
        </ol>
      </Block>

      <Block id="why-now" heading={page.whyNowHeading}>
        <p className={u.lead}>
          <Text>{page.whyNow}</Text>
        </p>
      </Block>

      <Block id="how" heading={page.howHeading}>
        <p>
          <Text>{page.how}</Text>
        </p>
      </Block>

      <Block id="creator" heading={page.creatorHeading}>
        <p>
          <Text>{page.creator}</Text>
        </p>
        <p className={u.credits}>
          <span className={u.creditsLabel}>{page.creditsLabel}:</span>{" "}
          {credits.map((c, i) => (
            <span key={c.work}>
              <Link href={`/work/${c.work}`} className="link">
                {c.label}
              </Link>{" "}
              ({c.role})
              {i < credits.length - 1 ? ", " : ""}
            </span>
          ))}
        </p>
      </Block>

      <Block id="ask" heading={page.askHeading}>
        <p className={u.ask}>
          <Text>{page.ask}</Text>
        </p>
        <Link href={page.cta.href} className={`btn btn-primary ${u.cta}`}>
          {page.cta.label}
        </Link>
      </Block>

      <p className={`wrap ${u.note}`}>{page.footerNote}</p>
    </article>
  );
}
