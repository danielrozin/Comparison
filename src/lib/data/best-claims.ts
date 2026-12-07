// AI-drafted /best pages (DB rows) claim hands-on testing ("We tested 15
// phones") that never happened. With affiliate links that is a deceptive
// endorsement under the FTC Endorsement Guides, so stored text is rewritten
// to what we actually did — compare published specs, prices and reviews —
// at render time. The DB rows are left unchanged.

const RULES: [RegExp, string][] = [
  [/\bRanked (&|and) Tested\b/g, "Ranked $1 Compared"],
  [/\bTested (&|and) Ranked\b/g, "Compared $1 Ranked"],
  [/\bHow We Tested\b/g, "How We Compared"],
  [/\bhow we tested\b/gi, "how we compared"],
  [/\bWe tested\b/g, "We compared"],
  [/\bwe tested\b/g, "we compared"],
  [/\bWe've tested\b/g, "We've compared"],
  [/\bwe've tested\b/g, "we've compared"],
  [/\b(hands-on|lab) testing\b/gi, "research"],
  [/\btested for\b/g, "compared on"],
  [/\bTested for\b/g, "Compared on"],
];

export function softenTestingClaims(text: string): string;
export function softenTestingClaims(text: string | null | undefined): string | null | undefined;
export function softenTestingClaims(text: string | null | undefined) {
  if (!text) return text;
  return RULES.reduce((t, [re, rep]) => t.replace(re, rep), text);
}

/** Deep-rewrites every string in a JSON-like value. */
export function softenTestingClaimsDeep<T>(value: T): T {
  if (typeof value === "string") return softenTestingClaims(value) as T;
  if (Array.isArray(value)) return value.map(softenTestingClaimsDeep) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, softenTestingClaimsDeep(v)])) as T;
  }
  return value;
}
