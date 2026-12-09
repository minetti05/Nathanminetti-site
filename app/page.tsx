import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { homeJsonLd } from "@/lib/structuredData";
import { pageMeta } from "@/lib/meta";
import Link from "next/link";
import { Photo } from "@/components/Photo";
import { CaseMedia } from "@/components/CaseMedia";
import { Text } from "@/components/Text";
import { cardImage, getAllWork, getPage, getPhotoProjects, type CaseStudy } from "@/lib/content";
import { baseUrl, siteConfig } from "@/site.config";
import styles from "./home.module.css";

type Cta = { label: string; href: string };
type HomeContent = {
  title: string;
  description: string;
  hero: {
    eyebrow?: string;
    headline: string;
    copy: string; primaryCta: Cta; secondaryCta: Cta };
  believe?: { heading: string; paragraphs: string[] };
  whatIDo: {
    heading: string;
    items: { title: string; line: string; linkLabel: string; href: string; requires?: "brandsAndCulture" }[];
    auditLink?: { label: string; href: string };
  };
  selectedWork: { heading: string; cases: string[]; linkLabel: string };
  photography: { heading: string; line: string; linkLabel: string };
  closing: { headline: string; line?: string; cta: Cta };
};

const home = getPage<HomeContent>("home");

export const metadata: Metadata = pageMeta(home.title, home.description, { absolute: true });

/** A homepage work card: image, client and title only. */
async function WorkCard({ c, priority = false }: { c: CaseStudy; priority?: boolean }) {
  const img = await cardImage(c);
  return (
    <article className={styles.workCard}>
      <div className={styles.workMedia}>
        {/* Decorative here: the linked title names the case. Cards fill the 16:9 frame. */}
        <CaseMedia src={img?.src ?? null} alt="" fit="cover" client={c.client} priority={priority} />
      </div>
      <p className={styles.workClient}>
        <Text>{c.client}</Text>
      </p>
      <h3 className={styles.workTitle}>
        <Link href={`/work/${c.slug}`} className="stretched">
          <Text>{c.title}</Text>
        </Link>
      </h3>
      {(c.cardTag ?? c.award) && (
        <p className={styles.workTag}>
          <Text>{c.cardTag ?? c.award}</Text>
        </p>
      )}
    </article>
  );
}

/** A text link with a trailing arrow; the arrow is hidden from screen readers. */
function ArrowLink({ href, children, className = "" }: { href: string; children: string; className?: string }) {
  return (
    <Link href={href} className={`link ${styles.arrowLink} ${className}`}>
      <Text>{children}</Text>
      <span aria-hidden="true"> →</span>
    </Link>
  );
}

/** Person + ProfessionalService structured data. Facts only from site config and copy. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${baseUrl}/#person`,
      name: siteConfig.name,
      url: baseUrl,
      email: `mailto:${siteConfig.email}`,
      sameAs: [siteConfig.linkedin],
      address: { "@type": "PostalAddress", addressLocality: "Brooklyn", addressRegion: "NY", addressCountry: "US" },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${baseUrl}/#practice`,
      name: siteConfig.name,
      url: baseUrl,
      description: home.description,
      founder: { "@id": `${baseUrl}/#person` },
      address: { "@type": "PostalAddress", addressLocality: "Brooklyn", addressRegion: "NY", addressCountry: "US" },
      email: siteConfig.email,
    },
  ],
};

export default function HomePage() {
  const { hero, believe, whatIDo, selectedWork, photography, closing } = home;

  const services = whatIDo.items.filter(
    (item) => !item.requires || siteConfig[item.requires].enabled,
  );
  const all = getAllWork();
  const cases = selectedWork.cases.flatMap((slug) => all.filter((c) => c.slug === slug));
  const projects = siteConfig.photography.enabled
    ? getPhotoProjects().filter((p) => p.images.length > 0)
    : [];
  const leadProject = projects.find((p) => p.homepageLead) ?? projects[0];
  const leadImage =
    leadProject?.images.find((img) => img.file === leadProject.homepageImage) ?? leadProject?.images[0];

  return (
    <>
      {/* Before launch: the original structured data, unchanged. At launch: the fuller graph. */}
      {!siteConfig.launch.indexable && (
        <script
          type="application/ld+json"
          // JSON.stringify output with "<" escaped, so the content can't close the script tag.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      )}
      <JsonLd data={homeJsonLd(leadImage)} />

      {/* Hero: the headline, one Lead line, then the buttons */}
      <section className={`wrap ${styles.hero}`} aria-labelledby="hero-heading">
        <div className={styles.heroInner}>
          {hero.eyebrow && (
            <p className={styles.heroEyebrow}>
              <Text>{hero.eyebrow}</Text>
            </p>
          )}
          <h1 id="hero-heading" className={styles.heroHeadline}>
            <Text>{hero.headline}</Text>
          </h1>
          <p className={styles.heroCopy}>
            <Text>{hero.copy}</Text>
          </p>
          <div className={styles.ctas}>
            <Link href={hero.primaryCta.href} className="btn btn-primary">
              {hero.primaryCta.label}
            </Link>
            <Link href={hero.secondaryCta.href} className="btn btn-secondary">
              {hero.secondaryCta.label}
            </Link>
          </div>
        </div>
      </section>


      {/* Selected Work: three cases, then a link to the Work index */}
      <section className={`wrap ${styles.section}`} aria-labelledby="work-heading">
        <header className={styles.sectionHead}>
          <h2 id="work-heading" className={styles.sectionTitle}>
            {selectedWork.heading}
          </h2>
        </header>
        <div className={styles.workRow}>
          {cases.map((c, i) => (
            <WorkCard key={c.slug} c={c} priority={i === 0} />
          ))}
        </div>
        <p className={styles.after}>
          <ArrowLink href="/work">{selectedWork.linkLabel}</ArrowLink>
        </p>
      </section>

      {/* What I believe */}
      {believe && (
        <section className={`wrap ${styles.section}`} aria-labelledby="believe-heading">
          <header className={styles.sectionHead}>
            <h2 id="believe-heading" className={styles.sectionTitle}>
              {believe.heading}
            </h2>
          </header>
          <div className={styles.believe}>
            {believe.paragraphs.map((t, k) => (
              <p key={k}>
                <Text>{t}</Text>
              </p>
            ))}
          </div>
        </section>
      )}

      {/* What I Do: two panels, then the Partnership Audit link */}
      <section className={`wrap ${styles.section}`} aria-labelledby="what-heading">
        <header className={styles.sectionHead}>
          <h2 id="what-heading" className={styles.sectionTitle}>
            {whatIDo.heading}
          </h2>
        </header>
        <ul className={styles.panels}>
          {services.map((s) => (
            <li key={s.href} className={styles.panel}>
              <h3 className={styles.panelTitle}>
                <Link href={s.href} className="stretched">
                  <Text>{s.title}</Text>
                </Link>
              </h3>
              <p className={styles.panelLine}>
                <Text>{s.line}</Text>
              </p>
              {/* The whole panel is the link (named by its title); this label is visual only */}
              <span className={styles.panelLink} aria-hidden="true">
                {s.linkLabel} →
              </span>
            </li>
          ))}
        </ul>
        {whatIDo.auditLink && (
          <p className={styles.after}>
            <ArrowLink href={whatIDo.auditLink.href}>{whatIDo.auditLink.label}</ArrowLink>
          </p>
        )}
      </section>

      {/* Closing */}
      <section className={`wrap ${styles.closing}`} aria-labelledby="closing-heading">
        <h2 id="closing-heading" className={styles.closingHeadline}>
          <Text>{closing.headline}</Text>
        </h2>
        {closing.line && (
          <p className={styles.closingLine}>
            <Text>{closing.line}</Text>
          </p>
        )}
        <Link href={closing.cta.href} className={`btn btn-primary ${styles.closingBtn}`}>
          {closing.cta.label}
        </Link>
      </section>

      {/* Photography: the last section before the footer */}
      {leadProject && leadImage?.src && leadImage.width && leadImage.height && (
        <section className={`wrap ${styles.section}`} aria-labelledby="photo-heading">
          <header className={styles.sectionHead}>
            <h2 id="photo-heading" className={styles.sectionTitle}>
              {photography.heading}
            </h2>
          </header>
          <div className={styles.photo}>
            {/* Shown at its original aspect ratio, instant-film frame included: never cropped.
                Links to the photo's series. */}
            <Link href={`/photography/${leadProject.slug}`} className={styles.photoImgLink}>
              <Photo
                src={leadImage.src}
                alt={leadImage.alt}
                width={leadImage.width}
                height={leadImage.height}
                sizes="(min-width: 62rem) 58vw, 100vw"
                className={styles.photoImg}
              />
              <span className="visually-hidden">, from the series {leadProject.title}</span>
            </Link>
            <div className={styles.photoText}>
              <p className={styles.photoLine}>
                <Text>{photography.line}</Text>
              </p>
              <p className={styles.photoMore}>
                <ArrowLink href="/photography">{photography.linkLabel}</ArrowLink>
              </p>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
