import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  bestSubcategory,
  breadcrumbSchemaItems,
  categoryLevels,
  comparisonBreadcrumbLevels,
} from "@/lib/seo/breadcrumb-trail";
import { comparisonsForSubcategory } from "@/lib/categories/hub-comparisons";
import { CATEGORY_SUBCATEGORIES } from "@/lib/utils/constants";
import { profilePageSchema } from "@/lib/seo/schema";

// Dec 2026: Daniel's phone showed "Home > Software > Monday.com vs Trello",
// with no Project management level, and the structured data linked raw stored
// values such as /category/gaming.
describe("categoryLevels", () => {
  it("adds the sub-page under Software (the reported page)", () => {
    expect(categoryLevels("software", { title: "Monday.com vs Trello", slug: "monday-vs-trello" })).toEqual([
      { name: "Software", path: "/category/software" },
      { name: "Productivity & PM", path: "/category/software/productivity" },
    ]);
  });

  it("still finds a Products sub-page, as before", () => {
    expect(categoryLevels("products", { title: "Kindle vs Kobo", slug: "kindle-vs-kobo" })).toEqual([
      { name: "Products", path: "/category/products" },
      { name: "E-Readers", path: "/category/products/ereaders" },
    ]);
  });

  it("uses the category's display name, not the stored value", () => {
    expect(categoryLevels("health", { title: "Keto vs Paleo", slug: "keto-vs-paleo" })[0]).toEqual({
      name: "Health & Wellness",
      path: "/category/health",
    });
  });

  it("keeps the old stored values on their real pages", () => {
    expect(categoryLevels("gaming", { title: "PS6 vs Xbox Series X", slug: "ps6-vs-xbox-series-x" })).toEqual([
      { name: "Products", path: "/category/products" },
      { name: "Gaming", path: "/category/products/gaming" },
    ]);
  });

  it("returns nothing for a value with no page", () => {
    expect(categoryLevels("general", { title: "Hello vs Hi", slug: "hello-vs-hi" })).toEqual([]);
    expect(categoryLevels(null, { title: "x", slug: "x" })).toEqual([]);
  });

  it("stops at the category when no sub-page fits", () => {
    expect(categoryLevels("software", { title: "ADP vs Rippling", slug: "adp-vs-rippling" })).toEqual([
      { name: "Software", path: "/category/software" },
    ]);
  });
});

describe("bestSubcategory", () => {
  it("needs a whole word: Pro Max is not a streaming service", () => {
    expect(bestSubcategory("products", { title: "iPhone 17 Pro vs Pro Max", slug: "iphone-17-pro-vs-pro-max" })).toBeNull();
  });

  it("does not match a keyword inside a longer word", () => {
    // "ring" (Smart Home) inside "spring", "tor" (Privacy) inside "editor".
    expect(bestSubcategory("products", { title: "Spring jacket vs fleece", slug: "spring-jacket-vs-fleece" })).toBeNull();
    expect(bestSubcategory("software", { title: "Code editor vs IDE", slug: "code-editor-vs-ide" })).toBeNull();
  });

  it("never picks a sub-page whose hub would not list the page", () => {
    const pages = [
      { title: "Monday.com vs Trello", slug: "monday-vs-trello" },
      { title: "NordVPN vs Surfshark", slug: "nordvpn-vs-surfshark" },
      { title: "Chrome vs Firefox", slug: "chrome-vs-firefox" },
      { title: "Houston Rockets vs Oklahoma City Thunder", slug: "houston-rockets-vs-oklahoma-city-thunder-match-player-stats" },
    ];
    for (const category of Object.keys(CATEGORY_SUBCATEGORIES)) {
      for (const page of pages) {
        const sub = bestSubcategory(category, page);
        if (sub) expect(comparisonsForSubcategory([page], sub)).toEqual([page]);
      }
    }
  });
});

describe("comparison trail", () => {
  it("falls back to the all-comparisons index, never an empty middle", () => {
    expect(comparisonBreadcrumbLevels("general", { title: "Hello vs Hi", slug: "hello-vs-hi" })).toEqual([
      { name: "Comparisons", path: "/compare" },
    ]);
  });

  it("builds absolute schema items in order", () => {
    const levels = comparisonBreadcrumbLevels("software", { title: "Monday.com vs Trello", slug: "monday-vs-trello" });
    expect(
      breadcrumbSchemaItems("https://www.aversusb.net", levels, {
        name: "Monday.com vs Trello",
        url: "https://www.aversusb.net/compare/monday-vs-trello",
      }),
    ).toEqual([
      { name: "Home", url: "https://www.aversusb.net" },
      { name: "Software", url: "https://www.aversusb.net/category/software" },
      { name: "Productivity & PM", url: "https://www.aversusb.net/category/software/productivity" },
      { name: "Monday.com vs Trello", url: "https://www.aversusb.net/compare/monday-vs-trello" },
    ]);
  });

  it("the bar and the structured data read the same levels", () => {
    const read = (f: string) => readFileSync(path.resolve(process.cwd(), f), "utf8");
    expect(read("src/components/comparison/Breadcrumbs.tsx")).toContain("comparisonBreadcrumbLevels(");
    const schema = read("src/lib/seo/schema.ts");
    expect(schema.match(/comparisonBreadcrumbLevels\(comparison\.category, comparison\)/g)?.length).toBe(2);
    expect(schema).not.toContain("url: `${SITE_URL}/category/${comparison.category}`");
    expect(read("src/app/entity/[slug]/page.tsx")).toContain("categoryLevels(primaryCategory");
  });
});

describe("entity pages", () => {
  // The page emitted a standalone BreadcrumbList and ProfilePage carried a
  // second one (Home > Comparisons > entity), so Google saw two trails.
  it("ProfilePage carries the trail it is given, once", () => {
    const crumbs = [
      { name: "Home", url: "https://www.aversusb.net" },
      { name: "Software", url: "https://www.aversusb.net/category/software" },
      { name: "Monday.com", url: "https://www.aversusb.net/entity/monday-com" },
    ];
    const page = profilePageSchema({
      name: "Monday.com",
      slug: "monday-com",
      shortDesc: null,
      entityType: "software",
      imageUrl: null,
      breadcrumbs: crumbs,
    }) as { breadcrumb: { itemListElement: { name: string; item: { url: string } }[] } };
    expect(page.breadcrumb.itemListElement.map((i) => [i.name, i.item.url])).toEqual(crumbs.map((c) => [c.name, c.url]));
  });

  it("the entity page sends no second BreadcrumbList", () => {
    const src = readFileSync(path.resolve(process.cwd(), "src/app/entity/[slug]/page.tsx"), "utf8");
    expect(src).not.toContain("breadcrumbSchema(");
    expect(src).toContain("breadcrumbs: breadcrumbItems");
  });
});
