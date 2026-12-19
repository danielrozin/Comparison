import { describe, expect, it } from "vitest";
import { expectRoo224Page, readerText } from "./roo224-page-checks";

describe("ChatGPT vs Claude (AI models category pilot)", () => {
  it("publishes a current, sourced, no-winner compare", () => {
    const page = expectRoo224Page("chatgpt-vs-claude", {
      category: "software",
      updatedAt: "2026-12-16T00:00:00Z",
      related: ["chatgpt-vs-gemini", "claude-vs-gemini", "chatgpt-vs-copilot"],
      sourceHosts: /^https:\/\/(chatgpt\.com|learn\.chatgpt\.com|developers\.openai\.com|openai\.com|claude\.com|platform\.claude\.com)\//,
      facts: ["$20 a month", "$8", "GPT-6.3 Astra", "Claude Fable 5.2", "Claude Code", "Claude Duet", "dots"],
    });
    const text = readerText(page);
    // The stale row compared retired models; none may come back.
    expect(text).not.toMatch(/GPT-4o|GPT-4\b|Claude 3\.5|claude-opus-4|7\.5\/10/);
    expect(page.metadata.publishedAt).toBe("2025-06-01T00:00:00Z");
  });
});
