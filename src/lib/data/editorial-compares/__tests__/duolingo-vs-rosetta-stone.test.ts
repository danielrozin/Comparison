import { describe, expect, it } from "vitest";
import { expectRoo224Page, readerText } from "./roo224-page-checks";

describe("Duolingo vs Rosetta Stone (ROO-224)", () => {
  it("publishes a no-winner compare from official sources, refreshed with Rosetta Stone prices", () => {
    const page = expectRoo224Page("duolingo-vs-rosetta-stone", {
      category: "software",
      updatedAt: "2026-12-24T00:00:00Z",
      related: ["duolingo-vs-babbel", "babbel-vs-rosetta-stone"],
      sourceHosts: /^https:\/\/(investors\.duolingo\.com|blog\.duolingo\.com|www\.rosettastone\.com)\//,
      facts: ["2012", "Super Duolingo", "TruAccent", "25 languages", "$159", "$19.99", "six"],
    });
    const text = readerText(page);
    expect(text).not.toMatch(/\bfps\b|\bfaster than\b|best-selling|#1 /i);
    // Not found on the December re-read of rosettastone.com, so removed.
    expect(text).not.toContain("500+ flashcard");
    expect(text).not.toMatch(/free trial/i);
    expect(page.metadata.publishedAt).toBe("2026-10-16T00:00:00Z");
  });
});
