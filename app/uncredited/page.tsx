import type { Metadata } from "next";
import Link from "next/link";
import fs from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";
import { ProofList, pageStyles as s } from "@/components/PageBlocks";
import { Photo } from "@/components/Photo";
import { Text } from "@/components/Text";
import { getPage } from "@/lib/content";
import u from "./uncredited.module.css";

type Img = { src: string; alt: string; placeholder: string };
type Uncredited = {
  title: string;
  description: string;
  eyebrow: string;
  logline: string;
  heroImage: Img;
  ideaHeading: string;
  idea: string[];
  formatHeading: string;
  format: { label: string; text: string }[];
  pocHeading: string;
  poc: { title: string; text: string[]; image: Img };
  roleHeading: string;
  role: string;
  roleText: string;
  credentialsHeading: string;
  credentialsText: string;
  credentials: string[];
  cta: { line: string; label: string; href: string };
};

const page = getPage<Uncredited>("uncredited");

// Unlisted: never in the nav or sitemap, and noindex whatever the launch setting.
export const metadata: Metadata = {
  title: page.title,
  description: page.description.replace(/\[[^\]]*\]/g, "").trim() || undefined,
  robots: { index: false, follow: false, nocache: true },
};

/** An image at its own proportions, or a visible placeholder frame until one is supplied. */
function Still({ img, sizes, priority = false }: { img: Img; sizes: string; priority?: boolean }) {
  const file = img.src ? path.join(process.cwd(), "public", img.src) : "";
  if (file && fs.existsSync(file)) {
    const { width, height } = imageSize(fs.readFileSync(file));
    if (width && height) {
      return (
        <Photo
          src={img.src}
          alt={img.alt}
          width={width}
          height={height}
          sizes={sizes}
          className={u.still}
          priority={priority}
        />
      );
    }
  }
  return (
    <div className={u.stillEmpty}>
      <Text>{img.placeholder}</Text>
    </div>
  );
}

export default function UncreditedPage() {
  return (
    <>
      {/* Title + logline */}
      <header className={`wrap ${u.head}`}>
        <p className={u.eyebrow}>{page.eyebrow}</p>
        <h1 className={u.title}>{page.title}</h1>
        <p className={u.logline}>
          <Text>{page.logline}</Text>
        </p>
      </header>

      <div className={`wrap ${u.hero}`}>
        <Still img={page.heroImage} sizes="100vw" priority />
      </div>

      {/* The idea */}
      <section className={`wrap ${s.section} ${u.split}`} aria-labelledby="idea-heading">
        <h2 id="idea-heading" className={u.rail}>
          {page.ideaHeading}
        </h2>
        <div className={u.prose}>
          {page.idea.map((para, i) => (
            <p key={i} className={i === 0 ? u.proseLead : undefined}>
              <Text>{para}</Text>
            </p>
          ))}
        </div>
      </section>

      {/* Format */}
      <section className={`wrap ${s.section} ${u.split}`} aria-labelledby="format-heading">
        <h2 id="format-heading" className={u.rail}>
          {page.formatHeading}
        </h2>
        <ul className={u.format}>
          {page.format.map((f) => (
            <li key={f.label}>
              <h3 className={u.formatLabel}>
                <Text>{f.label}</Text>
              </h3>
              <p>
                <Text>{f.text}</Text>
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Proof of concept */}
      <section className={`wrap ${s.section}`} aria-labelledby="poc-heading">
        <header className={s.sectionHead}>
          <h2 id="poc-heading" className={s.sectionTitle}>
            {page.pocHeading}
          </h2>
        </header>
        <div className={u.poc}>
          <div className={u.pocImage}>
            <Still img={page.poc.image} sizes="(min-width: 62rem) 58vw, 100vw" />
          </div>
          <div className={u.pocText}>
            <h3 className={u.pocTitle}>{page.poc.title}</h3>
            {page.poc.text.map((para, i) => (
              <p key={i}>
                <Text>{para}</Text>
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* My role */}
      <section className={`wrap ${s.section} ${u.split}`} aria-labelledby="role-heading">
        <h2 id="role-heading" className={u.rail}>
          {page.roleHeading}
        </h2>
        <div className={u.prose}>
          <p className={u.role}>
            <Text>{page.role}</Text>
          </p>
          <p>
            <Text>{page.roleText}</Text>
          </p>
        </div>
      </section>

      {/* Producing credentials */}
      <section className={`wrap ${s.section}`} aria-labelledby="credentials-heading">
        <header className={s.sectionHead}>
          <h2 id="credentials-heading" className={s.sectionTitle}>
            {page.credentialsHeading}
          </h2>
        </header>
        <p className={u.credentialsText}>
          <Text>{page.credentialsText}</Text>
        </p>
        <ProofList slugs={page.credentials} columns={3} />
      </section>

      {/* Contact */}
      <section className={`wrap ${s.section} ${u.cta}`}>
        <p className={u.ctaLine}>
          <Text>{page.cta.line}</Text>
        </p>
        <Link href={page.cta.href} className="btn btn-primary">
          {page.cta.label}
        </Link>
      </section>
    </>
  );
}
