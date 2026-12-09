/**
 * Where a contact-form visitor came from, passed as /contact?via=<key> by the site's own buttons.
 * Never shown on the page: it only goes into the email subject, e.g.
 * "Website inquiry from Jane Doe (via Workshops)". Unknown keys are ignored.
 */
export const CONTACT_SOURCES: Record<string, string> = {
  advisory: "Advisory",
  "partnership-audit": "Partnership Audit",
  workshops: "Workshops",
  uncredited: "UNCREDITED",
  photography: "Photography",
};

/** Links shared before the form was simplified used ?inquiry=<type>; map those too. */
const LEGACY_INQUIRY: Record<string, string> = {
  "Strategic Advisory": "advisory",
  "Partnership Audit": "partnership-audit",
  "Executive Workshops": "workshops",
  "Film / Docuseries": "uncredited",
};

export function sourceKey(via: string | null, inquiry: string | null): string {
  if (via && via in CONTACT_SOURCES) return via;
  if (inquiry && inquiry in LEGACY_INQUIRY) return LEGACY_INQUIRY[inquiry];
  return "";
}
