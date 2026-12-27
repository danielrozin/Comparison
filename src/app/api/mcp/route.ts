import { NextRequest, NextResponse, after } from "next/server";
import { SITE_URL } from "@/lib/utils/constants";
import { getPostHogClient, flushPostHog } from "@/lib/posthog-server";
import { clientFromSessionId, detectClient, makeSessionId, type McpClient } from "@/lib/mcp/links";
import {
  handleBody,
  isUnsupportedVersionRequest,
  RPC_ERRORS,
  SUPPORTED_PROTOCOL_VERSIONS,
  type InitializeInfo,
  type ToolCallEvent,
} from "@/lib/mcp/server";
import { classifyAgent, signatureAgentHost } from "@/lib/analytics/agent-traffic";
import { siteDataSource } from "@/lib/mcp/data-source";

// POST /api/mcp — A Versus B's remote MCP connector (Streamable HTTP).
//
// Lets Claude, ChatGPT, Perplexity and other AI clients call read-only
// comparison tools. Every link in a tool result carries
// utm_medium=ai_connector so visits show up in PostHog, and each tool call
// is recorded server-side as `mcp_tool_called` (client, tool, slug, found;
// never the user's own words).
//
// Stateless: no SSE stream, so GET and DELETE answer 405. The session id
// returned on initialize only carries the client name for attribution.

export const dynamic = "force-dynamic";
export const maxDuration = 30;

const MAX_BODY_BYTES = 64 * 1024;

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers":
    "Content-Type, Accept, Authorization, Mcp-Session-Id, MCP-Protocol-Version, Last-Event-ID",
  "Access-Control-Expose-Headers": "Mcp-Session-Id",
};

const BASE_HEADERS = {
  ...CORS_HEADERS,
  "Cache-Control": "no-store",
  "X-Robots-Tag": "noindex",
};

type CallerInfo = {
  userAgent: string | null;
  signatureAgent: string | null;
  agent: string | null;
  agentOperator: string | null;
  /** Random part of the session id, to join tool calls to their initialize. */
  session: string | null;
};

function callerInfo(request: NextRequest, sessionId: string | null): CallerInfo {
  const userAgent = request.headers.get("user-agent")?.slice(0, 200) ?? null;
  const signatureAgent = signatureAgentHost(request.headers.get("signature-agent"));
  const agent = classifyAgent(userAgent, signatureAgent);
  return {
    userAgent,
    signatureAgent,
    agent: agent?.agent ?? null,
    agentOperator: agent?.operator ?? null,
    session: sessionId?.match(/^avb-[a-z]+-([A-Za-z0-9]{1,32})$/)?.[1] ?? null,
  };
}

function capture(client: McpClient, event: string, properties: Record<string, unknown>) {
  if (!process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN) return;
  try {
    getPostHogClient().capture({
      distinctId: `mcp_${client}`,
      event,
      properties: { ...properties, $process_person_profile: false, $geoip_disable: true },
    });
  } catch (err) {
    console.error("[mcp] posthog capture failed:", err);
  }
}

function callerProperties(caller: CallerInfo) {
  return {
    user_agent: caller.userAgent,
    signature_agent: caller.signatureAgent,
    agent: caller.agent,
    agent_operator: caller.agentOperator,
    mcp_session: caller.session,
  };
}

function trackToolCall(event: ToolCallEvent, caller: CallerInfo) {
  capture(event.client, "mcp_tool_called", {
    client: event.client,
    tool: event.tool,
    slug: event.slug,
    found: event.found,
    is_error: event.isError,
    ...callerProperties(caller),
  });
}

function trackConnect(client: McpClient, info: InitializeInfo, caller: CallerInfo) {
  capture(client, "mcp_client_connected", {
    client,
    client_name: info.clientName,
    client_title: info.clientTitle,
    client_version: info.clientVersion,
    protocol_version: info.protocolVersion,
    ...callerProperties(caller),
  });
}

function jsonRpcError(code: number, message: string, status: number) {
  return NextResponse.json(
    { jsonrpc: "2.0", id: null, error: { code, message } },
    { status, headers: BASE_HEADERS },
  );
}

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

function methodNotAllowed() {
  return new Response(
    JSON.stringify({
      error: "This MCP endpoint takes JSON-RPC over POST. Add it to an AI client as a remote connector.",
      docs: `${SITE_URL}/connectors`,
    }),
    { status: 405, headers: { ...BASE_HEADERS, Allow: "POST, OPTIONS", "Content-Type": "application/json" } },
  );
}

export const GET = methodNotAllowed;
export const DELETE = methodNotAllowed;

export async function POST(request: NextRequest) {
  const length = Number(request.headers.get("content-length") ?? "0");
  if (length > MAX_BODY_BYTES) {
    return jsonRpcError(RPC_ERRORS.INVALID_REQUEST, "Request body too large", 413);
  }

  let raw: string;
  try {
    raw = await request.text();
  } catch {
    return jsonRpcError(RPC_ERRORS.PARSE, "Could not read request body", 400);
  }
  if (raw.length > MAX_BODY_BYTES) {
    return jsonRpcError(RPC_ERRORS.INVALID_REQUEST, "Request body too large", 413);
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return jsonRpcError(RPC_ERRORS.PARSE, "Parse error: body must be JSON", 400);
  }

  if (isUnsupportedVersionRequest(request.headers.get("mcp-protocol-version"), body)) {
    return jsonRpcError(
      RPC_ERRORS.INVALID_REQUEST,
      `Unsupported MCP-Protocol-Version. Send initialize first; this server speaks ${SUPPORTED_PROTOCOL_VERSIONS.join(", ")}`,
      400,
    );
  }

  const incomingSession = request.headers.get("mcp-session-id");
  const client: McpClient =
    clientFromSessionId(incomingSession) ?? detectClient(request.headers.get("user-agent"));

  const state: { sessionId: string | null; tracked: boolean } = { sessionId: null, tracked: false };

  const reply = await handleBody(body, {
    data: siteDataSource,
    siteUrl: SITE_URL,
    client,
    onInitialize: (c, info) => {
      state.sessionId = makeSessionId(c, crypto.randomUUID());
      state.tracked = true;
      trackConnect(c, info, callerInfo(request, state.sessionId));
    },
    onToolCall: (event) => {
      state.tracked = true;
      trackToolCall(event, callerInfo(request, incomingSession));
    },
  });

  if (state.tracked) after(() => flushPostHog());

  const headers: Record<string, string> = { ...BASE_HEADERS };
  if (state.sessionId) headers["Mcp-Session-Id"] = state.sessionId;

  if (reply === null) {
    return new Response(null, { status: 202, headers });
  }
  return NextResponse.json(reply, { status: 200, headers });
}
