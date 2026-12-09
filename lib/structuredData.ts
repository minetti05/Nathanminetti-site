/**
 * Structured data (schema.org JSON-LD) for AI and search engines.
 * Rendered only once launch.indexable is true (see components/JsonLd.tsx).
 * Every fact comes from site config or page copy in /content; nothing is added here.
 */
import { baseUrl, siteConfig } from "@/site.config";
import { cardImage, getFeaturedWork, getPage, getPhotoProjects, type CaseStudy, type PhotoProject } from "@/lib/content";
import { smartQuotes } from "@/lib/typography";

const abs = (p: string) => (p.startsWith("http") ? p : `${baseUrl}${p}`);
const q = (s?: string) => smartQuotes((s ?? "").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").trim());
const ctx = "https://schema.org";

export const personId = () => `${baseUrl}/#person`;
export const practiceId = () => `${baseUrl}/#practice`;

type About = { description: string; portrait?: { src: string } };

/** Nathan, as a Person. Used on the homepage and About. */
export function personNode() {
  const about = getPage<About>("about");
  return {
    "@type": "Person",
    "@id": personId(),
    name: siteConfig.name,
    jobTitle: "Independent partnerships strategist and advisor",
    description: q(about.description),
    url: baseUrl,
    ...(about.portrait?.src ? { image: abs(about.portrait.src) } : {}),
    email: `mailto:${siteConfig.email}`,
    sameAs: [siteConfig.linkedin],
    address: { "@type": "PostalAddress", addressLocality: "Brooklyn", addressRegion: "NY", addressCountry: "US" },
    // Former employers. He works independently now, so they are listed as alumniOf, not worksFor.
    alumniOf: ["Publicis Groupe", "McCann", "Wunderman Thompson"].map((name) => ({ "@type": "Organization", name })),
    knowsAbout: ["Brand partnerships", "Sponsorship strategy", "Entertainment partnerships", "Content-to-commerce"],
  };
}

type Advisory = { title: string; description: string; intro: string; start: string[] };
type Workshop = { title: string; lines?: string[]; summary?: string; problem?: string; audience?: string; for?: string };
type Workshops = { title: string; description: string; workshops: Workshop[] };

/** The practice: the Partnership Audit, advisory and the four workshops. Used on Advisory and Workshops. */
export function practiceNode() {
  const adv = getPage<Advisory>("advisory");
  const ws = getPage<Workshops>("workshops");
  // The Partnership Audit paragraph on Advisory, word for word.
  const audit = q(adv.start[0]);
  const service = (name: string, description: string, url: string, audience?: string) => ({
    "@type": "Service",
    name,
    description,
    url,
    provider: { "@id": personId() },
    ...(audience ? { audience: { "@type": "Audience", audienceType: q(audience).replace(/\.$/, "") } } : {}),
  });
  return {
    "@type": "ProfessionalService",
    "@id": practiceId(),
    name: siteConfig.name,
    url: baseUrl,
    founder: { "@id": personId() },
    email: siteConfig.email,
    address: { "@type": "PostalAddress", addressLocality: "Brooklyn", addressRegion: "NY", addressCountry: "US" },
    areaServed: "Worldwide",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Advisory and workshops",
      itemListElement: [
        { "@type": "Offer", itemOffered: service("Partnership Audit", audit, abs("/advisory")) },
        { "@type": "Offer", itemOffered: service(q(adv.title), q(adv.intro), abs("/advisory")) },
        ...ws.workshops.map((w) => ({
          "@type": "Offer",
          itemOffered: service(
            q(w.title),
            [w.lines?.[0], w.summary].filter(Boolean).map(q).join(" "),
            abs("/workshops"),
            w.audience ?? (w.for ? w.for.charAt(0).toUpperCase() + w.for.slice(1) : undefined),
          ),
        })),
      ],
    },
  };
}

const graph = (...nodes: object[]) => ({ "@context": ctx, "@graph": nodes });

export function homeJsonLd(photo?: PhotoImage) {
  return graph(
    ...(photo ? [photoImageObject(photo)] : []),
    {
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
      name: siteConfig.name,
      url: baseUrl,
      publisher: { "@id": personId() },
    },
    personNode(),
  );
}

export function aboutJsonLd() {
  return graph({ "@type": "ProfilePage", url: abs("/about"), mainEntity: { "@id": personId() } }, personNode());
}

export function practiceJsonLd(path: "/advisory" | "/workshops") {
  return graph(
    { "@type": "WebPage", url: abs(path), about: { "@id": practiceId() } },
    practiceNode(),
    { "@type": "Person", "@id": personId(), name: siteConfig.name, url: baseUrl },
  );
}

/** "2025–2026" → "2025/2026" (ISO interval); "2024" stays "2024". */
const isoYears = (y: string) => y.replace(/\s*[–-]\s*/, "/");

export async function caseJsonLd(c: CaseStudy) {
  const img = await cardImage(c);
  const single = /^\d{4}$/.test(c.year.trim());
  return {
    "@context": ctx,
    "@type": "CreativeWork",
    name: q(c.title || c.project),
    alternateName: q(`${c.client}: ${c.project}`),
    description: q(c.dek),
    url: abs(`/work/${c.slug}`),
    ...(img ? { image: abs(img.src) } : {}),
    ...(single ? { dateCreated: c.year.trim() } : {}),
    temporalCoverage: isoYears(c.year.trim()),
    // The client as credited on the case page.
    sponsor: { "@type": "Organization", name: q(c.client) },
    contributor: [
      {
        "@type": "Role",
        roleName: q(c.role),
        contributor: { "@type": "Person", "@id": personId(), name: siteConfig.name, url: baseUrl },
      },
      { "@type": "Organization", name: q(c.agency) },
    ],
    ...(c.award ? { award: q(c.award) } : {}),
  };
}

type PhotoImage = PhotoProject["images"][number];

/** Licensing details Google reads for image metadata. */
export const photoLicenseUrl = () => abs("/photography#license");
export const photoLicensePage = () => abs("/contact?via=photography");

/** One photograph as an ImageObject, with creator, credit, copyright and licence details. */
export function photoImageObject(img: PhotoImage) {
  return {
    "@type": "ImageObject",
    contentUrl: abs(img.src ?? ""),
    description: q(img.alt),
    // Pixel size, as schema.org QuantitativeValue (E37 = pixel)
    ...(img.width
      ? {
          width: { "@type": "QuantitativeValue", value: img.width, unitCode: "E37" },
          height: { "@type": "QuantitativeValue", value: img.height, unitCode: "E37" },
        }
      : {}),
    creator: { "@type": "Person", name: siteConfig.name, url: baseUrl },
    creditText: siteConfig.name,
    copyrightNotice: `© ${siteConfig.name}`,
    license: photoLicenseUrl(),
    acquireLicensePage: photoLicensePage(),
  };
}

/** The photography index: each series with the frames shown on the page. */
export function photoIndexJsonLd(projects: PhotoProject[], shown = 3) {
  return {
    "@context": ctx,
    "@type": "CollectionPage",
    name: "Photography",
    url: abs("/photography"),
    hasPart: projects.map((p) => ({
      "@type": "ImageGallery",
      name: q(p.title),
      url: abs(`/photography/${p.slug}`),
      creator: { "@type": "Person", name: siteConfig.name, url: baseUrl },
      image: p.images.slice(0, shown).map(photoImageObject),
    })),
  };
}

export function photoJsonLd(p: PhotoProject) {
  const creator = { "@type": "Person", "@id": personId(), name: siteConfig.name, url: baseUrl };
  return {
    "@context": ctx,
    "@type": "ImageGallery",
    name: q(p.title),
    description: `${q(p.title)}: ${p.images.length} instant film photographs by Nathan Minetti.`,
    url: abs(`/photography/${p.slug}`),
    creator,
    isPartOf: { "@type": "CollectionPage", name: "Photography", url: abs("/photography") },
    image: p.images.map(photoImageObject),
  };
}

/** For llms.txt and checks. */
export function allCases() {
  return getFeaturedWork();
}
export function allPhotoProjects() {
  return getPhotoProjects().filter((p) => p.images.length > 0);
}
