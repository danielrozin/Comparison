import { describe, it, expect, vi } from "vitest";
import { handleBody, handleMessage, LATEST_PROTOCOL_VERSION, type McpServerContext } from "../server";
import { clientFromSessionId, detectClient, geminiConnectUrl, makeSessionId, trackedUrl } from "../links";
import { matchBestPage, normalizeComparisonSlug, truncateWords, TOOL_DEFINITIONS, type McpDataSource } from "../tools";

const SITE = "https://www.aversusb.net";

function fakeData(): McpDataSource {
  return {
    getComparison: vi.fn(async (slug: string) =>
      slug === "chatgpt-vs-claude"
        ? {
            slug,
            title: "ChatGPT vs Claude",
            shortAnswer: "Claude is stronger for long documents; ChatGPT has more built-in tools.",
            verdict: "Pick Claude for writing and coding. ".repeat(100),
            category: "technology",
            winnerName: "Claude",
            keyDifferences: [
              { label: "Context window", a: "128K tokens", b: "200K tokens", winner: "b" as const },
              { label: "Image generation", a: "Built in", b: "No", winner: "a" as const },
            ],
            entities: [
              { name: "ChatGPT", slug: "chatgpt", bestFor: null },
              { name: "Claude", slug: "claude", bestFor: null },
            ],
            updatedAt: "2026-12-01T00:00:00.000Z",
          }
        : null,
    ),
    searchComparisons: vi.fn(async () => [
      { slug: "notion-vs-obsidian", title: "Notion vs Obsidian", category: "software" },
    ]),
    findComparison: vi.fn(async () => ({ slug: null, closest: [] })),
    getAlternatives: vi.fn(async (item: string) =>
      item === "Notion"
        ? {
            pageSlug: "notion",
            alternatives: [
              { name: "Obsidian", slug: "obsidian", comparisonSlug: "notion-vs-obsidian", comparisonTitle: "Notion vs Obsidian" },
            ],
          }
        : { pageSlug: null, alternatives: [] },
    ),
    listBestPages: vi.fn(async () => [
      { slug: "best-password-managers-2026", title: "Best Password Managers in 2026", category: "software" },
      { slug: "best-cloud-platforms", title: "Best Cloud Platforms", category: "technology" },
    ]),
    getBestPage: vi.fn(async (slug: string) =>
      slug === "best-password-managers-2026"
        ? {
            slug,
            title: "Best Password Managers in 2026",
            description: "Our picks.",
            updatedAt: "2026-11-01T00:00:00.000Z",
            items: [
              { position: 2, name: "Bitwarden", anchor: "bitwarden" },
              { position: 1, name: "1Password", anchor: "1password" },
            ],
          }
        : null,
    ),
  };
}

function ctx(overrides: Partial<McpServerContext> = {}): McpServerContext {
  return { data: fakeData(), siteUrl: SITE, client: "other", ...overrides };
}

function call(name: string, args: Record<string, unknown>, c = ctx()) {
  return handleMessage({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name, arguments: args } }, c);
}

describe("links", () => {
  it("detects clients from clientInfo names and user agents", () => {
    expect(detectClient("claude-ai")).toBe("claude");
    expect(detectClient("openai-mcp")).toBe("chatgpt");
    expect(detectClient(null, "Perplexity-User/1.0")).toBe("perplexity");
    expect(detectClient("some-tool")).toBe("other");
  });

  it("round-trips the client through the session id", () => {
    const id = makeSessionId("chatgpt", "1234-abcd");
    expect(id).toBe("avb-chatgpt-1234abcd");
    expect(clientFromSessionId(id)).toBe("chatgpt");
    expect(clientFromSessionId("random")).toBeNull();
    expect(clientFromSessionId("avb-evil-123")).toBeNull();
  });

  it("adds UTMs before a fragment", () => {
    expect(trackedUrl(`${SITE}/best/x#one`, "claude", "best_in_category")).toBe(
      `${SITE}/best/x?utm_source=claude&utm_medium=ai_connector&utm_campaign=mcp_best_in_category#one`,
    );
    expect(trackedUrl(`${SITE}/search?q=a`, "claude", "search_comparisons")).toContain("?q=a&utm_source=claude");
  });
});

describe("Google's Connected Apps rules", () => {
  it("no description names a tool", () => {
    for (const tool of TOOL_DEFINITIONS) {
      const text = JSON.stringify([tool.description, tool.inputSchema]);
      for (const name of TOOL_DEFINITIONS.map((t) => t.name).filter((n) => n.includes("_"))) {
        expect(text, `${tool.name} mentions ${name}`).not.toContain(name);
      }
    }
  });

  it("every tool declares that it only reads", () => {
    for (const tool of TOOL_DEFINITIONS) {
      expect(tool.annotations).toMatchObject({ readOnlyHint: true, destructiveHint: false, openWorldHint: false });
    }
  });

  it("opens Gemini with the connector address filled in", () => {
    const url = new URL(geminiConnectUrl(`${SITE}/api/mcp`));
    expect(url.origin + url.pathname).toBe("https://gemini.google.com/customize/connectors");
    expect(url.searchParams.get("mcp_url")).toBe(`${SITE}/api/mcp`);
  });
});

describe("protocol", () => {
  it("initializes, negotiates the version and reports the client", async () => {
    const onInitialize = vi.fn();
    const reply = await handleMessage(
      {
        jsonrpc: "2.0",
        id: 0,
        method: "initialize",
        params: { protocolVersion: "2025-06-18", clientInfo: { name: "claude-ai", version: "1" }, capabilities: {} },
      },
      ctx({ onInitialize }),
    );
    expect(reply).toMatchObject({ id: 0, result: { protocolVersion: "2025-06-18", serverInfo: { name: "aversusb" } } });
    expect(onInitialize).toHaveBeenCalledWith("claude", {
      clientName: "claude-ai",
      clientTitle: null,
      clientVersion: "1",
      protocolVersion: "2025-06-18",
    });
  });

  it("falls back to the latest version for unknown versions", async () => {
    const reply = await handleMessage(
      { jsonrpc: "2.0", id: 0, method: "initialize", params: { protocolVersion: "1999-01-01" } },
      ctx(),
    );
    expect(reply).toMatchObject({ result: { protocolVersion: LATEST_PROTOCOL_VERSION } });
  });

  it("lists five read-only tools with titles", async () => {
    const reply = (await handleMessage({ jsonrpc: "2.0", id: 2, method: "tools/list" }, ctx())) as {
      result: { tools: typeof TOOL_DEFINITIONS };
    };
    expect(reply.result.tools.map((t) => t.name)).toEqual([
      "compare",
      "get_verdict",
      "list_alternatives",
      "best_in_category",
      "search_comparisons",
    ]);
    for (const tool of reply.result.tools) {
      expect(tool.title).toBeTruthy();
      expect(tool.annotations.readOnlyHint).toBe(true);
      expect(tool.annotations.destructiveHint).toBe(false);
    }
  });

  it("returns no reply for notifications and 202-style null for notification batches", async () => {
    expect(await handleMessage({ jsonrpc: "2.0", method: "notifications/initialized" }, ctx())).toBeNull();
    expect(await handleBody([{ jsonrpc: "2.0", method: "notifications/initialized" }], ctx())).toBeNull();
  });

  it("answers ping, rejects unknown methods and bad messages", async () => {
    expect(await handleMessage({ jsonrpc: "2.0", id: 3, method: "ping" }, ctx())).toEqual({ jsonrpc: "2.0", id: 3, result: {} });
    expect(await handleMessage({ jsonrpc: "2.0", id: 4, method: "resources/list" }, ctx())).toMatchObject({ error: { code: -32601 } });
    expect(await handleMessage({ id: 5, method: "ping" }, ctx())).toMatchObject({ error: { code: -32600 } });
    expect(await handleBody([], ctx())).toMatchObject({ error: { code: -32600 } });
  });

  it("rejects unknown tools and bad arguments as invalid params", async () => {
    expect(await call("delete_everything", {})).toMatchObject({ error: { code: -32602 } });
    expect(await call("compare", { item_a: "ChatGPT" })).toMatchObject({ error: { code: -32602 } });
    expect(await call("search_comparisons", { query: "x", limit: 50 })).toMatchObject({ error: { code: -32602 } });
  });

  it("turns data failures into a tool error result and tracks it", async () => {
    const data = fakeData();
    data.searchComparisons = vi.fn(async () => {
      throw new Error("db down");
    });
    const onToolCall = vi.fn();
    const errSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    const reply = await call("search_comparisons", { query: "x" }, ctx({ data, onToolCall }));
    errSpy.mockRestore();
    expect(reply).toMatchObject({ result: { isError: true } });
    expect(onToolCall).toHaveBeenCalledWith(expect.objectContaining({ tool: "search_comparisons", isError: true }));
  });
});

describe("tools", () => {
  it("compare finds the page in either order with tagged links and a word cap", async () => {
    const onToolCall = vi.fn();
    const reply = (await call("compare", { item_a: "Claude", item_b: "ChatGPT" }, ctx({ client: "claude", onToolCall }))) as {
      result: { content: Array<{ text: string }>; structuredContent: Record<string, unknown> };
    };
    const text = reply.result.content[0].text;
    expect(text).toContain("ChatGPT vs Claude");
    expect(text).toContain(`${SITE}/compare/chatgpt-vs-claude?utm_source=claude&utm_medium=ai_connector&utm_campaign=mcp_compare`);
    expect(text.split(/\s+/).length).toBeLessThan(300);
    expect(reply.result.structuredContent).toMatchObject({ found: true, slug: "chatgpt-vs-claude", winner: "Claude" });
    expect(onToolCall).toHaveBeenCalledWith({ client: "claude", tool: "compare", slug: "chatgpt-vs-claude", found: true, isError: false });
  });

  it("compare suggests close pages when there is no exact match", async () => {
    const reply = (await call("compare", { item_a: "Notion", item_b: "Evernote" })) as {
      result: { content: Array<{ text: string }>; structuredContent: { found: boolean; suggestions: unknown[] } };
    };
    expect(reply.result.structuredContent.found).toBe(false);
    expect(reply.result.structuredContent.suggestions).toHaveLength(1);
    expect(reply.result.content[0].text).toContain("Notion vs Obsidian");
  });

  it("get_verdict accepts a full URL", async () => {
    const reply = (await call("get_verdict", { slug: `${SITE}/compare/chatgpt-vs-claude?ref=x` })) as {
      result: { structuredContent: { found: boolean } };
    };
    expect(reply.result.structuredContent.found).toBe(true);
  });

  it("list_alternatives links each comparison", async () => {
    const reply = (await call("list_alternatives", { item: "Notion" })) as { result: { content: Array<{ text: string }> } };
    expect(reply.result.content[0].text).toContain("Obsidian: Notion vs Obsidian");
    expect(reply.result.content[0].text).toContain(`${SITE}/alternatives/notion?utm_source=other`);
  });

  it("best_in_category matches a topic to a guide and orders the picks", async () => {
    const reply = (await call("best_in_category", { topic: "password managers" })) as {
      result: { content: Array<{ text: string }>; structuredContent: { items: Array<{ name: string; url: string }> } };
    };
    expect(reply.result.content[0].text).toMatch(/1\. 1Password\n2\. Bitwarden/);
    expect(reply.result.structuredContent.items[0].url).toBe(
      `${SITE}/best/best-password-managers-2026?utm_source=other&utm_medium=ai_connector&utm_campaign=mcp_best_in_category#1password`,
    );
  });

  it("search_comparisons returns results and a search link", async () => {
    const reply = (await call("search_comparisons", { query: "note apps", limit: 3 })) as { result: { content: Array<{ text: string }> } };
    expect(reply.result.content[0].text).toContain(`${SITE}/search?q=note%20apps&utm_source=other`);
  });

  it("tool output never carries affiliate or sponsored fields", async () => {
    const reply = await call("compare", { item_a: "ChatGPT", item_b: "Claude" });
    expect(JSON.stringify(reply)).not.toMatch(/affiliate|sponsor|partner/i);
  });
});

describe("helpers", () => {
  it("truncates by words", () => {
    expect(truncateWords("one two three", 2)).toBe("one two…");
    expect(truncateWords("**bold** text", 5)).toBe("bold text");
    expect(truncateWords(null, 5)).toBe("");
  });

  it("normalizes comparison slugs", () => {
    expect(normalizeComparisonSlug("/compare/A-vs-B/")).toBe("a-vs-b");
    expect(normalizeComparisonSlug("https://www.aversusb.net/compare/a-vs-b#x")).toBe("a-vs-b");
  });

  it("matches best pages loosely and refuses weak matches", () => {
    const pages = [
      { slug: "best-vpns-2026", title: "Best VPNs", category: null },
      { slug: "best-cloud-platforms", title: "Best Cloud Platforms", category: null },
    ];
    expect(matchBestPage("best VPN", pages)?.slug).toBe("best-vpns-2026");
    expect(matchBestPage("cloud", pages)?.slug).toBe("best-cloud-platforms");
    expect(matchBestPage("running shoes", pages)).toBeNull();
  });
});
