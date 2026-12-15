import { describe, expect, it } from "vitest";
import { applyCompareContentOverride, COMPARE_CONTENT_OVERRIDES } from "@/lib/data/compare-content-overrides";
import type { ComparisonPageData } from "@/types";
import { DEC_15_2026_CHECK_DATE, VERDICTS_2026_12 } from "@/lib/data/compare-verdicts-2026-12";

describe("VERDICTS_2026_12", () => {
  it("is merged into the overrides with a short answer, verdict, sources and check date", () => {
    expect(Object.keys(VERDICTS_2026_12).length).toBe(11);
    for (const [slug, v] of Object.entries(VERDICTS_2026_12)) {
      expect(COMPARE_CONTENT_OVERRIDES[slug], slug).toBe(v);
      expect(v.checkedOn, slug).toBe(DEC_15_2026_CHECK_DATE);
      expect(v.shortAnswer?.length ?? 0, slug).toBeGreaterThan(80);
      expect(v.verdict?.length ?? 0, slug).toBeGreaterThan(80);
      expect(v.sources?.length ?? 0, slug).toBeGreaterThanOrEqual(3);
      for (const s of v.sources ?? []) expect(s.url, slug).toMatch(/^https:\/\//);
    }
  });

  it("uses plain wording with no dashes, HTML entities or unsupported superlatives", () => {
    const strings = (value: unknown): string[] =>
      typeof value === "string"
        ? [value]
        : Array.isArray(value)
          ? value.flatMap(strings)
          : value && typeof value === "object"
            ? Object.values(value).flatMap(strings)
            : [];
    for (const [slug, v] of Object.entries(VERDICTS_2026_12)) {
      // Corrected text only: sources quote pages, retiredClaims and prosCons keys are the old text.
      const rest = Object.entries(v)
        .filter(([key]) => !["sources", "retiredClaims", "prosCons"].includes(key))
        .map(([, value]) => value);
      const newProsCons = Object.values(v.prosCons ?? {}).flatMap((m) => Object.values(m));
      const text = [...strings(rest), ...newProsCons].join("\n");
      expect(text, slug).not.toMatch(/[–—]|&(amp|gt|lt|quot);/);
      expect(text.toLowerCase(), slug).not.toMatch(/superior|industry-leading|#1/);
    }
  });

  it("reaches the meta description, entity text, quick answer and FAQ wording", () => {
    const stored = {
      id: "c1",
      slug: "kohls-vs-target",
      title: "Kohl's vs Target",
      shortAnswer: null,
      verdict: null,
      keyDifferences: [],
      attributes: [],
      entities: [
        { id: "k", name: "Kohl's Corporation", shortDesc: "old", bestFor: "kept", pros: [], cons: [] },
        { id: "t", name: "Target Corporation", shortDesc: "old", bestFor: "kept", pros: [], cons: [] },
      ],
      faqs: [{ question: "Which retailer has better sales momentum heading into 2026?", answer: "stored" }],
      metadata: { metaTitle: "Kohl's vs Target", metaDescription: "old" },
      quickAnswer: { tldr: "old", keyFact: "old", winnerName: "Target", winnerReason: "old" },
    } as unknown as ComparisonPageData;
    const o = VERDICTS_2026_12["kohls-vs-target"];
    const out = applyCompareContentOverride("kohls-vs-target", stored);
    expect(out.metadata.metaDescription).toBe(o.metaDescription);
    expect(out.entities[0].shortDesc).toBe(o.entityText?.["Kohl's Corporation"]?.shortDesc);
    expect(out.entities[0].bestFor).toBe("kept");
    expect(out.quickAnswer?.keyFact).toBe(o.quickAnswerKeyFact);
    expect(out.quickAnswer?.winnerReason).toBe(o.quickAnswerWinnerReason);
    expect(out.quickAnswer?.winnerName).toBe("Target");
    expect(out.faqs[0].question).toBe("Which retailer has better sales momentum in 2026?");
    expect(out.faqs[0].answer).toBe(o.faqAnswers?.["Which retailer has better sales momentum heading into 2026?"]);
    expect(stored.metadata.metaDescription).toBe("old");
  });
});
