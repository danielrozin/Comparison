// Stateless MCP (Model Context Protocol) server over Streamable HTTP.
//
// Handles JSON-RPC 2.0 messages for the methods a remote connector needs:
// initialize, ping, tools/list and tools/call. Every response is plain
// application/json (no SSE stream), which the spec allows for servers that
// only answer requests. No framework or database imports, so it is unit
// tested with an in-memory data source.

import { detectClient, type McpClient } from "./links";
import {
  TOOL_DEFINITIONS,
  TOOL_NAMES,
  ToolArgumentError,
  runTool,
  type McpDataSource,
  type ToolOutcome,
} from "./tools";

export const SUPPORTED_PROTOCOL_VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];
export const LATEST_PROTOCOL_VERSION = SUPPORTED_PROTOCOL_VERSIONS[0];

export const SERVER_INFO = {
  name: "aversusb",
  title: "A Versus B",
  version: "1.0.0",
};

export type JsonRpcId = string | number | null;

export type JsonRpcResponse =
  | { jsonrpc: "2.0"; id: JsonRpcId; result: unknown }
  | { jsonrpc: "2.0"; id: JsonRpcId; error: { code: number; message: string; data?: unknown } };

export const RPC_ERRORS = {
  PARSE: -32700,
  INVALID_REQUEST: -32600,
  METHOD_NOT_FOUND: -32601,
  INVALID_PARAMS: -32602,
  INTERNAL: -32603,
} as const;

export type ToolCallEvent = {
  client: McpClient;
  tool: string;
  slug: string | null;
  found: boolean;
  isError: boolean;
};

export type McpServerContext = {
  data: McpDataSource;
  siteUrl: string;
  /** Client known from the session id or User-Agent, if any. */
  client: McpClient;
  onToolCall?: (event: ToolCallEvent) => void;
  /** Called once per initialize so the route can return a session id. */
  onInitialize?: (client: McpClient, info: InitializeInfo) => void;
};

/** What the client said about itself on initialize, cut to safe lengths. */
export type InitializeInfo = {
  clientName: string | null;
  clientTitle: string | null;
  clientVersion: string | null;
  protocolVersion: string | null;
};

function shortString(value: unknown, max = 80): string | null {
  return typeof value === "string" && value.trim() ? value.trim().slice(0, max) : null;
}

function rpcError(id: JsonRpcId, code: number, message: string): JsonRpcResponse {
  return { jsonrpc: "2.0", id, error: { code, message } };
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function negotiateVersion(requested: unknown): string {
  return typeof requested === "string" && SUPPORTED_PROTOCOL_VERSIONS.includes(requested)
    ? requested
    : LATEST_PROTOCOL_VERSION;
}

/**
 * True when a request names a protocol version this server doesn't speak. The
 * route answers it with a plain 400: that is what tells an assistant on the
 * newer handshake-free protocol (2026-07-28 and later) to fall back to
 * `initialize`. Answering 200 would let it assume we speak the new version.
 */
export function isUnsupportedVersionRequest(header: string | null, body: unknown): boolean {
  if (!header || SUPPORTED_PROTOCOL_VERSIONS.includes(header.trim())) return false;
  return !(isObject(body) && body.method === "initialize");
}

function toolResult(outcome: ToolOutcome) {
  return {
    content: [{ type: "text", text: outcome.text }],
    structuredContent: outcome.structured,
    ...(outcome.isError ? { isError: true } : {}),
  };
}

/**
 * Handle one JSON-RPC message. Returns null for notifications and for
 * responses sent by the client, which get no reply.
 */
export async function handleMessage(message: unknown, ctx: McpServerContext): Promise<JsonRpcResponse | null> {
  if (!isObject(message) || message.jsonrpc !== "2.0") {
    return rpcError(null, RPC_ERRORS.INVALID_REQUEST, "Invalid JSON-RPC 2.0 message");
  }

  const hasId = "id" in message && (typeof message.id === "string" || typeof message.id === "number");
  const method = message.method;

  // A response or notification from the client needs no reply.
  if (typeof method !== "string") return null;
  if (!hasId) return null;

  const id = message.id as string | number;
  const params = isObject(message.params) ? message.params : {};

  switch (method) {
    case "initialize": {
      const clientInfo = isObject(params.clientInfo) ? params.clientInfo : {};
      const name = typeof clientInfo.name === "string" ? clientInfo.name : null;
      const title = typeof clientInfo.title === "string" ? clientInfo.title : null;
      // A name we don't know must not hide a User-Agent we do: Google's apps
      // send "Google" there on every request.
      const named = detectClient(name, title);
      const client = named === "other" ? ctx.client : named;
      ctx.client = client;
      ctx.onInitialize?.(client, {
        clientName: shortString(name),
        clientTitle: shortString(title),
        clientVersion: shortString(clientInfo.version, 40),
        protocolVersion: shortString(params.protocolVersion, 20),
      });
      return {
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: negotiateVersion(params.protocolVersion),
          capabilities: { tools: { listChanged: false } },
          serverInfo: { ...SERVER_INFO, websiteUrl: ctx.siteUrl },
          instructions:
            "A Versus B (aversusb.net) publishes editorial comparisons of products, services and other things. Each tool returns a short answer and a link to the full page.",
        },
      };
    }

    case "ping":
      return { jsonrpc: "2.0", id, result: {} };

    case "tools/list":
      return { jsonrpc: "2.0", id, result: { tools: TOOL_DEFINITIONS } };

    case "tools/call": {
      const name = params.name;
      if (typeof name !== "string" || !TOOL_NAMES.has(name)) {
        return rpcError(id, RPC_ERRORS.INVALID_PARAMS, `Unknown tool: ${String(name)}`);
      }
      const args = isObject(params.arguments) ? params.arguments : {};
      try {
        const outcome = await runTool(name, args, { data: ctx.data, client: ctx.client, siteUrl: ctx.siteUrl });
        ctx.onToolCall?.({ client: ctx.client, tool: name, slug: outcome.slug, found: outcome.found, isError: false });
        return { jsonrpc: "2.0", id, result: toolResult(outcome) };
      } catch (err) {
        if (err instanceof ToolArgumentError) {
          return rpcError(id, RPC_ERRORS.INVALID_PARAMS, err.message);
        }
        console.error("[mcp] tool failed", name, err);
        ctx.onToolCall?.({ client: ctx.client, tool: name, slug: null, found: false, isError: true });
        // Execution errors go back as a tool result so the model can see them.
        return {
          jsonrpc: "2.0",
          id,
          result: toolResult({
            text: "A Versus B could not answer that just now. Please try again in a moment.",
            structured: { found: false, error: "temporarily_unavailable" },
            slug: null,
            found: false,
            isError: true,
          }),
        };
      }
    }

    default:
      return rpcError(id, RPC_ERRORS.METHOD_NOT_FOUND, `Method not found: ${method}`);
  }
}

/**
 * Handle a POST body: one message or a batch. Returns null when nothing
 * needs a reply (the route then answers 202 Accepted).
 */
export async function handleBody(
  body: unknown,
  ctx: McpServerContext,
): Promise<JsonRpcResponse | JsonRpcResponse[] | null> {
  if (Array.isArray(body)) {
    if (body.length === 0) return rpcError(null, RPC_ERRORS.INVALID_REQUEST, "Empty batch");
    if (body.length > 20) return rpcError(null, RPC_ERRORS.INVALID_REQUEST, "Batch too large (max 20)");
    const replies: JsonRpcResponse[] = [];
    for (const message of body) {
      const reply = await handleMessage(message, ctx);
      if (reply) replies.push(reply);
    }
    return replies.length ? replies : null;
  }
  return handleMessage(body, ctx);
}
