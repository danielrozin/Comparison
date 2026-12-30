import { describe, expect, it } from "vitest";
import { expectRoo224Page } from "./roo224-page-checks";
import { HUB_CONFIG } from "@/lib/data/hubs";
import { SOFTWARE_SUBCATEGORIES } from "@/lib/utils/constants";
import { getEditorialComparison } from "../index";

/** Website builders and AI app builders, 24 December 2026: five no-winner compares and two hubs. */
const UPDATED = "2026-12-24T00:00:00Z";
const HOSTS =
  /^https:\/\/(www\.hostinger\.com|www\.wix\.com|www\.squarespace\.com|support\.squarespace\.com|www\.shopify\.com|lovable\.dev|docs\.lovable\.dev|base44\.com)\//;

const PAGES: { slug: string; related: string[]; facts: string[] }[] = [
  { slug: "hostinger-vs-wix", related: ["hostinger-vs-squarespace", "hostinger-vs-shopify", "hostinger-vs-lovable"], facts: ["$143.52", "$204", "$348", "$59.88", "500 MB"] },
  { slug: "hostinger-vs-squarespace", related: ["hostinger-vs-wix", "hostinger-vs-shopify"], facts: ["$228", "$143.52", "7%", "2%", "14-day trial"] },
  { slug: "hostinger-vs-shopify", related: ["shopify-vs-woocommerce", "hostinger-vs-wix", "hostinger-vs-squarespace"], facts: ["$59.88", "$348", "$203.88", "$1.99", "0.6%"] },
  { slug: "hostinger-vs-lovable", related: ["base44-vs-lovable", "hostinger-vs-wix"], facts: ["$25 a month", "$2.99", "Horizons", "250", "Git"] },
  { slug: "base44-vs-lovable", related: ["hostinger-vs-lovable"], facts: ["$20 a month", "$25", "2,000", "GitHub", "Hostinger"] },
];

describe("website builder and AI app builder compares (Dec 2026)", () => {
  for (const page of PAGES) {
    it(page.slug, () => {
      expectRoo224Page(page.slug, { category: "software", updatedAt: UPDATED, related: page.related, sourceHosts: HOSTS, facts: page.facts });
    });
  }

  it("keeps the totals consistent with the monthly prices", () => {
    const cents = (n: number) => Math.round(n * 100);
    expect(cents(2.99 * 48)).toBe(14352);
    expect(cents(4.99 * 12)).toBe(5988);
    expect(cents(16.99 * 12)).toBe(20388);
    expect(17 * 12).toBe(204);
    expect(19 * 12).toBe(228);
    expect(29 * 12).toBe(348);
    expect(16 * 12).toBe(192);
  });

  it("lists every page on a hub, and Hostinger on both hubs", () => {
    const builders = HUB_CONFIG["website-builders"].comparisonSlugs;
    const apps = HUB_CONFIG["ai-app-builders"].comparisonSlugs;
    for (const { slug } of PAGES) expect([...builders, ...apps], slug).toContain(slug);
    for (const list of [builders, apps]) {
      expect(list.some((s) => s.includes("hostinger"))).toBe(true);
      for (const slug of list) expect(getEditorialComparison(slug), slug).toBeTruthy();
    }
    const ai = SOFTWARE_SUBCATEGORIES.find((s) => s.slug === "ai-tools")!;
    expect(ai.keywords).toEqual(expect.arrayContaining(["lovable", "base44"]));
  });

  it("puts no tracking link in the page data", () => {
    for (const { slug } of PAGES) {
      expect(JSON.stringify(getEditorialComparison(slug))).not.toMatch(/aff_id|affiliate|utm_|[?&]ref=/i);
    }
  });
});
