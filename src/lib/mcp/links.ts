// Client detection and tagged links for the A Versus B MCP connector.
//
// Every link a connector tool returns carries UTMs so PostHog can count
// visits from each AI client:
//   ?utm_source={client}&utm_medium=ai_connector&utm_campaign=mcp_{tool}

export const MCP_CLIENTS = [
  "claude",
  "chatgpt",
  "perplexity",
  "gemini",
  "copilot",
  "cursor",
  "grok",
  "mistral",
  "muse",
  "manus",
  "vscode",
  "other",
] as const;

export type McpClient = (typeof MCP_CLIENTS)[number];

const CLIENT_PATTERNS: Array<[McpClient, RegExp]> = [
  ["claude", /claude|anthropic/i],
  ["chatgpt", /chatgpt|openai/i],
  ["perplexity", /perplexity/i],
  ["gemini", /gemini|google/i],
  ["copilot", /copilot|microsoft/i],
  ["cursor", /cursor/i],
  ["grok", /grok|\bx\.?ai\b/i],
  ["mistral", /mistral|le ?chat/i],
  ["muse", /\bmuse\b|\bmeta-?(ai|external)/i],
  ["manus", /\bmanus\b/i],
  ["vscode", /visual studio code|\bvs ?code\b/i],
];

/** Map an MCP clientInfo.name or a User-Agent string to a known client. */
export function detectClient(...hints: Array<string | null | undefined>): McpClient {
  for (const hint of hints) {
    if (!hint) continue;
    for (const [client, pattern] of CLIENT_PATTERNS) {
      if (pattern.test(hint)) return client;
    }
  }
  return "other";
}

export function isMcpClient(value: string): value is McpClient {
  return (MCP_CLIENTS as readonly string[]).includes(value);
}

/**
 * Session ids carry the client so later stateless requests can still be
 * attributed: "avb-{client}-{random}". Clients echo it back in the
 * Mcp-Session-Id header after initialize.
 */
export function makeSessionId(client: McpClient, random: string): string {
  return `avb-${client}-${random.replace(/[^a-zA-Z0-9]/g, "").slice(0, 32)}`;
}

export function clientFromSessionId(sessionId: string | null | undefined): McpClient | null {
  const match = sessionId?.match(/^avb-([a-z]+)-/);
  if (!match) return null;
  return isMcpClient(match[1]) ? match[1] : null;
}

/** Add connector UTMs to an absolute site URL. Keeps any #fragment at the end. */
export function trackedUrl(url: string, client: McpClient, tool: string): string {
  const [base, fragment] = url.split("#", 2);
  const sep = base.includes("?") ? "&" : "?";
  const params = new URLSearchParams({
    utm_source: client,
    utm_medium: "ai_connector",
    utm_campaign: `mcp_${tool}`,
  });
  return `${base}${sep}${params.toString()}${fragment ? `#${fragment}` : ""}`;
}

/** Opens Gemini's "Connect to an MCP server" box with the address filled in. The visitor still confirms it there. */
export function geminiConnectUrl(mcpUrl: string): string {
  return `https://gemini.google.com/customize/connectors?mcp_url=${encodeURIComponent(mcpUrl)}`;
}
