/**
 * Curly quotes and apostrophes for content text: ' → ‘ ’ and " → “ ”.
 * A quote is opening at the start of the text or after a space or opening bracket/dash,
 * and closing otherwise (so "it's", "Girls' Stars" and '90s get an apostrophe).
 * Measurements become primes: 6'7" → 6′7″.
 */
export function smartQuotes(t: string): string {
  if (!/['"]/.test(t)) return t;
  return (
    t
      // Feet and inches: 6'7" → 6′7″
      .replace(/(\d)'(\d+)"/g, "$1′$2″")
      // Decades and dropped digits: '90s → ’90s
      .replace(/(^|[\s(\[{—–-])'(?=\d\ds?\b)/g, "$1’")
      // Opening quotes after a start, space or opening punctuation
      .replace(/(^|[\s(\[{—–-])"/g, "$1“")
      .replace(/(^|[\s(\[{—–-])'/g, "$1‘")
      // Everything left is closing (or an apostrophe)
      .replace(/"/g, "”")
      .replace(/'/g, "’")
  );
}
