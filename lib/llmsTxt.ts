/**
 * The text of /llms.txt: a short Markdown guide to the site for AI agents (llmstxt.org).
 * Every line is copy already on the site, pulled from /content.
 */
import { baseUrl, siteConfig } from "@/site.config";
import { getPage } from "@/lib/content";
import { allCases } from "@/lib/structuredData";
import { smartQuotes } from "@/lib/typography";

type Home = { hero: { headline: string; copy: string } };
type About = { intro: string[] };
type Advisory = { title: string; description: string; sub: string; start: string[] };
type Workshops = { title: string; description: string; workshops: { title: string; lines?: string[] }[] };
type Contact = { headline: string; description: string };

const q = (s?: string) => smartQuotes((s ?? "").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").trim());
const u = (p: string) => `${baseUrl}${p}`;

export function buildLlmsTxt() {
  const home = getPage<Home>("home");
  const about = getPage<About>("about");
  const adv = getPage<Advisory>("advisory");
  const ws = getPage<Workshops>("workshops");
  const contact = getPage<Contact>("contact");

  return [
    `# ${siteConfig.name}`,
    "",
    `> ${q(home.hero.headline)} ${q(home.hero.copy)}`,
    "",
    ...about.intro.map((p) => `${q(p)}\n`),
    "## Advisory",
    "",
    `- [${q(adv.title)}](${u("/advisory")}): ${q(adv.description)} ${q(adv.sub)}`,
    `- [Partnership Audit](${u("/advisory")}): ${q(adv.start[0])}`,
    "",
    "## Workshops",
    "",
    `- [${q(ws.title)}](${u("/workshops")}): ${q(ws.description)}`,
    ...ws.workshops.map((w) => `- ${q(w.title)}: ${q(w.lines?.[0])}`),
    "",
    "## Selected work",
    "",
    `- [Selected Work](${u("/work")})`,
    ...allCases().map((c) => `- [${q(c.client)}: ${q(c.title || c.project)}](${u(`/work/${c.slug}`)}): ${q(c.dek)}`),
    "",
    "## About and contact",
    "",
    `- [About](${u("/about")})`,
    `- [Contact](${u("/contact")}): ${q(contact.description)}`,
    `- Email: ${siteConfig.email}`,
    `- LinkedIn: ${siteConfig.linkedin}`,
    "",
  ].join("\n");
}
