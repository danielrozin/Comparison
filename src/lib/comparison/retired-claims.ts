/**
 * Retired claims: figures we have checked and found wrong for one page.
 *
 * A compare page states the same fact in many places (short answer, table,
 * pros and cons, FAQ, meta description). A slug override fixes the places it
 * can reach by exact text, but a stale figure can survive in a section it
 * cannot reach, so the page ends up stating one fact two ways.
 *
 * Each override can list the stale figures it replaced (`retiredClaims`).
 * This module finds every place on the rendered page data that still states
 * one, so the audit script can list what is left to fix. It reads only.
 */

import type { ComparisonPageData } from "@/types";

export interface RetiredClaimHit {
  /** Where on the page the figure still appears, e.g. "faq: Is X cheaper?". */
  section: string;
  /** The retired figure that matched. */
  claim: string;
  /** Up to 160 characters around the match. */
  excerpt: string;
}

/** Returns the first retired claim the text states, or null. Case-insensitive. */
export function matchRetiredClaim(text: string | null | undefined, claims: readonly string[]): string | null {
  if (!text) return null;
  const lower = text.toLowerCase();
  for (const claim of claims) {
    const needle = claim.trim().toLowerCase();
    if (needle && lower.includes(needle)) return claim;
  }
  return null;
}

function excerptAround(text: string, claim: string): string {
  const at = text.toLowerCase().indexOf(claim.trim().toLowerCase());
  const start = Math.max(0, at - 60);
  const end = Math.min(text.length, at + claim.length + 60);
  return `${start > 0 ? "…" : ""}${text.slice(start, end).replace(/\s+/g, " ").trim()}${end < text.length ? "…" : ""}`;
}

/** Every page section that is shown to readers or search engines, with a label. */
export function listPageTextSections(page: ComparisonPageData): { section: string; text: string }[] {
  const out: { section: string; text: string }[] = [];
  const push = (section: string, text: string | null | undefined) => {
    if (text && text.trim()) out.push({ section, text });
  };

  push("meta title", page.metadata?.metaTitle);
  push("meta description", page.metadata?.metaDescription);
  push("short answer", page.shortAnswer);
  push("verdict", page.verdict);
  push("quick answer", page.quickAnswer?.tldr);
  push("quick answer key fact", page.quickAnswer?.keyFact);
  push("quick answer winner reason", page.quickAnswer?.winnerReason);
  push("expert analysis", page.expertAnalysis);
  for (const d of page.keyDifferences ?? []) {
    push(`key difference: ${d.label}`, d.entityAValue);
    push(`key difference: ${d.label}`, d.entityBValue);
  }
  const nameById = new Map((page.entities ?? []).map((e) => [e.id, e.name]));
  for (const attr of page.attributes ?? []) {
    for (const v of attr.values ?? []) {
      push(`table: ${attr.name} (${nameById.get(v.entityId) ?? "?"})`, v.valueText);
    }
  }
  for (const e of page.entities ?? []) {
    push(`${e.name} summary`, e.shortDesc);
    push(`${e.name} best for`, e.bestFor);
    for (const p of e.pros ?? []) push(`${e.name} pro`, p);
    for (const c of e.cons ?? []) push(`${e.name} con`, c);
  }
  for (const f of page.faqs ?? []) {
    push(`faq: ${f.question}`, f.question);
    push(`faq: ${f.question}`, f.answer);
  }
  return out;
}

/** Finds every section that still states one of the retired claims. */
export function findRetiredClaims(page: ComparisonPageData, claims: readonly string[]): RetiredClaimHit[] {
  if (claims.length === 0) return [];
  const hits: RetiredClaimHit[] = [];
  for (const { section, text } of listPageTextSections(page)) {
    const claim = matchRetiredClaim(text, claims);
    if (claim) hits.push({ section, claim, excerpt: excerptAround(text, claim) });
  }
  return hits;
}
