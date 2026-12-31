import { describe, expect, it } from "vitest";
import { expectRoo224Page } from "./roo224-page-checks";
import { HUB_CONFIG } from "@/lib/data/hubs";
import { findRepoBlogArticle } from "@/lib/data/nba-season-preview-blog";
import { MS_TODO_ALTERNATIVES_BLOG_SLUG } from "@/lib/data/microsoft-to-do-alternatives-blog";
import { getBlogSchemaExtras } from "@/lib/data/blog-schema-extras";
import { THIN_COMPARE_NOINDEX_SLUGS } from "@/lib/seo/thin-compare-noindex";
import { getSharedNamePicture } from "@/lib/data/shared-name-pictures";
import { getEntityPicture } from "@/lib/data/entity-pictures";
import { ENTITY_CONTENT } from "@/lib/data/entity-content";

/** Daily build, 29 December 2026: Microsoft To Do retiring, two hidden pages rebuilt. */
const UPDATED = "2026-12-29T00:00:00Z";
const TODO_HOSTS = /^https:\/\/(support\.microsoft\.com|www\.microsoft\.com|www\.todoist\.com)\//;
const INSURANCE_HOSTS = /^https:\/\/(www\.usaa\.com|www\.geico\.com)\//;
const PET_HOSTS = /^https:\/\/(ir\.petco\.com|www\.petco\.com|petsmartcorporate\.com|www\.petsmart\.com)\//;

describe("Daily build (Dec 29 2026)", () => {
  it("Microsoft To Do vs Todoist, with the retirement date and what the importer moves", () => {
    const page = expectRoo224Page("microsoft-to-do-vs-todoist", {
      category: "software",
      updatedAt: "2026-12-31T00:00:00Z",
      related: ["notion-vs-obsidian", "monday-vs-asana"],
      sourceHosts: TODO_HOSTS,
      facts: ["June 30, 2027", "Planner", "personal", "$60", "$7", "5 personal projects", "flagged email", "7 days"],
    });
    expect(page.metadata.publishedAt).toBe(UPDATED);
    // It must be clear that To Do still works until then.
    expect(page.shortAnswer).toMatch(/keeps working until June 30, 2027/);
  });

  it("rebuilds GEICO vs USAA with no premiums or star ratings, keeps its publish date and unhides it", () => {
    const page = expectRoo224Page("geico-vs-usaa", {
      category: "finance",
      updatedAt: UPDATED,
      related: ["geico-vs-liberty-mutual", "geico-vs-state-farm"],
      sourceHosts: INSURANCE_HOSTS,
      facts: ["up to 15%", "up to 60%", "up to 10%", "$960", "veterans", "cadets"],
    });
    expect(page.metadata.publishedAt).toBe("2026-04-25T15:14:25.395Z");
    expect(THIN_COMPARE_NOINDEX_SLUGS.has("geico-vs-usaa")).toBe(false);
    const text = JSON.stringify(page);
    for (const stale of ["$2,053", "4.3 out of 5", "50% of", "Auto insurance only", "The Zebra"]) expect(text).not.toContain(stale);
  });

  it("rebuilds Petco vs PetSmart from each company's own figures and unhides it", () => {
    const page = expectRoo224Page("petco-vs-petsmart", {
      category: "companies",
      updatedAt: UPDATED,
      related: ["chewy-vs-petsmart", "target-vs-walmart"],
      sourceHosts: PET_HOSTS,
      facts: ["1,680+", "1,400", "300", "700+", "2%", "1%", "$239.99", "$24.99"],
    });
    expect(page.metadata.publishedAt).toBe("2026-04-25T09:03:07.369Z");
    expect(THIN_COMPARE_NOINDEX_SLUGS.has("petco-vs-petsmart")).toBe(false);
    const text = JSON.stringify(page);
    for (const stale of ["$7.85 billion", "1,520+", "5% back", "2,000+ ZIP"]) expect(text).not.toContain(stale);
  });

  it("gives every side a letter tile, never an automatic picture", () => {
    for (const name of ["Microsoft To Do", "Todoist", "GEICO", "USAA", "Petco", "PetSmart"]) {
      expect(getSharedNamePicture(name)).toBeNull();
    }
    for (const slug of ["microsoft-to-do", "todoist", "geico", "usaa", "petco-animal-supplies-locations", "petsmart-inc"]) {
      expect(getEntityPicture(slug)).toBeNull();
    }
  });

  it("publishes the alternatives post and puts both on the project management hub", () => {
    const article = findRepoBlogArticle(MS_TODO_ALTERNATIVES_BLOG_SLUG)!;
    expect(article).toBeTruthy();
    expect(article.slug).not.toMatch(/20\d\d/);
    expect(article.metaTitle.length).toBeLessThanOrEqual(60);
    expect(article.metaDescription!.length).toBeLessThanOrEqual(160);
    expect(article.excerpt.length).toBeLessThanOrEqual(160);
    expect(article.content).toContain("/compare/microsoft-to-do-vs-todoist");
    for (const fact of ["June 30, 2027", "$49.99", "$60", "TickTick", "Google Tasks", "Apple Reminders", "Planner"]) {
      expect(article.content).toContain(fact);
    }
    const faqs = getBlogSchemaExtras(MS_TODO_ALTERNATIVES_BLOG_SLUG)!.faqs!;
    expect(faqs.length).toBe(5);
    for (const f of faqs) expect(article.content).toContain(f.question);
    const hub = HUB_CONFIG["project-management"];
    const block = hub.lineupBlocks?.find((x) => x.id === "microsoft-to-do-retiring");
    expect(block?.links.map((l) => l.slug)).toContain("microsoft-to-do-vs-todoist");
    expect(block?.articles?.map((a) => a.href)).toContain(`/blog/${MS_TODO_ALTERNATIVES_BLOG_SLUG}`);
  });

  it("updates Todoist's profile prices and the To Do alternative line", () => {
    const text = JSON.stringify(ENTITY_CONTENT["todoist"]);
    expect(text).toContain("$5 a month billed yearly");
    expect(text).toContain("June 30, 2027");
    expect(text).not.toContain("$4/month");
    expect(text).not.toContain("$6/user/month");
  });
});
