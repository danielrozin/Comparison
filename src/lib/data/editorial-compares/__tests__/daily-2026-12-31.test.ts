import { describe, expect, it } from "vitest";
import { expectRoo224Page } from "./roo224-page-checks";
import { findRepoBlogArticle } from "@/lib/data/nba-season-preview-blog";
import { HBO_PARAMOUNT_BUNDLE_BLOG_SLUG } from "@/lib/data/hbo-max-paramount-plus-bundle-blog";
import { getBlogSchemaExtras } from "@/lib/data/blog-schema-extras";
import { THIN_COMPARE_NOINDEX_SLUGS } from "@/lib/seo/thin-compare-noindex";
import { getSharedNamePicture } from "@/lib/data/shared-name-pictures";
import { ENTITY_CONTENT } from "@/lib/data/entity-content";
import { HUB_CONFIG } from "@/lib/data/hubs";

/** Daily build, 31 December 2026: HBO Max vs Paramount+ and its bundle post, two hidden pages rebuilt. */
const UPDATED = "2026-12-31T00:00:00Z";
const STREAMING_HOSTS = /^https:\/\/(help\.hbomax\.com|www\.hbomax\.com|hbomax\.com|www\.paramountplus\.com|ir\.paramount\.com|www\.techradar\.com)\//;
const MATTRESS_HOSTS = /^https:\/\/(www\.nectarsleep\.com|purple\.com)\//;
const EDUCATION_HOSTS =
  /^https:\/\/(www\.bls\.gov|www\.census\.gov|research\.collegeboard\.org|nces\.ed\.gov|fsapartners\.ed\.gov|www\.federalregister\.gov|octae\.ed\.gov)\//;

describe("Daily build (Dec 31 2026)", () => {
  it("adds HBO Max vs Paramount+ with both services' prices and the planned 2027 bundle", () => {
    const page = expectRoo224Page("hbo-max-vs-paramount-plus", {
      category: "entertainment",
      updatedAt: UPDATED,
      related: ["hbo-max-vs-peacock", "hulu-vs-paramount-plus", "hbo-max-vs-netflix"],
      sourceHosts: STREAMING_HOSTS,
      facts: ["$10.99", "$18.49", "$22.99", "$8.99", "$13.99", "$19.98", "October 6, 2026", "early 2027", "$5.49"],
    });
    expect(page.metadata.publishedAt).toBe(UPDATED);
    expect(HUB_CONFIG["streaming-services"].comparisonSlugs).toContain("hbo-max-vs-paramount-plus");
  });

  it("rebuilds Nectar vs Purple from the makers' own pages, with no star ratings, and unhides it", () => {
    const page = expectRoo224Page("nectar-vs-purple", {
      category: "products",
      updatedAt: UPDATED,
      related: ["casper-vs-purple"],
      sourceHosts: MATTRESS_HOSTS,
      facts: ["$699", "$1,199", "$1,599", "365 nights", "21 nights", "GelFlex Grid", "$2,299"],
    });
    expect(page.metadata.publishedAt).toBe("2026-04-26T07:07:22.271Z");
    expect(THIN_COMPARE_NOINDEX_SLUGS.has("nectar-vs-purple")).toBe(false);
    const text = JSON.stringify(page);
    for (const stale of ["4.6/5", "4.7/5", "12,000+ reviews", "$599", "6.5/10", "(2025)"]) expect(text).not.toContain(stale);
  });

  it("rebuilds Certificate vs Degree from federal and College Board figures and unhides it", () => {
    const page = expectRoo224Page("certificate-vs-degree", {
      category: "education",
      updatedAt: UPDATED,
      related: ["associate-degree-vs-bachelors-degree", "degree-vs-diploma"],
      sourceHosts: EDUCATION_HOSTS,
      facts: ["$966", "$1,135", "$1,578", "2.8%", "4.3%", "$4,210", "$12,290", "16.4%", "150 to 599"],
    });
    expect(page.metadata.publishedAt).toBe("2026-08-30T13:53:28.574Z");
    expect(THIN_COMPARE_NOINDEX_SLUGS.has("certificate-vs-degree")).toBe(false);
    const text = JSON.stringify(page);
    for (const stale of ["95% of employers", "70% of employers", "25-35%", "$10,000-$50,000"]) expect(text).not.toContain(stale);
  });

  it("gives the four rebuilt sides letter tiles", () => {
    for (const name of ["Nectar Classic Memory Foam Mattress", "Purple Mattress", "Certificate (Professional/Technical)", "Degree (Associate's or Bachelor's)"]) {
      expect(getSharedNamePicture(name)).toBeNull();
    }
  });

  it("publishes the bundle post, linked to the new comparison, with its FAQs in schema", () => {
    const article = findRepoBlogArticle(HBO_PARAMOUNT_BUNDLE_BLOG_SLUG)!;
    expect(article).toBeTruthy();
    expect(article.slug).not.toMatch(/20\d\d/);
    expect(article.metaTitle.length).toBeLessThanOrEqual(60);
    expect(article.metaDescription!.length).toBeLessThanOrEqual(160);
    expect(article.excerpt.length).toBeLessThanOrEqual(160);
    expect(article.content).toContain("/compare/hbo-max-vs-paramount-plus");
    for (const fact of ["October 6, 2026", "early 2027", "$19.98", "$32.48"]) expect(article.content).toContain(fact);
    const faqs = getBlogSchemaExtras(HBO_PARAMOUNT_BUNDLE_BLOG_SLUG)!.faqs!;
    expect(faqs.length).toBe(5);
    for (const f of faqs) expect(article.content).toContain(f.question);
  });

  it("names Skydance as the owner on the HBO Max and Paramount+ profiles", () => {
    const hbo = JSON.stringify(ENTITY_CONTENT["hbo-max"]);
    const paramount = JSON.stringify(ENTITY_CONTENT["paramount-plus"]);
    for (const text of [hbo, paramount]) {
      expect(text).toContain("October 6, 2026");
      expect(text).toContain("early 2027");
    }
    expect(paramount).not.toContain("Paramount Global");
    expect(paramount).not.toContain("67 million");
    expect(hbo).not.toContain("97 million");
    expect(hbo).not.toContain("same-day theatrical");
  });
});
