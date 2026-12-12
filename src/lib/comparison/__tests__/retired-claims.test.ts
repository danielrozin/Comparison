import { describe, expect, it } from "vitest";
import { findRetiredClaims, matchRetiredClaim } from "@/lib/comparison/retired-claims";
import { applyCompareContentOverride, COMPARE_CONTENT_OVERRIDES } from "@/lib/data/compare-content-overrides";
import type { ComparisonPageData } from "@/types";

function page(overrides: Partial<ComparisonPageData>): ComparisonPageData {
  return {
    id: "c1",
    slug: "a-vs-b",
    title: "A vs B",
    shortAnswer: null,
    verdict: null,
    keyDifferences: [],
    attributes: [],
    entities: [],
    faqs: [],
    metadata: { metaTitle: "A vs B", metaDescription: "" },
    ...overrides,
  } as unknown as ComparisonPageData;
}

function stringValues(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(stringValues);
  if (value && typeof value === "object") return Object.values(value).flatMap(stringValues);
  return [];
}

describe("matchRetiredClaim", () => {
  it("matches case-insensitively and ignores empty claims", () => {
    expect(matchRetiredClaim("Norton has a 99.7% Detection rate", ["", "99.7% detection"])).toBe("99.7% detection");
    expect(matchRetiredClaim("Both scored 18/18", ["99.7%"])).toBeNull();
    expect(matchRetiredClaim(null, ["99.7%"])).toBeNull();
  });
});

describe("findRetiredClaims", () => {
  it("finds a stale figure in a section the override cannot reach", () => {
    const hits = findRetiredClaims(
      page({
        shortAnswer: "Both scored 18/18 in AV-TEST.",
        metadata: {
          metaTitle: "Norton vs McAfee",
          metaDescription: "Norton detects 99.7% of malware vs McAfee's 98.5%.",
        } as unknown as ComparisonPageData["metadata"],
        entities: [
          { id: "n", name: "Norton 360", pros: ["Perfect 18/18 score"], cons: ["2-hour average support response"] },
        ] as unknown as ComparisonPageData["entities"],
      }),
      ["99.7%", "2-hour average"],
    );
    expect(hits.map((h) => h.section)).toEqual(["meta description", "Norton 360 con"]);
    expect(hits[0].excerpt).toContain("99.7%");
  });

  it("labels table cells with the entity name", () => {
    const hits = findRetiredClaims(
      page({
        entities: [{ id: "p", name: "Paramount+", pros: [], cons: [] }] as unknown as ComparisonPageData["entities"],
        attributes: [
          { id: "a", slug: "subs", name: "Subscribers", values: [{ entityId: "p", valueText: "55.9 million" }] },
        ] as unknown as ComparisonPageData["attributes"],
      }),
      ["55.9 million"],
    );
    expect(hits).toEqual([{ section: "table: Subscribers (Paramount+)", claim: "55.9 million", excerpt: "55.9 million" }]);
  });
});

describe("retiredClaims on overrides", () => {
  it("never appear in the override's own corrected text", () => {
    for (const [slug, o] of Object.entries(COMPARE_CONTENT_OVERRIDES)) {
      const claims = o.retiredClaims ?? [];
      if (claims.length === 0) continue;
      // Values only: prosCons keys are the old stored text being replaced.
      const corrected: Record<string, unknown> = { ...o };
      delete corrected.retiredClaims;
      delete corrected.sources;
      const text = stringValues(corrected).join("\n").toLowerCase();
      for (const claim of claims) {
        expect(text.includes(claim.toLowerCase()), `${slug}: "${claim}"`).toBe(false);
      }
    }
  });

  it("clear the stale Norton vs McAfee pros once the override is applied", () => {
    const out = applyCompareContentOverride(
      "mcafee-vs-norton",
      page({
        entities: [
          {
            id: "n",
            name: "Norton 360",
            pros: ["99.7% malware detection rate (highest independent benchmark)"],
            cons: [],
          },
        ] as unknown as ComparisonPageData["entities"],
      }),
    );
    expect(findRetiredClaims(out, COMPARE_CONTENT_OVERRIDES["mcafee-vs-norton"].retiredClaims ?? [])).toEqual([]);
  });

  it("gives Peacock vs Paramount+ a short answer that picks for the reader", () => {
    const out = applyCompareContentOverride("paramount-vs-peacock", page({ shortAnswer: "stored" }));
    expect(out.shortAnswer).toMatch(/^Choose Peacock for /);
    expect(out.shortAnswer).toContain("82.2 million");
    expect(out.shortAnswer).not.toMatch(/dependent on/);
  });
});
