import { describe, it, expect, vi } from "vitest";
import { handleMessage, isUnsupportedVersionRequest, SUPPORTED_PROTOCOL_VERSIONS, type McpServerContext } from "../server";
import { MCP_CLIENTS, clientFromSessionId, detectClient, makeSessionId } from "../links";

function initialize(clientInfo: Record<string, unknown> | undefined, client: McpServerContext["client"]) {
  const onInitialize = vi.fn();
  const ctx = { data: {}, siteUrl: "https://www.aversusb.net", client, onInitialize } as unknown as McpServerContext;
  return handleMessage(
    { jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-06-18", capabilities: {}, clientInfo } },
    ctx,
  ).then(() => onInitialize.mock.calls[0]?.[0]);
}

describe("telling AI assistants apart", () => {
  it.each([
    ["grok", "Grok"],
    ["grok", "grok-bot"],
    ["grok", "xAI"],
    ["mistral", "mistral-connectors"],
    ["mistral", "MistralAI-User/1.0"],
    ["mistral", "Le Chat"],
    ["muse", "Muse"],
    ["muse", "meta-externalfetcher/1.1"],
    ["manus", "Manus"],
    ["vscode", "Visual Studio Code"],
    ["cursor", "cursor-vscode"],
    ["perplexity", "Perplexity"],
    ["gemini", "Google"],
    ["claude", "Anthropic/ClaudeAI"],
  ])("counts %s for %s", (client, hint) => {
    expect(detectClient(hint)).toBe(client);
  });

  it.each(["some-tool", "museum-guide", "metadata-reader", "maxair", "manuscript"])("leaves %s as other", (hint) => {
    expect(detectClient(hint)).toBe("other");
  });

  it("keeps every client through the session id", () => {
    for (const client of MCP_CLIENTS) {
      expect(clientFromSessionId(makeSessionId(client, "1234-abcd"))).toBe(client);
    }
  });

  it("uses the User-Agent when the client's own name is unknown", async () => {
    expect(await initialize({ name: "connected-apps", version: "1" }, "gemini")).toBe("gemini");
    expect(await initialize(undefined, "gemini")).toBe("gemini");
    expect(await initialize({ name: "some-tool", version: "1" }, "other")).toBe("other");
  });

  it("prefers a known name over the User-Agent", async () => {
    expect(await initialize({ name: "Grok", version: "1" }, "claude")).toBe("grok");
  });
});

describe("assistants on a newer protocol version", () => {
  const list = { jsonrpc: "2.0", id: 1, method: "tools/list" };

  it("refuses a version we don't speak, so the assistant falls back to initialize", () => {
    expect(isUnsupportedVersionRequest("2026-07-28", list)).toBe(true);
    expect(isUnsupportedVersionRequest("2026-07-28", { ...list, method: "server/discover" })).toBe(true);
    expect(isUnsupportedVersionRequest("2026-07-28", { ...list, method: "initialize" })).toBe(false);
  });

  it("serves every version we speak, and requests that name none", () => {
    for (const version of SUPPORTED_PROTOCOL_VERSIONS) {
      expect(isUnsupportedVersionRequest(version, list)).toBe(false);
    }
    expect(isUnsupportedVersionRequest(null, list)).toBe(false);
  });
});
