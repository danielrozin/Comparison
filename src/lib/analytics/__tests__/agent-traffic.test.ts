import { describe, expect, it, vi } from "vitest";
import {
  agentTrafficEvent,
  apiEndpoint,
  classifyAgent,
  sendAgentTrafficEvent,
  signatureAgentHost,
  type AgentTrafficInput,
} from "../agent-traffic";

const BROWSER_UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36";

function input(over: Partial<AgentTrafficInput>): AgentTrafficInput {
  return {
    pathname: "/compare/notion-vs-obsidian",
    method: "GET",
    userAgent: BROWSER_UA,
    signatureAgent: null,
    fetchSite: null,
    hasApiKey: false,
    ...over,
  };
}

describe("classifyAgent", () => {
  it.each([
    ["Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot", "chatgpt-user", "openai"],
    ["Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; OAI-SearchBot/1.0; +https://openai.com/searchbot", "oai-searchbot", "openai"],
    ["Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; GPTBot/1.1; +https://openai.com/gptbot)", "gptbot", "openai"],
    ["Mozilla/5.0 (compatible; Claude-User/1.0; +Claude-User@anthropic.com)", "claude-user", "anthropic"],
    ["Mozilla/5.0 (compatible; Claude-SearchBot/1.0; +https://www.anthropic.com)", "claude-searchbot", "anthropic"],
    ["Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; ClaudeBot/1.0; +claudebot@anthropic.com)", "claudebot", "anthropic"],
    ["Mozilla/5.0 (compatible; Google-Agent)", "google-agent", "google"],
    ["meta-externalagent/1.1 (+https://developers.facebook.com/docs/sharing/webmasters/crawler)", "meta-externalagent", "meta"],
    ["meta-externalfetcher/1.1", "meta-externalfetcher", "meta"],
    ["Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; Perplexity-User/1.0; +https://perplexity.ai/perplexity-user)", "perplexity-user", "perplexity"],
  ])("%s", (ua, agent, operator) => {
    expect(classifyAgent(ua)).toMatchObject({ agent, operator });
  });

  it("returns null for a normal browser", () => {
    expect(classifyAgent(BROWSER_UA)).toBeNull();
    expect(classifyAgent(null)).toBeNull();
  });

  it("identifies ChatGPT agent by its Signature-Agent host", () => {
    expect(classifyAgent(BROWSER_UA, "chatgpt.com")).toMatchObject({ agent: "chatgpt-agent", purpose: "agent" });
  });
});

describe("signatureAgentHost", () => {
  it("reads the bare and dictionary forms", () => {
    expect(signatureAgentHost('"https://chatgpt.com"')).toBe("chatgpt.com");
    expect(signatureAgentHost('sig1="https://chatgpt.com/"')).toBe("chatgpt.com");
  });

  it("ignores missing or malformed values", () => {
    expect(signatureAgentHost(null)).toBeNull();
    expect(signatureAgentHost("nonsense")).toBeNull();
  });
});

describe("apiEndpoint", () => {
  it("drops the slug", () => {
    expect(apiEndpoint("/api/v1/compare")).toBe("v1/compare");
    expect(apiEndpoint("/api/v1/alternatives/chatgpt")).toBe("v1/alternatives");
    expect(apiEndpoint("/api/answer/notion-vs-obsidian")).toBe("answer");
  });
});

describe("agentTrafficEvent", () => {
  it("skips normal people browsing pages", () => {
    expect(agentTrafficEvent(input({}))).toBeNull();
  });

  it("counts an AI agent page visit without the query string", () => {
    const evt = agentTrafficEvent(
      input({ userAgent: "Mozilla/5.0 (compatible; Claude-User/1.0)" }),
    );
    expect(evt).toMatchObject({
      event: "ai_agent_visit",
      distinctId: "agent_claude-user",
      properties: {
        agent: "claude-user",
        agent_operator: "anthropic",
        agent_purpose: "user_fetch",
        path: "/compare/notion-vs-obsidian",
        $process_person_profile: false,
        $geoip_disable: true,
      },
    });
  });

  it("counts an external API call by any caller, with key presence only", () => {
    const evt = agentTrafficEvent(
      input({ pathname: "/api/v1/compare", userAgent: "python-requests/2.32", hasApiKey: true }),
    );
    expect(evt).toMatchObject({
      event: "api_called",
      distinctId: "api_unknown",
      properties: { endpoint: "v1/compare", has_api_key: true, user_agent: "python-requests/2.32", agent: null },
    });
    expect(JSON.stringify(evt)).not.toContain('"$ip"');
  });

  it("attributes an API call made by an AI agent", () => {
    const evt = agentTrafficEvent(
      input({ pathname: "/api/answer/notion-vs-obsidian", userAgent: "ChatGPT-User/1.0" }),
    );
    expect(evt).toMatchObject({ event: "api_called", distinctId: "api_chatgpt-user", properties: { endpoint: "answer" } });
  });

  it("skips our own pages calling the API, account endpoints, internal endpoints and the MCP route", () => {
    expect(agentTrafficEvent(input({ pathname: "/api/v1/trending", fetchSite: "same-origin" }))).toBeNull();
    expect(agentTrafficEvent(input({ pathname: "/api/v1/keys" }))).toBeNull();
    expect(agentTrafficEvent(input({ pathname: "/api/comparisons/generate", method: "POST" }))).toBeNull();
    expect(agentTrafficEvent(input({ pathname: "/api/mcp", method: "POST", userAgent: "Claude-User" }))).toBeNull();
    expect(agentTrafficEvent(input({ pathname: "/api/admin/stats", userAgent: "ClaudeBot" }))).toBeNull();
    expect(agentTrafficEvent(input({ pathname: "/api/v1/compare", method: "OPTIONS" }))).toBeNull();
  });

  it("cuts long user agents", () => {
    const evt = agentTrafficEvent(input({ pathname: "/api/v1/search", userAgent: "x".repeat(500) }));
    expect((evt?.properties.user_agent as string).length).toBe(200);
  });
});

describe("sendAgentTrafficEvent", () => {
  it("posts to PostHog's capture endpoint and never throws", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(new Response("{}"));
    const evt = agentTrafficEvent(input({ userAgent: "GPTBot/1.1" }))!;
    await sendAgentTrafficEvent(evt, { token: "phc_test", host: "https://us.i.posthog.com/", fetchImpl });
    expect(fetchImpl).toHaveBeenCalledOnce();
    const [url, init] = fetchImpl.mock.calls[0];
    expect(url).toBe("https://us.i.posthog.com/i/v0/e/");
    const body = JSON.parse(init.body);
    expect(body).toMatchObject({ api_key: "phc_test", event: "ai_agent_visit", distinct_id: "agent_gptbot" });

    const failing = vi.fn().mockRejectedValue(new Error("down"));
    const err = vi.spyOn(console, "error").mockImplementation(() => {});
    await expect(sendAgentTrafficEvent(evt, { token: "t", fetchImpl: failing })).resolves.toBeUndefined();
    err.mockRestore();
  });
});
