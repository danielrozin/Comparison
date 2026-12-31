import { describe, expect, it } from "vitest";
import { getConsolidatedCompareSlug, isRedirectedCompareSlug } from "@/lib/redirects/compare-redirects";
import { isThinCompareNoindex } from "@/lib/seo/thin-compare-noindex";
import { getEditorialComparison } from "../index";
import { expectRoo224Page } from "./roo224-page-checks";

/** Monday.com comparisons behind /alternatives/monday, 27 December 2026. */
const UPDATED = "2026-12-30T00:00:00Z";

const PAGES: { slug: string; hosts: string[]; related: string[]; facts: string[]; published: string }[] = [
  {
    slug: "asana-vs-monday",
    hosts: ["asana.com", "help.asana.com"],
    related: ["clickup-vs-monday", "asana-vs-clickup", "monday-vs-smartsheet"],
    facts: ["$10.99", "$13.49", "$24.99", "250 actions a month", "2 people"],
    published: UPDATED,
  },
  {
    slug: "clickup-vs-monday",
    hosts: ["clickup.com", "help.clickup.com"],
    related: ["asana-vs-monday", "monday-vs-notion", "asana-vs-clickup"],
    facts: ["$9", "$17", "60 MB", "10,000 automation actions", "January 2027"],
    published: "2026-04-03T00:00:00Z",
  },
  {
    slug: "jira-vs-monday",
    hosts: ["www.atlassian.com", "support.atlassian.com"],
    related: ["linear-vs-monday", "asana-vs-monday", "azure-devops-vs-jira"],
    facts: ["$9.70", "$19.60", "up to 10 people", "400 steps per person", "monday dev"],
    published: "2026-05-28T00:00:00Z",
  },
  {
    slug: "linear-vs-monday",
    hosts: ["linear.app"],
    related: ["jira-vs-monday", "linear-vs-shortcut", "clickup-vs-monday"],
    facts: ["250 issues", "$10", "$16", "monday dev"],
    published: UPDATED,
  },
  {
    slug: "monday-vs-notion",
    hosts: ["www.notion.com"],
    related: ["clickup-vs-notion", "asana-vs-monday", "notion-vs-obsidian"],
    facts: ["$10", "$20", "7 days of page history"],
    published: UPDATED,
  },
  {
    slug: "monday-vs-smartsheet",
    hosts: ["www.smartsheet.com", "help.smartsheet.com"],
    related: ["asana-vs-monday", "clickup-vs-monday", "notion-vs-smartsheet"],
    facts: ["1 to 10 members", "$19", "$209", "Contributors"],
    published: UPDATED,
  },
  {
    slug: "monday-vs-trello",
    hosts: ["trello.com"],
    related: ["clickup-vs-trello", "asana-vs-monday", "clickup-vs-monday"],
    facts: ["$5", "$12.50", "10 boards", "250 automation runs"],
    published: "2026-11-10T00:00:00Z",
  },
];

/** Figures the old pages gave and the makers no longer list. */
const STALE = ["$8.15", "$7.16", "$924", "15 users", "2 boards"];

describe("Monday.com comparisons (Dec 2026)", () => {
  for (const { slug, hosts, related, facts, published } of PAGES) {
    it(slug, () => {
      const allowed = ["monday.com", ...hosts].map((host) => host.replaceAll(".", "\\.")).join("|");
      const page = expectRoo224Page(slug, {
        category: "software",
        updatedAt: UPDATED,
        related,
        sourceHosts: new RegExp(`^https://(${allowed})/`),
        facts,
      });
      expect(page.metadata.publishedAt).toBe(published);
      const text = JSON.stringify(page);
      for (const figure of STALE) expect(text).not.toContain(figure);
      // Google may index it, and nothing redirects its address away.
      expect(isThinCompareNoindex(slug)).toBe(false);
      expect(isRedirectedCompareSlug(slug)).toBe(false);
      // The guide that lists all seven is one click away.
      expect(page.expertAnalysis).toContain("](/alternatives/monday)");
    });
  }

  it("team cost tables follow from the listed prices", () => {
    const rows: [slug: string, stated: string, seats: number, price: number][] = [
      ["asana-vs-monday", "$109.90", 10, 10.99],
      ["asana-vs-monday", "$164.85", 15, 10.99],
      ["asana-vs-monday", "$374.85", 15, 24.99],
      ["clickup-vs-monday", "$255", 15, 17],
      ["jira-vs-monday", "$145.50", 15, 9.7],
      ["jira-vs-monday", "$242.50", 25, 9.7],
      ["linear-vs-monday", "$240", 15, 16],
      ["monday-vs-notion", "$300", 15, 20],
      ["monday-vs-smartsheet", "$209", 11, 19],
      ["monday-vs-trello", "$150", 15, 10],
    ];
    for (const [slug, stated, seats, price] of rows) {
      expect(Number(stated.slice(1))).toBeCloseTo(seats * price, 2);
      expect(getEditorialComparison(slug)!.expertAnalysis).toContain(stated);
    }
  });

  it("keeps the older addresses pointing at the pages", () => {
    expect(getConsolidatedCompareSlug("monday-vs-asana")).toBe("asana-vs-monday");
    expect(getConsolidatedCompareSlug("monday-vs-clickup")).toBe("clickup-vs-monday");
  });
});
