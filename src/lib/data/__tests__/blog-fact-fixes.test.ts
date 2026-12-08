import { describe, expect, it } from "vitest";
import { applyBlogFanout, BLOG_FANOUT, blogExcerptFix } from "@/lib/data/blog-fanout-qa";
import { BLOG_FIXES_2026_11, BLOG_FIXES_2026_11_META } from "@/lib/data/blog-fact-fixes-2026-11";
import { getBlogSchemaExtras } from "@/lib/data/blog-schema-extras";
import { findRepoBlogOverride } from "@/lib/data/nba-season-preview-blog";

describe("BLOG_FIXES_2026_11", () => {
  it("is merged into BLOG_FANOUT, cites sources and has no HTML entities", () => {
    for (const [slug, fix] of Object.entries(BLOG_FIXES_2026_11)) {
      expect(BLOG_FANOUT[slug], slug).toBe(fix);
      expect(fix.sources?.length ?? 0, slug).toBeGreaterThan(0);
      const rendered = JSON.stringify({ faqs: fix.faqs, to: fix.corrections?.map(([, to]) => to), excerpt: fix.excerpt });
      expect(rendered, slug).not.toMatch(/&(amp|lt|gt|quot);/);
      expect(rendered, slug).not.toMatch(/\b2027\b/);
    }
  });

  it("emits FAQPage markup that mirrors the visible Quick answers", () => {
    for (const [slug, fix] of Object.entries(BLOG_FIXES_2026_11)) {
      // Repo rewrites (Dec 2026) render their own FAQ section instead.
      if (findRepoBlogOverride(slug)) continue;
      expect(getBlogSchemaExtras(slug)?.faqs, slug).toEqual(fix.faqs);
    }
  });

  it("applies corrections and inserts Quick answers before the first H2", () => {
    const md = "Intro.\n\n## Limits\n\n- **Daily limit**: Up to $2,500 per day\n";
    const out = applyBlogFanout("does-wells-fargo-have-zelle-in-2026-guide", md);
    expect(out).toContain("$3,500 in a rolling 24-hour period");
    expect(out).not.toContain("$2,500 per day");
    expect(out.indexOf("## Quick answers: Wells Fargo and Zelle")).toBeLessThan(out.indexOf("## Limits"));
  });

  it("overrides stale excerpts and keeps meta lengths in range", () => {
    expect(blogExcerptFix("does-home-depot-take-apple-pay")).toMatch(/October 2024/);
    expect(blogExcerptFix("no-such-post")).toBeUndefined();
    for (const [slug, meta] of Object.entries(BLOG_FIXES_2026_11_META)) {
      expect(meta.title.length, slug).toBeLessThanOrEqual(60);
      expect(meta.description.length, slug).toBeLessThanOrEqual(160);
    }
  });
});
