import { describe, expect, it } from "vitest";
import { expectRoo224Page, readerText } from "./roo224-page-checks";

describe("Google Analytics vs Microsoft Clarity (ROO-224)", () => {
  it("publishes a no-winner compare from official sources", () => {
    const page = expectRoo224Page("google-analytics-vs-microsoft-clarity", {
      category: "software",
      updatedAt: "2026-12-31T00:00:00Z",
      related: ["ga4-vs-plausible-analytics"],
      sourceHosts: /^https:\/\/(support\.google\.com|clarity\.microsoft\.com|learn\.microsoft\.com)\//,
      facts: ["30 days", "14 months", "Free forever", "heatmaps", "No sampling"],
    });
    expect(readerText(page)).not.toMatch(/\bfps\b|\bfaster than\b|best-selling|#1 /i);
  });
});
