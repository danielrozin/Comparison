import { describe, it, expect } from "vitest";
import { connectorAssistants } from "../assistants";

const MCP_URL = "https://www.aversusb.net/api/mcp";
const list = connectorAssistants(MCP_URL, "A Versus B");
const byId = (id: string) => list.find((a) => a.id === id)!;

describe("assistants on /connectors", () => {
  it("gives every assistant its own anchor and steps", () => {
    expect(new Set(list.map((a) => a.id)).size).toBe(list.length);
    for (const a of list) {
      expect(a.id).toMatch(/^[a-z][a-z-]*$/);
      expect(a.steps.length).toBeGreaterThan(0);
    }
  });

  it("has a block for each assistant the home page links to", () => {
    for (const id of ["claude", "chatgpt", "gemini", "grok", "cursor"]) expect(byId(id)).toBeDefined();
  });

  it("fills in Claude's box with our name and address", () => {
    const url = new URL(byId("claude").action!.href);
    expect(url.origin + url.pathname).toBe("https://claude.ai/customize/connectors");
    expect(url.searchParams.get("modal")).toBe("add-custom-connector");
    expect(url.searchParams.get("connectorName")).toBe("A Versus B");
    expect(url.searchParams.get("connectorUrl")).toBe(MCP_URL);
  });

  it("hands VS Code a remote server it can install", () => {
    const url = new URL(byId("vscode").action!.href);
    expect(url.origin + url.pathname).toBe("https://vscode.dev/redirect");
    const inner = url.searchParams.get("url")!;
    expect(inner.startsWith("vscode:mcp/install?")).toBe(true);
    expect(JSON.parse(decodeURIComponent(inner.slice("vscode:mcp/install?".length)))).toEqual({
      name: "a-versus-b",
      type: "http",
      url: MCP_URL,
    });
  });

  it("only links to https pages, and offers the address wherever the steps ask for it", () => {
    for (const a of list) {
      if (a.action) expect(a.action.href.startsWith("https://")).toBe(true);
      if (a.steps.some((s) => /paste/i.test(s))) expect(a.copyAddress).toBe(true);
    }
  });

  it("calls only Cursor a listing: the others are added by hand", () => {
    expect(list.filter((a) => a.action?.kind === "listing").map((a) => a.id)).toEqual(["cursor"]);
    for (const a of list) {
      expect([...a.steps, a.limits ?? "", a.action?.label ?? ""].join(" ")).not.toMatch(/official|approved|verified|partner/i);
    }
  });
});
