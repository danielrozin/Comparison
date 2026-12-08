import { describe, expect, it } from "vitest";
import { findRepoBlogArticle, findRepoBlogOverride } from "@/lib/data/nba-season-preview-blog";
import { getBlogSchemaExtras } from "@/lib/data/blog-schema-extras";
import { isNoindexBlogSlug } from "@/lib/redirects/blog-noindex";

const SLUGS = [
  "best-streaming-services-of-2026-top-picks-for-movies-tv-sports",
  "best-food-delivery-apps-2026-a-complete-comparison",
  "is-chase-owned-by-capital-one-the-relationship-explained",
  "marcus-goldman-sachs-hysa-rate-2026",
  "is-wayfair-furniture-better-than-ikea-honest-comparison",
  "best-robot-vacuums-2026-roomba-vs-roborock-vs-dyson-compared",
  "normal-blood-pressure",
  "home-depot-credit-card",
  "consumer-price-check-december-2026",
];

describe("Dec 2026 keeper rewrites", () => {
  it.each(SLUGS)("%s is served from the repo with matching FAQ markup", (slug) => {
    const a = findRepoBlogOverride(slug) ?? findRepoBlogArticle(slug);
    expect(a).not.toBeNull();
    const md = a!.content;
    expect(md.startsWith("**Updated Dec 2026.**")).toBe(true);
    expect(md).toMatch(/^## Sources$/m);
    expect(md).toMatch(/^\|.*\|$/m); // at least one table
    const faqs = getBlogSchemaExtras(slug)?.faqs ?? [];
    expect(faqs.length).toBeGreaterThanOrEqual(4);
    for (const f of faqs) {
      expect(md).toContain(`### ${f.question}`);
      expect(md).toContain(f.answer);
    }
    expect(isNoindexBlogSlug(slug)).toBe(false);
    expect(a!.metaTitle!.length).toBeLessThanOrEqual(48);
  });
});
