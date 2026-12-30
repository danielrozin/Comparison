import { readFileSync } from "node:fs";
import { beforeEach, describe, expect, it, vi } from "vitest";

const resolveCanonicalComparisonSlugs = vi.fn();
vi.mock("@/lib/services/comparison-service", () => ({
  resolveCanonicalComparisonSlugs: (slugs: string[]) => resolveCanonicalComparisonSlugs(slugs),
}));

import { CompareLink, RelatedComparisons } from "@/components/comparison/CompareLink";
import { getEditorialComparison } from "@/lib/data/editorial-compares";
import {
  MONDAY_ALTERNATIVES,
  MONDAY_ALTERNATIVES_FAQS,
  MONDAY_ALTERNATIVES_SOURCES,
} from "@/lib/data/monday-alternatives";
import { buildAlternativesList } from "@/lib/seo/alternatives-list";
import { compareLinksByProduct, findIndexableCompareSlugs, pairSlugCandidates } from "@/lib/seo/compare-links";
import {
  alternativesPath,
  duplicateOfHandBuiltAlternatives,
  hasHandBuiltAlternatives,
} from "@/lib/seo/hand-built-alternatives";
import { THIN_COMPARE_NOINDEX_SLUGS, isThinCompareNoindex } from "@/lib/seo/thin-compare-noindex";

/** The catalog holds exactly these pages. */
function liveCatalog(...live: string[]) {
  resolveCanonicalComparisonSlugs.mockImplementation(
    async (slugs: string[]) => new Set(slugs.filter((slug) => live.includes(slug))),
  );
}

beforeEach(() => {
  resolveCanonicalComparisonSlugs.mockReset();
  liveCatalog();
});

describe("finding the comparison of two products", () => {
  it("finds a page under the other word order", async () => {
    liveCatalog("canva-vs-figma", "adobe-xd-vs-figma");
    const links = await compareLinksByProduct({ name: "Figma" }, ["Canva", "Adobe XD", "Penpot"]);
    expect(links).toEqual({
      Canva: { href: "/compare/canva-vs-figma", label: "Figma vs Canva" },
      "Adobe XD": { href: "/compare/adobe-xd-vs-figma", label: "Figma vs Adobe XD" },
    });
  });

  it("finds a page under a shorter or longer product name", async () => {
    liveCatalog("asana-vs-monday", "protonvpn-vs-surfshark", "chatgpt-vs-gemini");
    expect(await findIndexableCompareSlugs({ name: "Monday.com", slug: "monday-com" }, [{ name: "Asana" }])).toEqual([
      "asana-vs-monday",
    ]);
    expect(await findIndexableCompareSlugs({ name: "Surfshark" }, [{ name: "Proton VPN" }])).toEqual([
      "protonvpn-vs-surfshark",
    ]);
    const links = await compareLinksByProduct({ name: "ChatGPT" }, ["Gemini (Google)"]);
    expect(links["Gemini (Google)"].label).toBe("ChatGPT vs Gemini");
  });

  it("never links a page we keep out of Google, or one that does not exist", async () => {
    const hidden = "hubspot-vs-salesforce";
    expect(isThinCompareNoindex(hidden)).toBe(true);
    liveCatalog(hidden);
    expect(await compareLinksByProduct({ name: "Salesforce" }, ["HubSpot CRM", "Copper"])).toEqual({});
  });

  it("points retired addresses at the page that replaced them", () => {
    expect(pairSlugCandidates({ name: "Monday.com" }, { name: "Asana" })).toContain("asana-vs-monday");
    expect(pairSlugCandidates({ name: "Monday.com" }, { name: "Asana" })).not.toContain("monday-vs-asana");
  });

  it("asks the catalog once for a whole table", async () => {
    await compareLinksByProduct({ name: "Slack" }, ["Microsoft Teams", "Discord", "Zulip"]);
    expect(resolveCanonicalComparisonSlugs).toHaveBeenCalledTimes(1);
  });

  it("handles an empty table", async () => {
    expect(await compareLinksByProduct({ name: "Slack" }, [])).toEqual({});
  });
});

describe("links written into the hand-made pages", () => {
  const label = "Google Meet vs Zoom";

  it("prints plain text for a hidden page and a link for an indexable one", async () => {
    liveCatalog("google-meet-vs-zoom", "zoom-vs-microsoft-teams");
    const hidden = await CompareLink({ href: "/compare/google-meet-vs-zoom", children: label });
    expect(hidden.type).toBe("span");
    const open = await CompareLink({ href: "/compare/zoom-vs-microsoft-teams", children: label });
    expect(open.props.href).toBe("/compare/zoom-vs-microsoft-teams");
  });

  it("drops a related list whose pages are all hidden", async () => {
    liveCatalog("google-meet-vs-zoom");
    expect(await RelatedComparisons({ hrefs: ["/compare/google-meet-vs-zoom"], children: label })).toBeNull();
  });

  it("every hand-made page resolves its table from the catalog", () => {
    for (const page of [
      "canva", "chatgpt", "figma", "google-workspace", "grammarly", "monday",
      "nordvpn", "notion", "onenote", "salesforce", "slack", "zoom",
    ]) {
      const source = readFileSync(`src/app/alternatives/${page}/page.tsx`, "utf8");
      expect(source, page).toContain("await compareLinksByProduct(");
      expect(source.match(/<AlternativeCompareLink /g), page).toHaveLength(2);
      expect(hasHandBuiltAlternatives(page), page).toBe(true);
    }
  });
});

describe("one alternatives page per product", () => {
  it("sends the stored slug to the hand-made page", () => {
    expect(alternativesPath("monday-com")).toBe("/alternatives/monday");
    expect(alternativesPath("notion")).toBe("/alternatives/notion");
    expect(alternativesPath("airtable-workflows")).toBe("/alternatives/airtable-workflows");
    expect(duplicateOfHandBuiltAlternatives("monday-com")).toBe("/alternatives/monday");
    // A page must never redirect to itself.
    expect(duplicateOfHandBuiltAlternatives("monday")).toBeNull();
    expect(duplicateOfHandBuiltAlternatives("notion")).toBeNull();
    expect(duplicateOfHandBuiltAlternatives("airtable-workflows")).toBeNull();
  });

  it("keeps a rival whose page is hidden, without a link, and prefers a linked one", () => {
    const rows = buildAlternativesList(
      { slug: "zoom", name: "Zoom" },
      [
        { name: "Microsoft Teams", slug: "microsoft-teams", comparisonSlug: "zoom-vs-microsoft-teams" },
        { name: "Google Meet", slug: "google-meet", comparisonSlug: null },
      ],
      [{ name: "Google Meet", slug: "google-meet", reason: "Free with a Google account" }],
    );
    expect(rows).toEqual([
      { name: "Google Meet", slug: "google-meet", reason: "Free with a Google account", comparisonSlug: null },
      { name: "Microsoft Teams", slug: "microsoft-teams", reason: null, comparisonSlug: "zoom-vs-microsoft-teams" },
    ]);
  });
});

describe("/alternatives/monday", () => {
  it("links all seven products to a comparison Google may index", async () => {
    liveCatalog(...MONDAY_ALTERNATIVES.map((alt) => alt.compareSlug));
    const links = await compareLinksByProduct({ name: "Monday.com" }, MONDAY_ALTERNATIVES.map((alt) => alt.name));
    expect(MONDAY_ALTERNATIVES).toHaveLength(7);
    for (const alt of MONDAY_ALTERNATIVES) {
      expect(links[alt.name]?.href, alt.name).toBe(`/compare/${alt.compareSlug}`);
      expect(getEditorialComparison(alt.compareSlug), alt.compareSlug).toBeTruthy();
      expect(THIN_COMPARE_NOINDEX_SLUGS.has(alt.compareSlug), alt.compareSlug).toBe(false);
    }
  });

  it("states the same prices as the comparison it links to", () => {
    for (const alt of MONDAY_ALTERNATIVES) {
      const page = JSON.stringify(getEditorialComparison(alt.compareSlug));
      expect(alt.paidEntry).toContain(`$${alt.price}`);
      for (const price of alt.pricing.match(/\$[\d.]+\d/g) ?? []) {
        // Trello Enterprise is listed only here.
        if (price !== "$17.50") expect(page, `${alt.name} ${price}`).toContain(price);
      }
    }
  });

  it("drops the figures that were out of date in July", () => {
    const text = JSON.stringify([MONDAY_ALTERNATIVES, MONDAY_ALTERNATIVES_FAQS]);
    for (const old of ["15 users", "$8.15", "$30.49", "Unlimited $7", "no free tier"]) {
      expect(text).not.toContain(old);
    }
    expect(MONDAY_ALTERNATIVES_SOURCES.length).toBeGreaterThanOrEqual(8);
  });
});
