import { describe, expect, it } from "vitest";
import { expectRoo224Page } from "./roo224-page-checks";
import { HUB_CONFIG } from "@/lib/data/hubs";
import { ENTITY_CONTENT } from "@/lib/data/entity-content";
import { COMPARE_REDIRECTS } from "@/lib/redirects/compare-redirects";
import { SOFTWARE_SUBCATEGORIES } from "@/lib/utils/constants";
import { getEditorialComparison } from "../index";

/** Web hosting and domains, 24 December 2026: six no-winner compares with Hostinger and two hubs. */
const UPDATED = "2026-12-31T00:00:00Z";
const HOSTS =
  /^https:\/\/(www\.hostinger\.com|www\.bluehost\.com|www\.godaddy\.com|world\.siteground\.com|www\.siteground\.com|www\.cloudways\.com|www\.namecheap\.com|www\.cloudflare\.com|developers\.cloudflare\.com|blog\.cloudflare\.com|investor\.verisign\.com|www\.ftc\.gov)\//;

const PAGES: { slug: string; related: string[]; facts: string[] }[] = [
  { slug: "bluehost-vs-hostinger", related: ["hostinger-vs-siteground", "godaddy-vs-hostinger", "cloudways-vs-hostinger"], facts: ["$143.52", "$143.64", "$59.88", "$13.79", "$10.99", "phone support"] },
  { slug: "godaddy-vs-hostinger", related: ["bluehost-vs-hostinger", "hostinger-vs-namecheap", "cloudflare-vs-hostinger"], facts: ["$215.64", "$287.64", "$22.99", "$19.99", "cPanel"] },
  { slug: "hostinger-vs-siteground", related: ["bluehost-vs-hostinger", "godaddy-vs-hostinger", "cloudways-vs-hostinger"], facts: ["$35.88", "$215.88", "$683.52", "$17.99", "30 days"] },
  { slug: "cloudways-vs-hostinger", related: ["hostinger-vs-siteground", "bluehost-vs-hostinger"], facts: ["$14 a month", "$672", "$1.50 a mailbox", "5 days"] },
  { slug: "hostinger-vs-namecheap", related: ["cloudflare-vs-hostinger", "godaddy-vs-hostinger", "bluehost-vs-hostinger"], facts: ["$39.99", "$52.04", "$79.97", "$44.04", "$76.00", "$55.88", "$131.88"] },
  { slug: "cloudflare-vs-hostinger", related: ["hostinger-vs-namecheap", "godaddy-vs-hostinger"], facts: ["$10.97", "$32.91", "$54.85", "nameservers"] },
];

describe("hosting and domain compares with Hostinger (Dec 2026)", () => {
  for (const page of PAGES) {
    it(page.slug, () => {
      expectRoo224Page(page.slug, { category: "software", updatedAt: UPDATED, related: page.related, sourceHosts: HOSTS, facts: page.facts });
    });
  }

  it("keeps the totals consistent with the monthly prices", () => {
    const cents = (n: number) => Math.round(n * 100);
    expect(cents(2.99 * 48)).toBe(14352);
    expect(cents(1.99 * 48)).toBe(9552);
    expect(cents(3.99 * 36)).toBe(14364);
    expect(cents(3.49 * 36)).toBe(12564);
    expect(cents(5.99 * 36)).toBe(21564);
    expect(cents(2.99 * 12 + 17.99 * 36)).toBe(68352);
    expect(cents(12.08 + 2 * 19.98)).toBe(5204);
    expect(cents(12.08 + 2 * 15.98)).toBe(4404);
    expect(cents(12.08 + 4 * 15.98)).toBe(7600);
    expect(cents(39.99 + 2 * 19.99)).toBe(7997);
    expect(cents(10.97 * 5)).toBe(5485);
  });

  it("lists Hostinger pages on both hubs and in the Hosting & Domains subcategory", () => {
    const web = HUB_CONFIG["web-hosting"].comparisonSlugs;
    const domains = HUB_CONFIG["domain-registrars"].comparisonSlugs;
    expect(new Set([...web, ...domains])).toEqual(new Set(PAGES.map((p) => p.slug)));
    const sub = SOFTWARE_SUBCATEGORIES.find((s) => s.slug === "hosting-domains")!;
    for (const { slug } of PAGES) {
      expect(getEditorialComparison(slug)!.entities.some((e) => e.name === "Hostinger"), slug).toBe(true);
      expect(sub.keywords.some((k) => slug.replace(/-/g, " ").includes(k)), slug).toBe(true);
    }
  });

  it("puts no tracking link in the page data", () => {
    for (const { slug } of PAGES) {
      expect(JSON.stringify(getEditorialComparison(slug))).not.toMatch(/aff_id|affiliate|utm_|[?&]ref=/i);
    }
  });

  it("folds the reversed slugs onto the live pages again", () => {
    const to = (from: string) => COMPARE_REDIRECTS.find((r) => r.source === `/compare/${from}`)?.destination;
    expect(to("hostinger-vs-bluehost")).toBe("/compare/bluehost-vs-hostinger");
    expect(to("siteground-vs-hostinger")).toBe("/compare/hostinger-vs-siteground");
  });

  it("replaces the old Hostinger prices in the entity content", () => {
    const text = JSON.stringify(ENTITY_CONTENT["hostinger"]);
    expect(text).toContain("$2.99");
    expect(text).toContain("$1.99");
    expect(text).not.toContain("$143.52");
    expect(text).not.toContain("Zyro");
  });
});
