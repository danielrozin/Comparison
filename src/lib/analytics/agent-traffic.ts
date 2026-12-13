// Counts AI agents and API callers server-side, so step 2 (API keys and
// paid tiers) can be priced from real use.
//
// Client-side PostHog never sees bots: crawlers and agent fetchers do not run
// our JavaScript. The middleware therefore sends one PostHog event per
// request from a known AI agent (`ai_agent_visit`) and one per external call
// to a machine-readable endpoint (`api_called`).
//
// What is recorded: the agent and its operator, the agent's claimed
// Signature-Agent host (Web Bot Auth; not verified here), the raw user agent
// (cut to 200 characters), the path without its query string, the HTTP
// method and whether an API key was sent. Never the visitor's IP address,
// the key itself, or anything in the query string (search terms live there).
//
// Edge-safe: no Node APIs, only fetch.

export type AgentPurpose = "user_fetch" | "search" | "training" | "agent";

export type AgentInfo = {
  /** Stable name for PostHog breakdowns, e.g. "chatgpt-user". */
  agent: string;
  /** Company that runs it: openai, anthropic, google, meta, perplexity, ... */
  operator: string;
  /** user_fetch: a person asked an assistant to read the page right now. */
  purpose: AgentPurpose;
};

// Order matters: the first match wins, so specific names come before broad ones.
const AGENT_PATTERNS: Array<[RegExp, AgentInfo]> = [
  [/ChatGPT-User/i, { agent: "chatgpt-user", operator: "openai", purpose: "user_fetch" }],
  [/OAI-SearchBot/i, { agent: "oai-searchbot", operator: "openai", purpose: "search" }],
  [/ChatGPT Agent|ChatGPT-Agent/i, { agent: "chatgpt-agent", operator: "openai", purpose: "agent" }],
  [/GPTBot/i, { agent: "gptbot", operator: "openai", purpose: "training" }],
  [/Claude-User/i, { agent: "claude-user", operator: "anthropic", purpose: "user_fetch" }],
  [/Claude-SearchBot/i, { agent: "claude-searchbot", operator: "anthropic", purpose: "search" }],
  [/ClaudeBot/i, { agent: "claudebot", operator: "anthropic", purpose: "training" }],
  [/Google-Agent|GoogleAgent/i, { agent: "google-agent", operator: "google", purpose: "agent" }],
  [/Google-CloudVertexBot/i, { agent: "google-cloudvertexbot", operator: "google", purpose: "user_fetch" }],
  [/Meta-ExternalFetcher/i, { agent: "meta-externalfetcher", operator: "meta", purpose: "user_fetch" }],
  [/Meta-ExternalAgent/i, { agent: "meta-externalagent", operator: "meta", purpose: "training" }],
  [/Perplexity-User/i, { agent: "perplexity-user", operator: "perplexity", purpose: "user_fetch" }],
  [/PerplexityBot/i, { agent: "perplexitybot", operator: "perplexity", purpose: "search" }],
  [/MistralAI-User/i, { agent: "mistralai-user", operator: "mistral", purpose: "user_fetch" }],
  [/DuckAssistBot/i, { agent: "duckassistbot", operator: "duckduckgo", purpose: "user_fetch" }],
  [/Amzn-User/i, { agent: "amzn-user", operator: "amazon", purpose: "user_fetch" }],
];

// Agents that sign requests (Web Bot Auth) but browse with a normal browser
// user agent, keyed by the Signature-Agent host.
const SIGNED_AGENT_HOSTS: Record<string, AgentInfo> = {
  "chatgpt.com": { agent: "chatgpt-agent", operator: "openai", purpose: "agent" },
};

const MAX_UA_LENGTH = 200;

/**
 * Host named in a Signature-Agent header. Accepts the bare form
 * (`"https://chatgpt.com"`) and the dictionary form (`sig1="https://chatgpt.com"`).
 */
export function signatureAgentHost(header: string | null | undefined): string | null {
  if (!header) return null;
  const match = header.match(/https:\/\/[^"\s,;]+/i);
  if (!match) return null;
  try {
    return new URL(match[0]).hostname.toLowerCase();
  } catch {
    return null;
  }
}

/** Known AI agent behind a request, from its user agent or Signature-Agent host. */
export function classifyAgent(
  userAgent: string | null | undefined,
  signatureHost?: string | null,
): AgentInfo | null {
  if (userAgent) {
    for (const [pattern, info] of AGENT_PATTERNS) {
      if (pattern.test(userAgent)) return info;
    }
  }
  if (signatureHost && SIGNED_AGENT_HOSTS[signatureHost]) {
    return SIGNED_AGENT_HOSTS[signatureHost];
  }
  return null;
}

// Machine-readable endpoints counted as API calls: the middleware's content
// APIs plus reviews. /api/mcp is left out because it records its own event.
export const COUNTED_API_PREFIXES = [
  "/api/knowledge-graph/",
  "/api/comparisons/",
  "/api/faq/",
  "/api/blog",
  "/api/openapi",
  "/api/sitemap",
  "/api/answer/",
  "/api/context",
  "/api/llms",
  "/api/llms-full",
  "/api/oembed",
  "/api/reviews/",
  "/api/v1/",
];

// Account, payment and site-internal endpoints: they carry emails and keys
// or run our own generation, and are not what agents would pay for.
const NOT_COUNTED_API_PREFIXES = [
  "/api/v1/keys",
  "/api/v1/embed-partners",
  "/api/v1/stripe",
  "/api/comparisons/generate",
  "/api/comparisons/poll",
  "/api/blog/generate",
];

/** "v1/compare", "comparisons", "answer": the endpoint without its slug. */
export function apiEndpoint(pathname: string): string {
  const parts = pathname.replace(/^\/api\//, "").split("/").filter(Boolean);
  if (parts[0] === "v1") return parts.slice(0, 2).join("/");
  return parts[0] ?? "";
}

export type AgentTrafficInput = {
  pathname: string;
  method: string;
  userAgent: string | null;
  signatureAgent: string | null;
  /** Sec-Fetch-Site. "same-origin" means our own pages called it. */
  fetchSite: string | null;
  hasApiKey: boolean;
};

export type AgentTrafficEvent = {
  event: "ai_agent_visit" | "api_called";
  distinctId: string;
  properties: Record<string, string | boolean | null>;
};

/** The PostHog event for this request, or null when it should not be counted. */
export function agentTrafficEvent(input: AgentTrafficInput): AgentTrafficEvent | null {
  const { pathname, method } = input;
  if (method === "OPTIONS") return null;
  // /api/mcp records mcp_tool_called itself.
  if (pathname.startsWith("/api/mcp")) return null;

  const signatureHost = signatureAgentHost(input.signatureAgent);
  const agent = classifyAgent(input.userAgent, signatureHost);

  const isApi =
    COUNTED_API_PREFIXES.some((p) => pathname === p || pathname.startsWith(p)) &&
    !NOT_COUNTED_API_PREFIXES.some((p) => pathname.startsWith(p));
  // Our own pages fetch some of these endpoints from the browser.
  const fromOurPages = input.fetchSite === "same-origin";

  if (pathname.startsWith("/api/") && !(isApi && !fromOurPages)) {
    return null;
  }
  if (!isApi && !agent) return null;

  const properties: Record<string, string | boolean | null> = {
    agent: agent?.agent ?? null,
    agent_operator: agent?.operator ?? null,
    agent_purpose: agent?.purpose ?? null,
    signature_agent: signatureHost,
    user_agent: input.userAgent ? input.userAgent.slice(0, MAX_UA_LENGTH) : null,
    path: pathname,
    method,
    $process_person_profile: false,
    $geoip_disable: true,
  };

  if (isApi) {
    properties.endpoint = apiEndpoint(pathname);
    properties.has_api_key = input.hasApiKey;
    return {
      event: "api_called",
      distinctId: `api_${agent?.agent ?? "unknown"}`,
      properties,
    };
  }

  return {
    event: "ai_agent_visit",
    distinctId: `agent_${agent!.agent}`,
    properties,
  };
}

/** Send one event to PostHog's capture endpoint. Never throws. */
export async function sendAgentTrafficEvent(
  evt: AgentTrafficEvent,
  opts: { token: string; host?: string; fetchImpl?: typeof fetch },
): Promise<void> {
  const host = (opts.host || "https://us.i.posthog.com").replace(/\/$/, "");
  const doFetch = opts.fetchImpl ?? fetch;
  try {
    await doFetch(`${host}/i/v0/e/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        api_key: opts.token,
        event: evt.event,
        distinct_id: evt.distinctId,
        properties: evt.properties,
        timestamp: new Date().toISOString(),
      }),
    });
  } catch (err) {
    console.error("[agent-traffic] capture failed:", err);
  }
}
