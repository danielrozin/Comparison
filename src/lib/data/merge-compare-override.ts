// Layers a newer correction round onto a page's existing override.
//
// COMPARE_CONTENT_OVERRIDES is one object per slug, so a later round written as
// its own file would replace the earlier round wholesale. This merges instead:
// the patch wins field by field, lists are appended, and patches written
// against the text readers see today (which may already be an earlier
// round's replacement) are chained onto that earlier replacement.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

type Rec<T> = Record<string, T>;

function replaceAll(text: string, map: Rec<string>): string {
  return Object.entries(map).reduce((out, [from, to]) => out.split(from).join(to), text);
}

function mergeNested<T extends object>(a?: Rec<T>, b?: Rec<T>): Rec<T> | undefined {
  if (!a && !b) return undefined;
  const out: Rec<T> = { ...(a ?? {}) };
  for (const [k, v] of Object.entries(b ?? {})) out[k] = { ...(out[k] ?? {}), ...v } as T;
  return out;
}

function concat<T>(a?: T[], b?: T[]): T[] | undefined {
  if (!a && !b) return undefined;
  return [...(a ?? []), ...(b ?? [])];
}

export function mergeCompareOverride(
  base: CompareContentOverride | undefined,
  patch: CompareContentOverride,
): CompareContentOverride {
  if (!base) return patch;

  const retired = (patch.retiredClaims ?? []).map((claim) => claim.toLowerCase());

  // Expert analysis: earlier replacements are corrected in place, then the
  // patch's own passages run after them (replacePassages keeps insertion order).
  const passages = patch.expertAnalysisReplacements ?? {};
  const expert: Rec<string> = {};
  for (const [from, to] of Object.entries(base.expertAnalysisReplacements ?? {})) expert[from] = replaceAll(to, passages);
  for (const [from, to] of Object.entries(passages)) expert[from] = to;

  // Pros and cons: a patch keyed on an earlier replacement rewrites that replacement.
  const prosCons: Rec<Rec<string>> = {};
  for (const [entity, map] of Object.entries(base.prosCons ?? {})) prosCons[entity] = { ...map };
  for (const [entity, map] of Object.entries(patch.prosCons ?? {})) {
    const cur = (prosCons[entity] ??= {});
    for (const [from, to] of Object.entries(map)) {
      const earlier = Object.entries(cur).find(([, v]) => v === from)?.[0];
      cur[earlier ?? from] = to;
    }
  }

  // FAQs: a patch keyed on a question an earlier round renamed or added as
  // fan-out is pointed back at where that question lives.
  const renamedFrom = new Map(Object.entries(base.faqQuestions ?? {}).map(([from, to]) => [to, from]));
  const fanoutFaqs = (base.fanoutFaqs ?? []).map((f) => ({
    ...f,
    question: patch.faqQuestions?.[f.question] ?? f.question,
    answer: patch.faqAnswers?.[f.question] ?? f.answer,
  }));
  const fanoutQs = new Set((base.fanoutFaqs ?? []).map((f) => f.question));
  const faqAnswers: Rec<string> = { ...(base.faqAnswers ?? {}) };
  for (const [q, a] of Object.entries(patch.faqAnswers ?? {})) {
    if (fanoutQs.has(q)) continue;
    faqAnswers[renamedFrom.get(q) ?? q] = a;
  }
  const faqQuestions: Rec<string> = { ...(base.faqQuestions ?? {}) };
  for (const [q, nq] of Object.entries(patch.faqQuestions ?? {})) {
    if (fanoutQs.has(q)) continue;
    faqQuestions[renamedFrom.get(q) ?? q] = nq;
  }

  const merged: CompareContentOverride = {
    ...base,
    ...patch,
    dropKeyDifferences: concat(base.dropKeyDifferences, patch.dropKeyDifferences),
    dropAttributes: concat(base.dropAttributes, patch.dropAttributes),
    dropAttributeSlugs: concat(base.dropAttributeSlugs, patch.dropAttributeSlugs),
    keyDifferences: mergeNested(base.keyDifferences, patch.keyDifferences),
    attributes: (() => {
      if (!base.attributes && !patch.attributes) return undefined;
      const out: NonNullable<CompareContentOverride["attributes"]> = {};
      for (const [slug, byName] of Object.entries(base.attributes ?? {})) out[slug] = { ...byName };
      for (const [slug, byName] of Object.entries(patch.attributes ?? {})) {
        out[slug] = { ...(out[slug] ?? {}) };
        for (const [name, v] of Object.entries(byName)) out[slug][name] = { ...(out[slug][name] ?? {}), ...v };
      }
      return out;
    })(),
    entityText: mergeNested(base.entityText, patch.entityText),
    prosCons: Object.keys(prosCons).length ? prosCons : undefined,
    faqAnswers: Object.keys(faqAnswers).length ? faqAnswers : undefined,
    faqQuestions: Object.keys(faqQuestions).length ? faqQuestions : undefined,
    fanoutFaqs: base.fanoutFaqs || patch.fanoutFaqs ? [...(patch.fanoutFaqs ?? []), ...fanoutFaqs] : undefined,
    expertAnalysisReplacements: Object.keys(expert).length ? expert : undefined,
    // An earlier source line that states a figure this round retired would show
    // the old figure in "Sources checked", so it goes with the figure.
    sources: concat(
      base.sources?.filter((src) => !retired.some((claim) => src.claim.toLowerCase().includes(claim))),
      patch.sources,
    ),
    retiredClaims: concat(base.retiredClaims, patch.retiredClaims),
  };
  for (const key of Object.keys(merged) as (keyof CompareContentOverride)[]) {
    if (merged[key] === undefined) delete merged[key];
  }
  return merged;
}

/** Applies a round of patches onto the existing slug map. */
export function layerCompareOverrides(
  base: Record<string, CompareContentOverride>,
  round: Record<string, CompareContentOverride>,
): Record<string, CompareContentOverride> {
  const out = { ...base };
  for (const [slug, patch] of Object.entries(round)) out[slug] = mergeCompareOverride(base[slug], patch);
  return out;
}
