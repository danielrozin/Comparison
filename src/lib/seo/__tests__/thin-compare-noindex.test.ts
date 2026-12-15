import { describe, expect, it } from "vitest";
import { isEditorialCompareSlug } from "@/lib/data/editorial-compares";
import { isThinCompareNoindex, THIN_COMPARE_NOINDEX_SLUGS } from "@/lib/seo/thin-compare-noindex";

// Top compare pages in the 2026-12-13 Search Console baseline: never hidden.
const SEARCH_CONSOLE_TOP_PAGES = [
  "mike-tyson-vs-muhammad-ali",
  "disney-plus-vs-paramount-plus",
  "paramount-vs-peacock",
  "netflix-vs-youtube-premium",
];

describe("thin compare noindex list", () => {
  it("matches listed slugs only", () => {
    expect(isThinCompareNoindex("ozempic-vs-wegovy")).toBe(true);
    expect(isThinCompareNoindex("paramount-vs-peacock")).toBe(false);
    expect(isThinCompareNoindex("")).toBe(false);
    expect(isThinCompareNoindex(undefined)).toBe(false);
  });

  it("never hides a page that has our own editorial content", () => {
    const clashes = [...THIN_COMPARE_NOINDEX_SLUGS].filter((slug) => isEditorialCompareSlug(slug));
    expect(clashes).toEqual([]);
  });

  it("never hides a top Search Console page", () => {
    for (const slug of SEARCH_CONSOLE_TOP_PAGES) {
      expect(THIN_COMPARE_NOINDEX_SLUGS.has(slug)).toBe(false);
    }
  });

  it("holds clean, unique slugs", () => {
    for (const slug of THIN_COMPARE_NOINDEX_SLUGS) {
      expect(slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*-vs-[a-z0-9]+(?:-[a-z0-9]+)*$/);
    }
    expect(THIN_COMPARE_NOINDEX_SLUGS.size).toBeGreaterThan(150);
  });
});
