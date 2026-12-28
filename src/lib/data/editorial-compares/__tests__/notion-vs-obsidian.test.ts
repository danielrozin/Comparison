import { describe, expect, it } from "vitest";
import { getSharedNamePicture } from "@/lib/data/shared-name-pictures";
import { resolveEntityWikipediaUrl } from "@/lib/services/wikipedia-url";
import { expectRoo224Page, readerText } from "./roo224-page-checks";

/** What the old database copy said, no longer true or never sourced. */
const STALE = [
  /third-party vault sharing/i,
  /primarily cloud-based|limited \(~30%\)|cloud-dependent|limited offline/i,
  /via plugins only/i,
  /\$10\/month add-on|AI \(\$10/i,
  /\$24\+/,
  /no built-in task/i,
  /million|30M\+|1M\+|valuation/i,
  /68%|75%|\d\/10\b/,
  /1,500\+ community/i,
];

describe("Notion vs Obsidian (Dec 28 2026)", () => {
  const page = expectRoo224Page("notion-vs-obsidian", {
    category: "software",
    updatedAt: "2026-12-28T00:00:00Z",
    related: ["clickup-vs-notion", "logseq-vs-obsidian", "apple-notes-vs-obsidian", "confluence-vs-obsidian"],
    sourceHosts: /^https:\/\/(www\.notion\.com|obsidian\.md)\//,
    facts: ["on every plan", "first 50 rows", "up to 20 people", "$10", "$12", "$20", "$24", "$4", "$5", "$8", "Bases"],
  });
  const text = readerText(page);

  it("keeps the first publish date and both names", () => {
    expect(page.metadata.publishedAt).toBe("2026-08-06T13:27:43.752Z");
    expect(page.entities.map((e) => e.name)).toEqual(["Notion", "Obsidian"]);
  });

  it("does not bring back the old claims", () => {
    for (const claim of STALE) expect(text.match(claim)?.[0] ?? null).toBeNull();
  });

  it("answers offline and vault sharing the same way in the text, the table and the questions", () => {
    const offline = page.attributes.find((a) => a.slug === "offline")!;
    expect(offline.values[0].valueText).toContain("Downloaded pages");
    const sharing = page.attributes.find((a) => a.slug === "sharing")!;
    expect(sharing.values[1].valueText).toContain("up to 20 people");
    expect(page.faqs[0].answer).toMatch(/^Yes, on every plan/);
    expect(page.faqs[1].answer).toContain("built into Obsidian Sync");
    expect(page.expertAnalysis).toContain("Obsidian's shared vaults are part of Sync");
  });

  it("states sums that add up", () => {
    expect(5 * 10).toBe(50);
    expect(5 * 4).toBe(20);
    expect(text).toContain("Notion Plus comes to $50 a month and Obsidian Sync Standard to $20");
  });

  it("gives both sides the same share of pros, since the hero score is worked out from them", () => {
    const [notion, obsidian] = page.entities;
    expect(notion.pros.length).toBe(obsidian.pros.length);
    expect(notion.cons.length).toBe(obsidian.cons.length);
  });

  it("never points at the rock or the idea instead of the apps", () => {
    expect(getSharedNamePicture("Obsidian")).toBeNull();
    expect(page.entities.map(resolveEntityWikipediaUrl)).toEqual([
      "https://en.wikipedia.org/wiki/Notion_(productivity_software)",
      "https://en.wikipedia.org/wiki/Obsidian_(software)",
    ]);
  });
});
