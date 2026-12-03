import { describe, expect, it } from "vitest";
import { getFactCheck, listFactChecks, sourceDomain } from "@/lib/data/fact-check-log";
import { BLOG_REDIRECTS, isRedirectedBlogSlug } from "@/lib/redirects/blog-redirects";

describe("fact-check log", () => {
  it("lists every sourced compare and blog correction", () => {
    const entries = listFactChecks();
    expect(entries.filter((e) => e.kind === "compare").length).toBeGreaterThanOrEqual(12);
    expect(entries.filter((e) => e.kind === "blog").length).toBeGreaterThanOrEqual(12);
    for (const e of entries) {
      expect(e.sources.length).toBeGreaterThan(0);
      for (const s of e.sources) expect(s.url).toMatch(/^https?:\/\//);
      expect(e.title).not.toBe(e.slug);
    }
  });

  it("returns null for pages without sourced corrections", () => {
    expect(getFactCheck("compare", "not-a-real-page")).toBeNull();
    expect(getFactCheck("compare", "nfl-vs-nba-viewership")?.path).toBe("/compare/nfl-vs-nba-viewership");
  });

  it("formats source domains", () => {
    expect(sourceDomain("https://www.nfl.com/news/x")).toBe("nfl.com");
  });
});

describe("Dec 2026 same-intent blog consolidation", () => {
  it("never redirects to a slug that is itself redirected", () => {
    for (const r of BLOG_REDIRECTS) {
      const dest = r.destination.replace(/^\/blog\//, "");
      if (r.destination.startsWith("/blog/")) expect(isRedirectedBlogSlug(dest)).toBe(false);
    }
  });

  it("folds the MacBook Pro thickness cluster into one post", () => {
    expect(isRedirectedBlogSlug("macbook-pro-thickness-2024-2026-full-model-comparison")).toBe(true);
    expect(isRedirectedBlogSlug("macbook-pro-thickness-2024-2026-how-the-latest-models-compare")).toBe(false);
  });

  it("keeps fact-checked posts as survivors", () => {
    expect(isRedirectedBlogSlug("does-best-buy-price-match-amazon")).toBe(false);
    for (const e of listFactChecks().filter((x) => x.kind === "blog")) {
      expect(isRedirectedBlogSlug(e.slug)).toBe(false);
    }
  });

  it("has no duplicate sources", () => {
    const sources = BLOG_REDIRECTS.map((r) => r.source);
    expect(new Set(sources).size).toBe(sources.length);
  });
});
