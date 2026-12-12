import { NextRequest, NextResponse, after } from "next/server";
import { SITE_URL } from "@/lib/utils/constants";
import { getPostHogClient, flushPostHog } from "@/lib/posthog-server";
import { clientFromSessionId, detectClient, makeSessionId, type McpClient } from "@/lib/mcp/links";
import { handleBody, RPC_ERRORS, type ToolCallEvent } from "@/lib/mcp/server";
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

function trackToolCall(event: ToolCallEvent) {
  if (!process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN) return;
  try {
    getPostHogClient().capture({
      distinctId: `mcp_${event.client}`,
      event: "mcp_tool_called",
      properties: {
        client: event.client,
        tool: event.tool,
        slug: event.slug,
        found: event.found,
        is_error: event.isError,
        $process_person_profile: false,
      },
    });
  } catch (err) {
    console.error("[mcp] posthog capture failed:", err);
  }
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

  const incomingSession = request.headers.get("mcp-session-id");
  const client: McpClient =
    clientFromSessionId(incomingSession) ?? detectClient(request.headers.get("user-agent"));

  const state: { sessionId: string | null; tracked: boolean } = { sessionId: null, tracked: false };

  const reply = await handleBody(body, {
    data: siteDataSource,
    siteUrl: SITE_URL,
    client,
    onInitialize: (c) => {
      state.sessionId = makeSessionId(c, crypto.randomUUID());
    },
    onToolCall: (event) => {
      state.tracked = true;
      trackToolCall(event);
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
