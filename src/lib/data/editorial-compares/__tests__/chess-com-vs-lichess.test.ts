import { describe, expect, it } from "vitest";
import { expectRoo224Page, readerText } from "./roo224-page-checks";

describe("Chess.com vs Lichess", () => {
  it("passes the shared page checks", () => {
    expectRoo224Page("chess-com-vs-lichess", {
      category: "software",
      updatedAt: "2026-12-26T00:00:00Z",
      related: [],
      sourceHosts: /^https:\/\/(www\.chess\.com|support\.chess\.com|lichess\.org)\//,
      facts: ["$4.17", "$6.67", "$10 a month", "$6.99", "$10.99", "$16.99", "40 deep", "3 puzzles", "1500"],
    });
  });

  it("never names our own product in the scored content", () => {
    const page = expectRoo224Page("chess-com-vs-lichess", {
      category: "software",
      updatedAt: "2026-12-26T00:00:00Z",
      related: [],
      sourceHosts: /./,
      facts: [],
    });
    expect(readerText(page)).not.toMatch(/rookmentor/i);
  });
});
