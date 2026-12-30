import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// Dec 24, 2026: category, subcategory and entity pages showed star ratings and
// review counts made up from the page's slug, and the reviews service served
// hard-coded stand-in ratings whenever the review tables were unavailable.
// Ratings may only come from stored reviews.
const read = (p: string) => readFileSync(path.resolve(process.cwd(), p), "utf8");

const PAGES = [
  "src/app/category/[slug]/page.tsx",
  "src/app/category/[slug]/[subcategory]/page.tsx",
  "src/app/entity/[slug]/page.tsx",
];

describe("no generated ratings", () => {
  it("pages do not derive ratings or review counts from a slug", () => {
    for (const p of PAGES) {
      const src = read(p);
      expect(src, p).not.toMatch(/getComparisonRating|getEntityRating|getReviewCount/);
      expect(src, p).not.toMatch(/StarRating/);
      expect(src, p).not.toMatch(/aggregateRatingSchema/);
    }
  });

  it("category filters offer no rating sort or star filter", () => {
    const src = read("src/components/ui/CategoryFilters.tsx");
    expect(src).not.toMatch(/Highest Rated|Stars<\/option>|RatingFilter/);
  });

  it("the review service has no stand-in ratings", () => {
    const src = read("src/lib/services/review-service.ts");
    expect(src).not.toMatch(/MOCK_|averageRating: \d/);
  });
});
