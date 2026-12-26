import { describe, it, expect, vi } from "vitest";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

// The build runs without rows (or without a database at all). That is the case
// that broke production, so every page below is loaded with no database.
vi.mock("@/lib/db/prisma", () => ({ getPrisma: () => null, prisma: null, default: null }));

const APP_DIR = path.resolve(__dirname, "..");

interface RouteModule {
  dynamic?: string;
  dynamicParams?: boolean;
  generateStaticParams?: () => unknown[] | Promise<unknown[]>;
}

function pageFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return pageFiles(full);
    return entry.name === "page.tsx" ? [full] : [];
  });
}

const routes = pageFiles(APP_DIR)
  .filter((file) => readFileSync(file, "utf8").includes("generateStaticParams"))
  .map((file) => path.relative(APP_DIR, file));

/**
 * The root layout reads the A/B test cookie, so no app page can be static.
 * Next.js finds that out by prerendering one path from generateStaticParams.
 * When the list is empty there is nothing to prerender: the route is filed as
 * static, and every visit then fails with DYNAMIC_SERVER_USAGE, a 500.
 * It happened to /reviews/category/* when its category list became empty.
 */
describe("pages that list their paths at build time", () => {
  it("finds the pages to check", () => {
    expect(routes).toContain(path.join("hub", "[slug]", "page.tsx"));
  });

  it.each(routes)("%s cannot be filed as static with an empty list", async (route) => {
    const page = (await import(/* @vite-ignore */ path.join(APP_DIR, route))) as RouteModule;
    if (page.dynamic === "force-dynamic" || !page.generateStaticParams) return;
    // Unlisted paths 404 at the router, before any page code runs.
    if (page.dynamicParams === false) return;
    expect((await page.generateStaticParams()).length).toBeGreaterThan(0);
  }, 60_000);

  it.each(["reviews/category/[slug]", "tools/[slug]"])(
    "%s is rendered per request, because its list comes from the database and can be empty",
    async (route) => {
      const page = (await import(
        /* @vite-ignore */ path.join(APP_DIR, route, "page.tsx")
      )) as RouteModule;
      expect(page.dynamic).toBe("force-dynamic");
      expect(page.generateStaticParams).toBeUndefined();
    },
    60_000,
  );
});

describe("/reviews/category/[slug] with no reviewed products", () => {
  it("answers not found instead of failing", async () => {
    const { default: ReviewCategoryPage } = await import("@/app/reviews/category/[slug]/page");
    await expect(
      ReviewCategoryPage({ params: Promise.resolve({ slug: "technology" }) }),
    ).rejects.toMatchObject({ digest: expect.stringContaining("404") });
  });
});
