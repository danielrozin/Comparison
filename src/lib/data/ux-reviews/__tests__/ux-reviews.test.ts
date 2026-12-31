import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { getUxReview, UX_PROFILES } from "..";
import { getEditorialComparison } from "@/lib/data/editorial-compares";
import { UX_PAIRS } from "../pairs";
import { UX_TOPICS } from "../types";

describe("getUxReview", () => {
  it("returns both products in the page's own order", () => {
    const names = (slugs: string[]) => getUxReview("jira-vs-monday", slugs)?.products.map((p) => p.name);
    expect(names(["jira", "monday-com"])).toEqual(["Jira", "Monday.com"]);
    expect(names(["monday-com", "jira"])).toEqual(["Monday.com", "Jira"]);
  });

  it("is null when the page isn't listed, a product has no profile, or the products don't make a pair", () => {
    expect(getUxReview("asana-vs-jira", ["asana", "jira"])).toBeNull();
    expect(getUxReview("jira-vs-monday", ["jira", "a-product-without-a-profile"])).toBeNull();
    expect(getUxReview("jira-vs-monday", ["jira", "jira"])).toBeNull();
    expect(getUxReview("jira-vs-monday", ["jira", "monday-com", "asana"])).toBeNull();
    expect(getUxReview("jira-vs-monday", [])).toBeNull();
    expect(getUxReview("constructor", ["jira", "monday-com"])).toBeNull();
  });
});

describe("the pages listed in pairs.ts", () => {
  it("credit a video at the address where it can be watched", () => {
    for (const p of UX_PROFILES) {
      if (p.media.kind === "drawing-video") expect(p.media.credit.url, p.slug).toContain(p.media.youtubeId);
    }
  });

  it("never show the same drawing twice, side by side", () => {
    for (const [slug, pair] of Object.entries(UX_PAIRS)) {
      const entities = pair.databaseProducts ?? getEditorialComparison(slug)?.entities.map((e) => e.slug) ?? [];
      const drawings = getUxReview(slug, entities)?.products.map((p) => (p.media.kind === "image" ? p.media.src : p.media.drawing));
      expect(new Set(drawings).size, slug).toBe(2);
    }
  });

  it.each(Object.keys(UX_PAIRS))("%s shows the section with its own products", (slug) => {
    // A page is either in the repo or, marked with databaseProducts, in the database: never both.
    const inRepo = getEditorialComparison(slug)?.entities.map((e) => e.slug);
    const inDatabase = UX_PAIRS[slug].databaseProducts;
    expect(Boolean(inRepo) !== Boolean(inDatabase)).toBe(true);
    expect(getUxReview(slug, inRepo ?? inDatabase ?? [])).not.toBeNull();
  });
});

describe("user experience profiles", () => {
  it("has one profile per product", () => {
    const slugs = UX_PROFILES.flatMap((p) => [p.slug, ...(p.aliases ?? [])]);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it.each(UX_PROFILES.map((p) => [p.name, p] as const))("%s: every note names a source, and no source is unused", (_, p) => {
    const used = new Set<string>();
    for (const { key } of UX_TOPICS) {
      expect(p.notes[key].text.trim()).not.toBe("");
      expect(p.notes[key].sources.length).toBeGreaterThan(0);
      for (const id of p.notes[key].sources) {
        expect(p.sources[id], `${p.slug}.${key} -> ${id}`).toBeDefined();
        used.add(id);
      }
    }
    expect([...used].sort()).toEqual(Object.keys(p.sources).sort());
    for (const source of Object.values(p.sources)) expect(source.url).toMatch(/^https:\/\//);
    expect(p.checkedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it.each(UX_PROFILES.map((p) => [p.name, p] as const))("%s: its picture is credited, described and allowed in next.config", (_, p) => {
    expect(p.media.alt.length).toBeGreaterThan(20);
    expect(p.media.credit.url).toMatch(/^https:\/\//);
    if (p.media.kind !== "image") return;
    const { hostname, pathname } = new URL(p.media.src);
    const config = readFileSync(path.resolve(process.cwd(), "next.config.ts"), "utf8");
    const allowed = config.match(new RegExp(`hostname: "${hostname}", pathname: "([^"*]+)\\*\\*"`))?.[1];
    expect(allowed).toBeDefined();
    expect(pathname.startsWith(allowed!)).toBe(true);
  });

  it("prints no review-site scores", () => {
    const text = JSON.stringify([UX_PROFILES.map((p) => [p.feel, p.notes]), Object.values(UX_PAIRS)]);
    expect(text).not.toMatch(/\b\d(\.\d)?\s*(\/|out of)\s*(5|10)\b/);
  });
});
