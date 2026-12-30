import { describe, expect, it } from "vitest";
import { relatedBlogScore, relatedBlogTeaser } from "@/lib/services/internal-linking-engine";

describe("relatedBlogScore", () => {
  it("matches posts that share an entity word", () => {
    expect(relatedBlogScore("cash-app-vs-paypal", { slug: "cash-app-fees", title: "Cash App Fees 2026" })).toBeGreaterThan(0);
    expect(relatedBlogScore("cash-app-vs-paypal", { slug: "does-paypal-charge-fees", title: "Does PayPal charge fees?" })).toBe(1);
  });

  it("rejects off-topic posts", () => {
    expect(
      relatedBlogScore("cash-app-vs-paypal", {
        slug: "philo-in-2026-pricing-lineup-how-it-compares-to-sling-tv",
        title: "Philo in 2026: pricing and lineup",
      }),
    ).toBe(0);
  });

  it("ignores generic words like vs, best and years", () => {
    expect(relatedBlogScore("best-vpn-2026", { slug: "best-robot-vacuums-2026", title: "Best robot vacuums 2026" })).toBe(0);
  });
});

describe("relatedBlogTeaser", () => {
  it("uses the repo title and excerpt for a rewritten post, not its old DB row", () => {
    const teaser = relatedBlogTeaser({
      slug: "disney-plus-vs-peacock-2026-which-streaming-service-is-worth-it",
      title: "Old title",
      excerpt: "Disney+ from $7.99",
      category: "software",
    });
    expect(teaser.title).toBe("Disney+ vs Peacock 2026: Which One Is Worth Paying For?");
    expect(teaser.excerpt).toContain("$12.49");
    expect(teaser.category).toBe("entertainment");
  });

  it("keeps the DB row for every other post", () => {
    expect(relatedBlogTeaser({ slug: "cash-app-fees", title: "Cash App Fees", excerpt: null, category: "finance" })).toEqual({
      slug: "cash-app-fees",
      title: "Cash App Fees",
      excerpt: "",
      category: "finance",
    });
  });
});
