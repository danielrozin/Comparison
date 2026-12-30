import { describe, expect, it } from "vitest";
import { findRepoBlogArticle, findRepoBlogOverride } from "@/lib/data/nba-season-preview-blog";
import { MACBOOK_PRO_THICKNESS_ARTICLE, MACBOOK_PRO_THICKNESS_BLOG_SLUG, MACBOOK_PRO_THICKNESS_FAQS } from "@/lib/data/macbook-pro-thickness-blog";
import { getBlogSchemaExtras } from "@/lib/data/blog-schema-extras";
import { isRedirectedCompareSlug } from "@/lib/redirects/compare-redirects";

const BANNED =
  /this page|the page|this article|according to|our sources|sources say|reviewed by|human review|checked|fetch|Source note|Drafted with AI|Daniel Rozin|(?:^|\n)Sources:/i;

describe("macbook-pro-thickness-blog override", () => {
  it("is served from the repo ahead of the DB row", () => {
    expect(findRepoBlogArticle(MACBOOK_PRO_THICKNESS_BLOG_SLUG)).toBe(MACBOOK_PRO_THICKNESS_ARTICLE);
    expect(findRepoBlogOverride(MACBOOK_PRO_THICKNESS_BLOG_SLUG)).toBe(MACBOOK_PRO_THICKNESS_ARTICLE);
    expect(MACBOOK_PRO_THICKNESS_ARTICLE.metaDescription.length).toBeLessThanOrEqual(160);
    expect(MACBOOK_PRO_THICKNESS_ARTICLE.publishedAt).toBe("2026-05-08T06:06:51.052Z");
    expect(MACBOOK_PRO_THICKNESS_ARTICLE.updatedAt).toBe("2026-12-28T00:00:00Z");
  });

  it("leads with the answer, leaves labels to the template, and avoids source-talk", () => {
    const text = MACBOOK_PRO_THICKNESS_ARTICLE.content;
    expect(text.startsWith("**Updated Dec 2026.**")).toBe(true);
    expect(text).not.toMatch(BANNED);
    expect(text).not.toMatch(/^# /m);
    expect(text).toContain("## Sources");
  });

  it("links a live compare page in the body", () => {
    expect(MACBOOK_PRO_THICKNESS_ARTICLE.content).toContain("(/compare/macbook-pro-14-vs-macbook-pro-16)");
    expect(isRedirectedCompareSlug("macbook-pro-14-vs-macbook-pro-16")).toBe(false);
  });

  it("puts every FAQ in the schema extras and in the visible FAQ section", () => {
    expect(getBlogSchemaExtras(MACBOOK_PRO_THICKNESS_BLOG_SLUG)?.faqs).toBe(MACBOOK_PRO_THICKNESS_FAQS);
    for (const faq of MACBOOK_PRO_THICKNESS_FAQS) {
      expect(MACBOOK_PRO_THICKNESS_ARTICLE.content).toContain(`### ${faq.question}`);
      expect(MACBOOK_PRO_THICKNESS_ARTICLE.content).toContain(faq.answer);
    }
  });

  it("gives Apple's thickness per size instead of one 0.61-inch figure", () => {
    const text = MACBOOK_PRO_THICKNESS_ARTICLE.content;
    expect(text).toContain("| 16-inch MacBook Pro (M5 Pro or M5 Max, 2026) | 0.66 in (1.68 cm) |");
    expect(text).toContain("| 16-inch MacBook Pro (M4 Pro or M4 Max, 2024) | 0.66 in (1.68 cm) |");
    expect(text).toContain("0.59 in (1.50 cm)");
    expect(text).toContain("0.63 in (1.60 cm)");
    expect(text).not.toMatch(/15\.5 ?mm|50 to 400|Dell XPS|ThinkPad|Yoga Pro/);
    expect(MACBOOK_PRO_THICKNESS_ARTICLE.metaDescription).toContain("0.66 in");
    expect(MACBOOK_PRO_THICKNESS_ARTICLE.metaTitle).not.toMatch(/all 0\.61/i);
  });
});
