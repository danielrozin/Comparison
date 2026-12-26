import { describe, expect, it } from "vitest";
import { pageDateLine } from "@/lib/seo/content-dates";
import { promotedGoLiveDate } from "@/lib/seo/promoted-publish-date";
import { COMPARE_CONTENT_OVERRIDES, compareFactCheckDate } from "@/lib/data/compare-content-overrides";
import { comparisonPageSchema } from "@/lib/seo/schema";
import type { ComparisonPageData } from "@/types";

// Dec 26, 2026: the promote-provisional job made visitor-requested pages public
// but left their generation date as the publish date, so they read "updated"
// on the day they went live, with a CorrectionComment claiming a data update.

describe("pageDateLine", () => {
  it("reads Published when the page is unchanged since it went live", () => {
    expect(pageDateLine("2026-12-23T12:17:03.000Z", "2026-12-23T12:17:03.000Z")).toEqual({
      label: "Published",
      iso: "2026-12-23T12:17:03.000Z",
    });
  });
  it("reads Updated once the page changed a day or more after it went live", () => {
    expect(pageDateLine("2026-11-26T16:48:37.000Z", "2026-12-23T12:17:03.000Z")?.label).toBe("Updated");
  });
  it("falls back to Updated when no publish date is stored", () => {
    expect(pageDateLine(null, "2026-12-01T09:00:00.000Z")?.label).toBe("Updated");
  });
});

describe("promotedGoLiveDate", () => {
  const promoted = { attempts: 2, lastAttemptAt: "2026-12-23T12:17:03.000Z", lastReasons: [] };
  it("returns the promotion time for a page published on a recheck", () => {
    expect(
      promotedGoLiveDate({ status: "published", publishedAt: new Date("2026-11-26T16:48:37Z"), promotion: promoted }),
    ).toEqual(new Date("2026-12-23T12:17:03.000Z"));
  });
  it("leaves pages published on their first save, still hidden, or already dated", () => {
    expect(promotedGoLiveDate({ status: "published", publishedAt: null, promotion: { ...promoted, attempts: 0 } })).toBeNull();
    expect(promotedGoLiveDate({ status: "provisional", publishedAt: null, promotion: promoted })).toBeNull();
    expect(
      promotedGoLiveDate({ status: "published", publishedAt: null, promotion: { ...promoted, lastReasons: ["thin"] } }),
    ).toBeNull();
    expect(
      promotedGoLiveDate({ status: "published", publishedAt: new Date("2026-12-23T12:17:03Z"), promotion: promoted }),
    ).toBeNull();
  });
});

function page(slug: string, publishedAt: string, updatedAt: string): ComparisonPageData {
  return {
    slug,
    title: "A vs B",
    shortAnswer: "A is cheaper.",
    verdict: "A for most people.",
    keyDifferences: [],
    attributes: [],
    entities: [
      { id: "a", name: "A", slug: "a", shortDesc: "A", imageUrl: null, entityType: "product", pros: [], cons: [], bestFor: "" },
      { id: "b", name: "B", slug: "b", shortDesc: "B", imageUrl: null, entityType: "product", pros: [], cons: [], bestFor: "" },
    ],
    faqs: [],
    relatedComparisons: [],
    relatedBlogPosts: [],
    category: "technology",
    metadata: { metaTitle: "A vs B", metaDescription: "A vs B", publishedAt, updatedAt },
  } as unknown as ComparisonPageData;
}

function correctionOf(node: unknown): Record<string, unknown> | undefined {
  if (!node || typeof node !== "object") return undefined;
  if (Array.isArray(node)) {
    for (const item of node) {
      const found = correctionOf(item);
      if (found) return found;
    }
    return undefined;
  }
  const record = node as Record<string, unknown>;
  if (record["@type"] === "CorrectionComment") return record;
  for (const value of Object.values(record)) {
    const found = correctionOf(value);
    if (found) return found;
  }
  return undefined;
}

describe("CorrectionComment", () => {
  it("is not claimed from a stored update date alone", () => {
    const schemas = comparisonPageSchema(page("khabib-vs-mcgregor", "2026-11-26T16:48:37Z", "2026-12-23T12:17:03Z"));
    expect(correctionOf(schemas)).toBeUndefined();
  });

  it("is dated to the recorded fact check on a page that has one", () => {
    const slug = Object.keys(COMPARE_CONTENT_OVERRIDES).find((s) => compareFactCheckDate(s));
    expect(slug).toBeTruthy();
    const checked = compareFactCheckDate(slug!)!;
    const correction = correctionOf(comparisonPageSchema(page(slug!, "2026-06-01T00:00:00Z", "2026-12-01T09:00:00Z")));
    expect(correction?.["@type"]).toBe("CorrectionComment");
    expect(correction?.dateCreated).toBe(checked);
    expect(String(correction?.text)).toContain(checked);
    expect(String(correction?.text)).not.toContain("latest specifications");
  });
});
