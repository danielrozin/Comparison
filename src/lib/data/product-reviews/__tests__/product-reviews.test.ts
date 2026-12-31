import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { UX_PROFILES } from "@/lib/data/ux-reviews";
import { UX_PAIRS } from "@/lib/data/ux-reviews/pairs";
import { getProductReview, listReviewedProducts, MIN_COMPARISONS, PRODUCT_REVIEWS } from "..";
import { groupBySlug, OTHER_GROUP } from "../groups";
import { hasProductReview, REVIEWED_PRODUCTS } from "../slugs";

const ROOT = process.cwd();
const each = PRODUCT_REVIEWS.map((r) => [r.slug, r] as const);

describe("which products have a page", () => {
  it("every review has a page, and slugs.ts lists the same products", () => {
    const pages = listReviewedProducts().withPage.map((p) => p.review.slug);
    expect(pages).toEqual(PRODUCT_REVIEWS.map((r) => r.slug));
    expect([...REVIEWED_PRODUCTS]).toEqual(pages);
    expect(hasProductReview("wix")).toBe(true);
  });

  it("no page for a product without a review, an unknown one or an object's own keys", () => {
    for (const slug of ["zoom", "iphone-16", "constructor", ""]) {
      expect(getProductReview(slug)).toBeNull();
      expect(hasProductReview(slug)).toBe(false);
    }
  });

  it("every other product with a comparison is listed once, with a comparison to link to", () => {
    const { withPage, inComparisons } = listReviewedProducts();
    const slugs = [...withPage.map((p) => p.review.slug), ...inComparisons.map((c) => c.slug)];
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const c of inComparisons) expect(c.comparisons.length).toBeGreaterThan(0);
    expect(slugs.length).toBeLessThanOrEqual(UX_PROFILES.length);
  });

  it("groups keep every item, and a product nobody has filed yet still shows", () => {
    const { withPage, inComparisons } = listReviewedProducts();
    const items = [...withPage.map((p) => ({ slug: p.review.slug })), ...inComparisons, { slug: "brand-new-product" }];
    const groups = groupBySlug(items);
    expect(groups.flatMap((g) => g.items)).toHaveLength(items.length);
    expect(groups.at(-1)).toEqual({ name: OTHER_GROUP, items: [{ slug: "brand-new-product" }] });
  });
});

describe.each(each)("review of %s", (slug, review) => {
  it("is compared with at least two products, and names only comparisons that exist", () => {
    const page = getProductReview(slug)!;
    expect(page.comparisons.length).toBeGreaterThanOrEqual(MIN_COMPARISONS);
    const listed = page.comparisons.map((c) => c.slug);
    for (const key of Object.keys(review.versus)) expect(listed).toContain(key);
    for (const c of page.comparisons) expect(UX_PAIRS[c.slug]).toBeDefined();
  });

  it("has a source behind every point and the plans, all https", () => {
    for (const keys of [review.plansSources, ...review.beforeYouStart.map((p) => p.sources)]) {
      expect(keys.length).toBeGreaterThan(0);
      for (const key of keys) expect(review.sources[key], key).toBeDefined();
    }
    for (const source of Object.values(review.sources)) expect(source.url).toMatch(/^https:\/\//);
  });

  it("says more than the section on its comparisons", () => {
    const { profile } = getProductReview(slug)!;
    expect(review.goodFit.length).toBeGreaterThanOrEqual(3);
    expect(review.lookElsewhere.length).toBeGreaterThanOrEqual(3);
    expect(review.beforeYouStart.length).toBeGreaterThanOrEqual(3);
    const section = JSON.stringify(profile.notes);
    for (const point of review.beforeYouStart) expect(section).not.toContain(point.text);
    for (const [key, line] of Object.entries(review.versus)) expect(line).not.toBe(UX_PAIRS[key].summary);
  });

  it("prints no score, and its dates are plain days that don't run backwards", () => {
    const text = JSON.stringify([review.verdict, review.goodFit, review.lookElsewhere, review.beforeYouStart, review.versus]);
    expect(text).not.toMatch(/\b\d(\.\d)?\s*(\/|out of)\s*(5|10)\b|\bstars?\b/i);
    for (const day of [review.checkedOn, review.publishedAt, review.updatedAt]) expect(day).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(review.updatedAt >= review.publishedAt).toBe(true);
    expect(review.metaDescription.length).toBeLessThanOrEqual(160);
  });

  // A price lives here and on the comparisons. When one side is corrected and the
  // other is not, this fails and names the price.
  it("gives no plan price that its comparisons don't give", () => {
    const facts = comparisonText(getProductReview(slug)!.comparisons.map((c) => c.slug));
    for (const plan of review.plans) {
      const amount = plan.price.match(/\$[\d,.]*\d/)?.[0];
      if (!amount || amount === "$0") continue;
      // The plan's own name has to stand near the price, so a rival's $29 doesn't count.
      const price = `${amount.replace(/[$.]/g, "\\$&")}(?!\\d|[.,]\\d)`;
      const name = `\\b${plan.name.split(" ").at(-1)!.replace(/\W/g, "\\$&")}`;
      const found = new RegExp(`${name}[^\\n$]{0,60}${price}|${price}[^\\n$"]{0,40}${name}`).test(facts);
      expect(found, `${plan.name} ${plan.price}`).toBe(true);
    }
  });
});

/** The files that hold the facts of these comparisons. */
function comparisonText(slugs: string[]): string {
  const dirs = ["src/lib/data/compare-software-facts", "src/lib/data/editorial-compares"];
  const shared = ["monday-cluster.ts", "hostinger-facts.ts"].map((f) => path.join(dirs[1], f));
  const own = dirs.flatMap((dir) =>
    readdirSync(path.join(ROOT, dir))
      .filter((f) => slugs.includes(f.replace(/\.ts$/, "")))
      .map((f) => path.join(dir, f)),
  );
  return [...own, ...shared].map((f) => readFileSync(path.join(ROOT, f), "utf8")).join("\n");
}
