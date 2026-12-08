import { describe, expect, it } from "vitest";
import { BLOG_NOINDEX_SLUGS, isNoindexBlogSlug } from "@/lib/redirects/blog-noindex";
import { BLOG_REDIRECTS } from "@/lib/redirects/blog-redirects";

describe("blog noindex list (Dec 2026 triage)", () => {
  it("hides the low-value batch", () => {
    expect(BLOG_NOINDEX_SLUGS.size).toBe(321);
    expect(isNoindexBlogSlug("best-protein-bars-in-2026-top-picks-for-every-diet-and-goal")).toBe(true);
  });

  it("never hides posts that earn traffic or were just published", () => {
    for (const slug of [
      "is-chase-owned-by-capital-one-the-relationship-explained",
      "macbook-pro-weight-2025-2026-complete-specs-comparison-guide",
      "best-vpn-services-2026-complete-comparison-guide",
      "cash-app-fees",
      "freetaxusa-vs-turbotax",
    ]) {
      expect(isNoindexBlogSlug(slug)).toBe(false);
    }
  });

  it("never points a redirect at a hidden post", () => {
    for (const r of BLOG_REDIRECTS) {
      if (r.destination.startsWith("/blog/")) {
        expect(isNoindexBlogSlug(r.destination.slice("/blog/".length))).toBe(false);
      }
    }
  });
});
