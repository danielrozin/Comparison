import { describe, it, expect } from "vitest";
import {
  AI_CATALOG_MEDIA_TYPE,
  MCP_ENTRY_IDENTIFIER,
  SERVER_CARD_MEDIA_TYPE,
  SERVER_CARD_SCHEMA,
  buildAiCatalog,
  buildServerCard,
} from "../discovery";
import { discoveryJsonResponse, discoveryOptionsResponse } from "../discovery-response";
import { SERVER_INFO, SUPPORTED_PROTOCOL_VERSIONS } from "../server";
import { TOOL_DEFINITIONS } from "../tools";

const SITE = "https://www.aversusb.net";

describe("ARD catalog", () => {
  const catalog = buildAiCatalog(SITE);
  const entry = catalog.entries[0];

  it("has one entry for the MCP connector that points at the server card", () => {
    expect(catalog.entries).toHaveLength(1);
    expect(entry.type).toBe(SERVER_CARD_MEDIA_TYPE);
    expect(entry.url).toBe(`${SITE}/api/mcp/server-card`);
    expect("data" in entry).toBe(false);
  });

  it("meets the checks Chrome Lighthouse's ARD audit runs", () => {
    // urn:air:<publisher>:<namespace>:<name>, lowercase
    expect(entry.identifier).toBe(MCP_ENTRY_IDENTIFIER);
    expect(entry.identifier).toMatch(/^urn:air:[a-z0-9.-]+:[a-z0-9._-]+:[a-z0-9._-]+$/);
    expect(entry.displayName.length).toBeGreaterThan(0);
    expect(entry.representativeQueries.length).toBeGreaterThanOrEqual(2);
    expect(entry.representativeQueries.length).toBeLessThanOrEqual(5);
    expect(entry.representativeQueries.every((q) => typeof q === "string" && q.length > 0)).toBe(true);
    expect("collections" in catalog).toBe(false);
  });

  it("lists the live tools as capabilities and the host with a display name", () => {
    expect(entry.capabilities).toEqual(TOOL_DEFINITIONS.map((t) => t.name));
    expect(catalog.host.displayName).toBe("A Versus B");
    expect(catalog.specVersion).toBe("1.0");
  });
});

describe("MCP server card", () => {
  const card = buildServerCard(SITE);

  it("has the required fields in the schema's format", () => {
    expect(card.$schema).toBe(SERVER_CARD_SCHEMA);
    expect(card.name).toMatch(/^[a-zA-Z0-9.-]+\/[a-zA-Z0-9._-]+$/);
    expect(card.version).toBe(SERVER_INFO.version);
    expect(card.description.length).toBeGreaterThan(0);
    expect(card.description.length).toBeLessThanOrEqual(100);
  });

  it("matches what the live server reports once connected", () => {
    expect(card.name.split("/")[1]).toBe(SERVER_INFO.name);
    expect(card.title).toBe(SERVER_INFO.title);
    expect(card.remotes).toEqual([
      {
        type: "streamable-http",
        url: `${SITE}/api/mcp`,
        supportedProtocolVersions: SUPPORTED_PROTOCOL_VERSIONS,
      },
    ]);
  });
});

describe("discovery responses", () => {
  const doc = buildAiCatalog(SITE);

  it("serves JSON with the media type, CORS, caching and an ETag", async () => {
    const res = discoveryJsonResponse(new Request(`${SITE}/.well-known/ard.json`), doc, AI_CATALOG_MEDIA_TYPE);
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toBe("application/ai-catalog+json; charset=utf-8");
    expect(res.headers.get("access-control-allow-origin")).toBe("*");
    expect(res.headers.get("access-control-expose-headers")).toBe("ETag");
    expect(res.headers.get("cache-control")).toBe("public, max-age=3600");
    expect(res.headers.get("etag")).toMatch(/^"[0-9a-f]{32}"$/);
    expect(JSON.parse(await res.text())).toEqual(doc);
  });

  it("answers 304 when If-None-Match carries the current ETag", () => {
    const first = discoveryJsonResponse(new Request(`${SITE}/x`), doc, AI_CATALOG_MEDIA_TYPE);
    const etag = first.headers.get("etag")!;
    const again = discoveryJsonResponse(
      new Request(`${SITE}/x`, { headers: { "If-None-Match": `W/${etag}, "other"` } }),
      doc,
      AI_CATALOG_MEDIA_TYPE,
    );
    expect(again.status).toBe(304);
    expect(again.headers.get("etag")).toBe(etag);
    const stale = discoveryJsonResponse(
      new Request(`${SITE}/x`, { headers: { "If-None-Match": '"old"' } }),
      doc,
      AI_CATALOG_MEDIA_TYPE,
    );
    expect(stale.status).toBe(200);
  });

  it("answers CORS preflight", () => {
    const res = discoveryOptionsResponse();
    expect(res.status).toBe(204);
    expect(res.headers.get("access-control-allow-methods")).toContain("GET");
  });
});
