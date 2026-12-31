import { describe, expect, it } from "vitest";
import { FRESHNESS_2027_01 } from "@/lib/data/compare-freshness-2027-01";
import {
  applyCompareContentOverride,
  COMPARE_CONTENT_OVERRIDES,
} from "@/lib/data/compare-content-overrides";
import { SOFTWARE_FACTS } from "@/lib/data/compare-software-facts";
import { mergeCompareOverride } from "@/lib/data/merge-compare-override";
import type { ComparisonPageData } from "@/types";

function row(overrides: Partial<ComparisonPageData>): ComparisonPageData {
  return {
    shortAnswer: "stored short answer",
    verdict: "stored verdict",
    keyDifferences: [],
    attributes: [],
    entities: [],
    faqs: [],
    ...overrides,
  } as unknown as ComparisonPageData;
}

describe("applyCompareContentOverride", () => {
  it("puts a value added for the middle product in its own column, and renames the row", () => {
    const entity = (id: string, name: string) => ({ id, name, slug: id, pros: [], cons: [] });
    const value = (entityId: string, valueText: string) => ({ entityId, valueText, valueNumber: null, valueBoolean: null });
    const out = applyCompareContentOverride(
      "figma-vs-sketch-vs-adobe-xd",
      row({
        entities: [entity("f", "Figma"), entity("s", "Sketch"), entity("x", "Adobe XD")] as never,
        attributes: [
          {
            id: "1",
            slug: "monthly-subscription-standard-plan-",
            name: "Monthly Subscription (Standard Plan)",
            values: [value("f", "$12/month"), value("x", "$9.99/month")],
          },
        ] as never,
      }),
    );
    expect(out.attributes[0].name).toBe("Price");
    expect(out.attributes[0].values.map((v) => v.entityId)).toEqual(["f", "s", "x"]);
    expect(out.attributes[0].values[1].valueText).toContain("Mac-only license");
  });

  it("leaves slugs without an override untouched", () => {
    const input = row({});
    expect(applyCompareContentOverride("no-such-slug", input)).toBe(input);
  });

  it("replaces a wrong short answer and verdict, and fixes swapped key differences", () => {
    const out = applyCompareContentOverride(
      "youtube-music-vs-amazon-music",
      row({
        keyDifferences: [
          {
            label: "Maximum Audio Bitrate",
            entityAValue: "256 kbps (AAC codec)",
            entityBValue: "256 kbps (lossless available for Music Unlimited)",
            winner: "b",
          },
        ] as ComparisonPageData["keyDifferences"],
      }),
    );
    expect(out.shortAnswer).toMatch(/^Amazon Music Unlimited and YouTube Music Premium/);
    expect(out.verdict).toMatch(/lossless/);
    expect(out.keyDifferences[0].entityBValue).toMatch(/Ultra HD/);
    expect(out.faqs[0].question).toBe("Is Amazon Music Unlimited cheaper than YouTube Music?");
  });

  it("drops duplicate rows by slug but keeps the row to show when only brackets differ", () => {
    // The VPN page that first needed this moved to an editorial page (Dec 21 2026),
    // so the rule is checked on a test-only override.
    const slug = "test-drop-by-slug";
    COMPARE_CONTENT_OVERRIDES[slug] = {
      dropAttributeSlugs: ["monthly-price-best-plan-", "starting-monthly-price"],
      attributes: {
        "monthly-price-annual-plan-": {
          Surfshark: { valueText: "$2.99", valueNumber: 2.99 },
          NordVPN: { valueText: "$4.99", valueNumber: 4.99 },
        },
      },
    };
    const entities = [
      { id: "s", name: "Surfshark" },
      { id: "n", name: "NordVPN" },
    ];
    const attr = (attrSlug: string, name: string) => ({
      slug: attrSlug,
      name,
      values: [
        { entityId: "s", valueText: "$2.19", valueNumber: 2.19 },
        { entityId: "n", valueText: "$3.99", valueNumber: 3.99 },
      ],
    });
    try {
      const out = applyCompareContentOverride(
        slug,
        row({
          entities,
          attributes: [
            attr("monthly-price-annual-plan-", "Monthly Price (Annual Plan)"),
            attr("monthly-price-best-plan-", "Monthly Price (Best Plan)"),
            attr("starting-monthly-price", "Starting Monthly Price"),
            attr("starting-monthly-price-2-year-plan-", "Starting Monthly Price (2-year plan)"),
          ],
        } as unknown as Partial<ComparisonPageData>),
      );
      expect(out.attributes.map((a) => a.slug)).toEqual([
        "monthly-price-annual-plan-",
        "starting-monthly-price-2-year-plan-",
      ]);
      expect(out.attributes[0].values.map((v) => v.valueText)).toEqual(["$2.99", "$4.99"]);
    } finally {
      delete COMPARE_CONTENT_OVERRIDES[slug];
    }
  });

  it("keeps the stored short answer when the override does not set one", () => {
    const out = applyCompareContentOverride("steam-vs-ea-app", row({}));
    expect(out.shortAnswer).toBe("stored short answer");
    expect(out.verdict).not.toMatch(/60-day/);
  });

  it("replaces stale passages in the stored analysis and leaves the rest", () => {
    const stored =
      "Intro.\n\nPricing is closely matched: Disney+ with ads costs $7.99/month; without ads $13.99/month. Paramount+ Essential (with ads) is $5.99/month; with SHOWTIME $11.99/month. At comparable tiers, Disney+ is slightly more expensive, which is defensible given the demonstrated strength of its exclusive IP. The Disney Bundle (Disney+, Hulu, ESPN+) at $15.99-25.99/month is the most compelling multi-service deal in streaming for US customers who want breadth.\n\nOutro.";
    const out = applyCompareContentOverride("disney-plus-vs-paramount-plus", row({ expertAnalysis: stored }));
    expect(out.expertAnalysis).toMatch(/^Intro\./);
    expect(out.expertAnalysis).toMatch(/Outro\.$/);
    expect(out.expertAnalysis).toContain("$21.49");
    expect(out.expertAnalysis).not.toContain("$5.99");
    expect(out.shortAnswer).toMatch(/^Paramount\+ is cheaper/);
  });

  it("leaves the analysis alone when an override has no passage for it", () => {
    const out = applyCompareContentOverride("youtube-music-vs-amazon-music", row({ expertAnalysis: "stored analysis" }));
    expect(out.expertAnalysis).toBe("stored analysis");
  });

  it("opens every fan-out answer with a sentence AI Mode can quote (≤160 chars)", () => {
    for (const [slug, o] of Object.entries(COMPARE_CONTENT_OVERRIDES)) {
      for (const faq of o.fanoutFaqs ?? []) {
        const first = faq.answer.split(/(?<=\.)\s/)[0];
        expect(first.length, `${slug}: ${faq.question}`).toBeLessThanOrEqual(160);
      }
    }
  });
});

describe("FACT_FIXES_2026_11", () => {
  it("is merged into the overrides, cites sources and has no HTML entities", async () => {
    const { FACT_FIXES_2026_11 } = await import("@/lib/data/compare-fact-fixes-2026-11");
    for (const [slug, fix] of Object.entries(FACT_FIXES_2026_11)) {
      if (slug in SOFTWARE_FACTS) {
        // Layered with the facts corrected beside the user experience section:
        // the newer file wins, and this round's other corrections stay under it.
        const earlier = slug in FRESHNESS_2027_01 ? mergeCompareOverride(fix, FRESHNESS_2027_01[slug]) : fix;
        expect(COMPARE_CONTENT_OVERRIDES[slug], slug).toEqual(mergeCompareOverride(earlier, SOFTWARE_FACTS[slug]));
        expect(COMPARE_CONTENT_OVERRIDES[slug].checkedOn, slug).toBe(SOFTWARE_FACTS[slug].checkedOn);
      } else if (slug in FRESHNESS_2027_01) {
        // Layered with the January 2027 round: still carries this round's corrections.
        expect(COMPARE_CONTENT_OVERRIDES[slug].checkedOn, slug).toBe(FRESHNESS_2027_01[slug].checkedOn);
      } else {
        expect(COMPARE_CONTENT_OVERRIDES[slug], slug).toBe(fix);
      }
      expect(fix.sources?.length ?? 0, slug).toBeGreaterThan(0);
      expect(JSON.stringify(fix), slug).not.toMatch(/&(amp|gt|lt|quot);/);
      for (const kd of Object.values(fix.keyDifferences ?? {})) {
        if (kd.winner) expect(["a", "b", "tie"]).toContain(kd.winner);
      }
    }
  });
});
