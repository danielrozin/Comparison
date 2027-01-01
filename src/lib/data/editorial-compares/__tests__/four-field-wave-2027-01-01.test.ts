import { describe, expect, it } from "vitest";
import { expectRoo224Page, readerText } from "./roo224-page-checks";
import { appendEditorialRelatedLinks, getEditorialComparison, isEditorialCompareSlug } from "../index";
import { HUB_CONFIG } from "@/lib/data/hubs";
import { THIN_COMPARE_NOINDEX_SLUGS } from "@/lib/seo/thin-compare-noindex";
import { getSharedNamePicture } from "@/lib/data/shared-name-pictures";
import { getVideoMetadata } from "@/lib/services/video-service";
import { entityInitials } from "@/lib/utils/entity-initials";
import type { ComparisonPageData } from "@/types";

/** Four-field wave, 1 January 2027: supplements, cars, luxury brands and country economies. */
const UPDATED = "2027-01-01T00:00:00Z";
const MEDICAL = /^https:\/\/([a-z.]+\.)?(nih\.gov|fda\.gov|medlineplus\.gov|ebi\.ac\.uk|ciaaw\.org|dtu\.dk)\//;
const CARS = /^https:\/\/([a-z]+\.)?(toyota\.com|hondanews\.com|eia\.gov|epa\.gov|iihs\.org|nhtsa\.gov)\//;
const LUXURY = /^https:\/\/([a-z-]+\.)*(hermes\.com|lvmh\.com|louisvuitton\.com|kering\.com|gucci\.com|chanel\.com|irs\.gov)\//;
const ECONOMY =
  /^https:\/\/([a-z-]+\.)*(imf\.org|worldbank\.org|bea\.gov|stlouisfed\.org|destatis\.de|europa\.eu|suomenpankki\.fi|cao\.go\.jp|mospi\.gov\.in|pib\.gov\.in|bls\.gov)\//;

type Case = { slug: string; category: string; hosts: RegExp; published: string; facts: string[] };
const CASES: Case[] = [
  { slug: "magnesium-citrate-vs-magnesium-glycinate", category: "health", hosts: MEDICAL, published: "2026-08-28T19:09:14.921Z", facts: ["16.2%", "14.1%", "81 mg", "70 mg", "bisglycinate", "doctor or pharmacist"] },
  { slug: "creatine-hcl-vs-creatine-monohydrate", category: "health", hosts: MEDICAL, published: "2026-08-28T19:01:43.492Z", facts: ["87.9%", "78.2%", "31"] },
  { slug: "vitamin-c-vs-vitamin-d", category: "health", hosts: MEDICAL, published: UPDATED, facts: ["94%", "90 mg", "15 mcg"] },
  { slug: "vitamin-d2-vs-vitamin-d3", category: "health", hosts: MEDICAL, published: UPDATED, facts: ["40%", "10.39", "lichen"] },
  { slug: "toyota-camry-vs-toyota-corolla", category: "automotive", hosts: CARS, published: UPDATED, facts: ["$29,700", "$23,325", "$25,175", "$3.318"] },
  { slug: "honda-accord-vs-honda-civic", category: "automotive", hosts: CARS, published: UPDATED, facts: ["$30,995", "$24,995", "$28,695", "$3.318"] },
  { slug: "honda-odyssey-vs-toyota-sienna", category: "automotive", hosts: CARS, published: UPDATED, facts: ["$43,195", "$42,900", "$4,880"] },
  { slug: "honda-pilot-vs-toyota-highlander", category: "automotive", hosts: CARS, published: UPDATED, facts: ["$44,695", "$47,020", "2028"] },
  { slug: "hermes-vs-louis-vuitton", category: "brands", hosts: LUXURY, published: UPDATED, facts: ["$660", "$520", "$2,240", "€41", "€35"] },
  { slug: "gucci-vs-louis-vuitton", category: "brands", hosts: LUXURY, published: "2025-06-01T00:00:00.000Z", facts: ["$1,980", "$2,240"] },
  { slug: "chanel-vs-hermes", category: "brands", hosts: LUXURY, published: UPDATED, facts: ["$507,000", "$682,000"] },
  { slug: "us-vs-eu-gdp", category: "countries", hosts: ECONOMY, published: UPDATED, facts: ["$30.77 trillion", "$21.33 trillion", "88%"] },
  { slug: "india-vs-japan-economy", category: "countries", hosts: ECONOMY, published: UPDATED, facts: ["$4.34 trillion", "$4.06 trillion", "156.5"] },
  { slug: "nominal-gdp-vs-real-gdp", category: "economy", hosts: ECONOMY, published: UPDATED, facts: ["$1,480 billion", "$687 billion", "$793 billion"] },
];

const gasPerYear = (mpg: number) => Math.round((15000 / mpg) * 3.318);

describe("Four-field wave (Jan 1 2027)", () => {
  it.each(CASES)("$slug passes the page checks with its sources", ({ slug, category, hosts, published, facts }) => {
    const related = getEditorialComparison(slug)!.relatedComparisons.map((item) => item.slug);
    expect(related.length).toBeGreaterThanOrEqual(3);
    expect(related).not.toContain(slug);
    const page = expectRoo224Page(slug, { category, updatedAt: UPDATED, related, sourceHosts: hosts, facts });
    expect(page.metadata.publishedAt).toBe(published);
    expect(THIN_COMPARE_NOINDEX_SLUGS.has(slug)).toBe(false);
    expect(/[\u2013\u2014]/.test(readerText(page))).toBe(false);
  });

  it("keeps the invented figures of the three old pages out", () => {
    const rebuilt = ["magnesium-citrate-vs-magnesium-glycinate", "creatine-hcl-vs-creatine-monohydrate", "gucci-vs-louis-vuitton"];
    const text = rebuilt.map((slug) => readerText(getEditorialComparison(slug))).join("\n");
    for (const old of ["8/10", "45-60%", "25-35%", "10-15%", "58-65%", "70-78%", "500+"]) expect(text).not.toContain(old);
  });

  it("sends readers of supplement pages to a professional", () => {
    for (const { slug } of CASES.filter((c) => c.category === "health")) {
      expect(readerText(getEditorialComparison(slug))).toMatch(/doctor|clinician|pharmacist/i);
    }
  });

  it("repeats the gas arithmetic: 15,000 miles, $3.318 a gallon", () => {
    const rows: [string, number, string][] = [
      ["toyota-camry-vs-toyota-corolla", 51, "$976"],
      ["toyota-camry-vs-toyota-corolla", 35, "$1,422"],
      ["toyota-camry-vs-toyota-corolla", 50, "$995"],
      ["honda-accord-vs-honda-civic", 32, "$1,555"],
      ["honda-accord-vs-honda-civic", 48, "$1,037"],
      ["honda-odyssey-vs-toyota-sienna", 22, "$2,262"],
      ["honda-odyssey-vs-toyota-sienna", 37, "$1,345"],
      ["honda-pilot-vs-toyota-highlander", 21, "$2,370"],
      ["honda-pilot-vs-toyota-highlander", 24, "$2,074"],
    ];
    for (const [slug, mpg, printed] of rows) {
      expect("$" + gasPerYear(mpg).toLocaleString("en-US")).toBe(printed);
      expect(readerText(getEditorialComparison(slug))).toContain(printed);
    }
  });

  it("repeats the other sums from their inputs", () => {
    expect(((3 * 24.305) / 451.113) * 100).toBeCloseTo(16.2, 1);
    expect((24.305 / 172.42) * 100).toBeCloseTo(14.1, 1);
    expect((131.14 / 149.15) * 100).toBeCloseTo(87.9, 1);
    expect((6569 / 16002) * 100).toBeCloseTo(41, 0);
    expect((13209 / 37770) * 100).toBeCloseTo(35, 0);
    expect(30769.7 - 21325.26).toBeCloseTo(9444.4, 0);
    expect((1 - 1.102 / 9.444) * 100).toBeCloseTo(88, 0);
    expect((4060.207 / 4341.986 - 1) * 100).toBeCloseTo(-6.5, 1);
    expect((30861.292 / 128.904) * 100).toBeCloseTo(23941.3, 0);
  });

  it("opens three hubs and links their pages to them", () => {
    const hubs: [string, number][] = [["supplements", 4], ["cars", 10], ["economies", 4]];
    for (const [slug, min] of hubs) {
      const hub = HUB_CONFIG[slug];
      expect(hub.slug).toBe(slug);
      expect(hub.comparisonSlugs.length).toBeGreaterThanOrEqual(min);
      expect(hub.description.length).toBeLessThanOrEqual(160);
      const own = CASES.filter((c) => hub.comparisonSlugs.includes(c.slug));
      expect(own.length).toBeGreaterThanOrEqual(3);
      for (const c of own) expect(getEditorialComparison(c.slug)!.expertAnalysis).toContain("/hub/" + slug);
    }
  });

  it("never lets the score box name the side the verdict passes over", () => {
    const lead = (slug: string) => {
      const diffs = getEditorialComparison(slug)!.keyDifferences;
      return diffs.filter((d) => d.winner === "a").length - diffs.filter((d) => d.winner === "b").length;
    };
    for (const slug of ["hermes-vs-louis-vuitton", "chanel-vs-hermes", "toyota-camry-vs-toyota-corolla", "vitamin-c-vs-vitamin-d", "india-vs-japan-economy"]) {
      expect([slug, lead(slug)]).toEqual([slug, 0]);
    }
  });

  it("shows no wrong picture, no twin letter tiles and no outdated video", () => {
    expect(getSharedNamePicture("Honda Odyssey")).toBeNull();
    const [d2, d3] = getEditorialComparison("vitamin-d2-vs-vitamin-d3")!.entities;
    expect(entityInitials(d2.name)).not.toBe(entityInitials(d3.name));
    expect(getVideoMetadata("gucci-vs-louis-vuitton")).toBeNull();
  });

  it("links in from a live page, only to pages that exist", () => {
    const page = { slug: "us-vs-china-gdp", relatedComparisons: [] } as unknown as ComparisonPageData;
    const added = appendEditorialRelatedLinks(page).relatedComparisons.map((item) => item.slug);
    expect(added).toEqual(["us-vs-eu-gdp", "nominal-gdp-vs-real-gdp"]);
    for (const slug of added) expect(isEditorialCompareSlug(slug)).toBe(true);
  });
});
