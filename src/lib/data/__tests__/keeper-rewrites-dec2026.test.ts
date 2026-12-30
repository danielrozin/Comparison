import { describe, expect, it } from "vitest";
import { findRepoBlogArticle, findRepoBlogOverride } from "@/lib/data/nba-season-preview-blog";
import { getBlogSchemaExtras } from "@/lib/data/blog-schema-extras";
import { isNoindexBlogSlug } from "@/lib/redirects/blog-noindex";

const SLUGS = [
  "best-streaming-services-of-2026-top-picks-for-movies-tv-sports",
  "disney-plus-vs-peacock-2026-which-streaming-service-is-worth-it",
  "best-food-delivery-apps-2026-a-complete-comparison",
  "is-chase-owned-by-capital-one-the-relationship-explained",
  "marcus-goldman-sachs-hysa-rate-2026",
  "is-wayfair-furniture-better-than-ikea-honest-comparison",
  "best-robot-vacuums-2026-roomba-vs-roborock-vs-dyson-compared",
  "normal-blood-pressure",
  "home-depot-credit-card",
  "consumer-price-check-december-2026",
  // Batch 2 (Dec 9)
  "does-amex-have-zelle-in-2026-alternatives-explained",
  "best-live-tv-streaming-services-plans-for-spring-2026-complete-buyers-guide",
  "best-password-managers-2026-1password-vs-bitwarden-vs-lastpass",
  "doctor-vs-lawyer-2026-salary-worklife-balance-which-career",
  "best-ai-chatbots-2026",
  "best-crm-software-2026-hubspot-vs-salesforce-vs-pipedrive",
  "best-antivirus-software-2026-norton-vs-mcafee-vs-bitdefender",
  "mercedes-benz-alternatives-in-2026-best-luxury-cars-brands-to-consider",
  // Batch 3 (Dec 9)
  "cava-menu",
  "chick-fil-a-breakfast-menu",
  "does-wells-fargo-have-zelle-in-2026-guide",
  "best-keurig-pods-2026-ranked-flavor-value-compatibility",
  "does-target-accept-apple-pay",
  "does-walmart-take-apple-pay",
  // Old streaming prices, Dec 26
  "does-hulu-have-live-sports",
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
