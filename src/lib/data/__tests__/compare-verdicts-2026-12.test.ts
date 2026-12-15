import { describe, expect, it } from "vitest";
import { COMPARE_CONTENT_OVERRIDES } from "@/lib/data/compare-content-overrides";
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
});
