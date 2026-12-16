// Agent discovery documents for the A Versus B MCP connector.
//
// Two documents let AI agents find the connector without being told its URL:
//
// 1. The Agentic Resource Discovery (ARD) catalog, served at
//    /.well-known/ard.json and /.well-known/ai-catalog.json
//    (media type application/ai-catalog+json). Spec:
//    https://github.com/ards-project/ard-spec
//    Chrome Lighthouse's "ARD" audit reads /.well-known/ard.json.
//
// 2. The MCP Server Card, served at /api/mcp/server-card
//    (media type application/mcp-server-card+json), the location the
//    Server Card extension recommends for a Streamable HTTP server. Spec:
//    https://github.com/modelcontextprotocol/experimental-ext-server-card
//    The ARD entry points at this card.
//
// Both are built from the same constants the live server uses, so the card
// never disagrees with what a client sees after it connects. Pure module:
// no framework or database imports, so it can be unit tested on its own.

import { SERVER_INFO, SUPPORTED_PROTOCOL_VERSIONS } from "./server";
import { TOOL_DEFINITIONS } from "./tools";

export const AI_CATALOG_MEDIA_TYPE = "application/ai-catalog+json";
export const SERVER_CARD_MEDIA_TYPE = "application/mcp-server-card+json";
export const SERVER_CARD_SCHEMA =
  "https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json";

// urn:air:<publisher>:<name>:<kind>. Lowercase, stable: agents and registries
// key on it, so never change it once published.
export const MCP_ENTRY_IDENTIFIER = "urn:air:aversusb.net:comparisons:mcp";

const DESCRIPTION =
  "Read-only comparisons from A Versus B: verdicts, key differences, alternatives and best-of picks for products, services and more. Each answer is short and links to the full page. No sign-in needed.";

// The Server Card schema caps description at 100 characters.
const CARD_DESCRIPTION = "Comparisons, verdicts and alternatives from A Versus B, each linking to the full page.";

export function mcpUrl(siteUrl: string): string {
  return `${siteUrl}/api/mcp`;
}

export function serverCardUrl(siteUrl: string): string {
  return `${siteUrl}/api/mcp/server-card`;
}

export function buildServerCard(siteUrl: string) {
  return {
    $schema: SERVER_CARD_SCHEMA,
    // Reverse-DNS namespace plus the runtime serverInfo.name ("aversusb").
    name: `net.aversusb/${SERVER_INFO.name}`,
    version: SERVER_INFO.version,
    title: SERVER_INFO.title,
    description: CARD_DESCRIPTION,
    websiteUrl: `${siteUrl}/connectors`,
    remotes: [
      {
        type: "streamable-http",
        url: mcpUrl(siteUrl),
        supportedProtocolVersions: [...SUPPORTED_PROTOCOL_VERSIONS],
      },
    ],
  };
}

export function buildAiCatalog(siteUrl: string) {
  return {
    specVersion: "1.0",
    host: {
      displayName: SERVER_INFO.title,
      documentationUrl: `${siteUrl}/connectors`,
    },
    entries: [
      {
        identifier: MCP_ENTRY_IDENTIFIER,
        displayName: `${SERVER_INFO.title} comparisons`,
        type: SERVER_CARD_MEDIA_TYPE,
        url: serverCardUrl(siteUrl),
        description: DESCRIPTION,
        version: SERVER_INFO.version,
        capabilities: TOOL_DEFINITIONS.map((t) => t.name),
        representativeQueries: [
          "Compare iPhone 17 vs Samsung Galaxy S26",
          "Which is better for writing, ChatGPT or Claude?",
          "What are the best alternatives to Notion?",
          "Best VPN for streaming",
        ],
        tags: ["comparisons", "reviews", "shopping", "products", "software"],
      },
    ],
  };
}
