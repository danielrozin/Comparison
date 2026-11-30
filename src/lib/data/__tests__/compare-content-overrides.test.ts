import { describe, expect, it } from "vitest";
import {
  applyCompareContentOverride,
  COMPARE_CONTENT_OVERRIDES,
} from "@/lib/data/compare-content-overrides";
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

  it("keeps the stored short answer when the override does not set one", () => {
    const out = applyCompareContentOverride("steam-vs-ea-app", row({}));
    expect(out.shortAnswer).toBe("stored short answer");
    expect(out.verdict).not.toMatch(/60-day/);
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
      expect(COMPARE_CONTENT_OVERRIDES[slug], slug).toBe(fix);
      expect(fix.sources?.length ?? 0, slug).toBeGreaterThan(0);
      expect(JSON.stringify(fix), slug).not.toMatch(/&(amp|gt|lt|quot);/);
      for (const kd of Object.values(fix.keyDifferences ?? {})) {
        if (kd.winner) expect(["a", "b", "tie"]).toContain(kd.winner);
      }
    }
  });
});
