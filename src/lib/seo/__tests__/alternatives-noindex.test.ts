import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { IDLE_ALTERNATIVES_NOINDEX } from "@/lib/seo/alternatives-noindex.generated";

const HAND_BUILT = ["canva", "chatgpt", "figma", "google-workspace", "grammarly", "monday", "nordvpn", "notion", "onenote", "salesforce", "slack", "zoom"];
// Pages with Google visits in the 90 days before Dec 23, 2026 (PostHog), a few of them.
const VISITED = ["adidas", "samsung-galaxy-s26", "xbox-series-x", "home-depot", "playstation-5", "uber", "zoom", "slack"];

describe("idle alternatives noindex list", () => {
  it("has the 626 pages from the Dec 23 PostHog pull", () => {
    expect(IDLE_ALTERNATIVES_NOINDEX.size).toBe(626);
  });

  it("never lists a hand-built alternatives route", () => {
    for (const s of HAND_BUILT) expect(IDLE_ALTERNATIVES_NOINDEX.has(s), s).toBe(false);
  });

  it("never lists a page that had Google visits", () => {
    for (const s of VISITED) expect(IDLE_ALTERNATIVES_NOINDEX.has(s), s).toBe(false);
  });

  it("keeps pages that earn or were just refreshed indexed", () => {
    for (const s of ["shopify", "squarespace", "wordpress", "surfshark"]) expect(IDLE_ALTERNATIVES_NOINDEX.has(s), s).toBe(false);
  });

  it("is noindex,follow on the page and left out of the sitemap", () => {
    const page = readFileSync(path.resolve(process.cwd(), "src/app/alternatives/[slug]/page.tsx"), "utf8");
    expect(page).toMatch(/IDLE_ALTERNATIVES_NOINDEX\.has\(slug\)\s*\?\s*\{ index: false, follow: true/);
    const sitemap = readFileSync(path.resolve(process.cwd(), "src/app/sitemap.ts"), "utf8");
    expect(sitemap).toMatch(/\.filter\(\(e\) => [^\n]*!IDLE_ALTERNATIVES_NOINDEX\.has\(e\.slug\)\)/);
  });
});
