import { describe, expect, it } from "vitest";
import { relatedBlogScore } from "@/lib/services/internal-linking-engine";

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
