import { describe, expect, it } from "vitest";
import { expectRoo224Page } from "./roo224-page-checks";
import { HUB_CONFIG } from "@/lib/data/hubs";
import { getEditorialComparison } from "../index";

/** VPS, n8n hosting, business email and email marketing, 24 December 2026: five no-winner compares and two hubs. */
const UPDATED = "2026-12-24T00:00:00Z";
const HOSTS =
  /^https:\/\/(www\.hostinger\.com|www\.digitalocean\.com|docs\.digitalocean\.com|www\.hetzner\.com|n8n\.io|mailchimp\.com|workspace\.google\.com|knowledge\.workspace\.google\.com)\//;

const PAGES: { slug: string; related: string[]; facts: string[] }[] = [
  { slug: "digitalocean-vs-hostinger", related: ["hetzner-vs-hostinger", "hostinger-vs-n8n-cloud"], facts: ["$215.76", "$576", "$1,152", "$14.99", "20%"] },
  { slug: "hetzner-vs-hostinger", related: ["digitalocean-vs-hostinger", "hostinger-vs-n8n-cloud"], facts: ["€8.99", "€62.99", "$8.99", "sold out on 24 December 2026"] },
  { slug: "hostinger-vs-n8n-cloud", related: ["digitalocean-vs-hostinger", "hetzner-vs-hostinger"], facts: ["$119.76", "€480", "2,500", "10,000", "$9.99"] },
  { slug: "google-workspace-vs-hostinger-email", related: ["hostinger-reach-vs-mailchimp"], facts: ["$47.52", "$84", "$1,680", "$237.60", "$2.79"] },
  { slug: "hostinger-reach-vs-mailchimp", related: ["mailchimp-vs-convertkit", "google-workspace-vs-hostinger-email"], facts: ["$20.92", "$29.88", "$156", "250 contacts", "3,500"] },
];

describe("VPS and email compares with Hostinger (Dec 2026)", () => {
  for (const page of PAGES) {
    it(page.slug, () => {
      expectRoo224Page(page.slug, { category: "software", updatedAt: ["google-workspace-vs-hostinger-email", "hostinger-reach-vs-mailchimp"].includes(page.slug) ? "2026-12-31T00:00:00Z" : UPDATED, related: page.related, sourceHosts: HOSTS, facts: page.facts });
    });
  }

  it("keeps the totals consistent with the monthly prices", () => {
    const cents = (n: number) => Math.round(n * 100);
    expect(cents(6.49 * 24)).toBe(15576);
    expect(cents(8.99 * 24)).toBe(21576);
    expect(cents(12.99 * 24)).toBe(31176);
    expect(cents(14.99 * 24)).toBe(35976);
    expect(24 * 24).toBe(576);
    expect(48 * 24).toBe(1152);
    expect(96 * 24).toBe(2304);
    expect(cents(24 * 0.2 * 24)).toBe(11520);
    expect(cents(5.99 * 24)).toBe(14376);
    expect(cents(32.49 * 24)).toBe(77976);
    expect(cents(62.99 * 24)).toBe(151176);
    expect(cents(4.99 * 24)).toBe(11976);
    expect(cents(6.99 * 24)).toBe(16776);
    expect(cents(0.99 * 48)).toBe(4752);
    expect(cents(47.52 * 5)).toBe(23760);
    expect(7 * 5 * 48).toBe(1680);
    expect(cents(2.79 * 12 * 5)).toBe(16740);
    expect(cents(2.49 * 12)).toBe(2988);
  });

  it("lists Hostinger on the VPS and email marketing hubs", () => {
    for (const hub of ["vps-hosting", "email-marketing"]) {
      const slugs = HUB_CONFIG[hub].comparisonSlugs;
      expect(slugs.some((s) => s.includes("hostinger")), hub).toBe(true);
      for (const slug of slugs) expect(getEditorialComparison(slug), slug).toBeTruthy();
    }
  });

  it("puts no tracking link in the page data", () => {
    for (const { slug } of PAGES) {
      expect(JSON.stringify(getEditorialComparison(slug))).not.toMatch(/aff_id|affiliate|utm_|[?&]ref=/i);
    }
  });
});
