// HTTP response for the agent discovery documents (ARD catalog and MCP
// Server Card): public JSON with CORS, an hour of caching and an ETag, so
// agents and browsers can revalidate with If-None-Match and get a 304.

import { createHash } from "node:crypto";

export const DISCOVERY_CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, If-None-Match",
  "Access-Control-Expose-Headers": "ETag",
};

export function etagFor(body: string): string {
  return `"${createHash("sha256").update(body).digest("hex").slice(0, 32)}"`;
}

function ifNoneMatchHits(header: string | null, etag: string): boolean {
  if (!header) return false;
  if (header.trim() === "*") return true;
  return header
    .split(",")
    .map((v) => v.trim().replace(/^W\//, ""))
    .includes(etag);
}

export function discoveryJsonResponse(
  request: Request,
  document: unknown,
  contentType: string,
): Response {
  const body = JSON.stringify(document, null, 2);
  const etag = etagFor(body);
  const headers: Record<string, string> = {
    ...DISCOVERY_CORS_HEADERS,
    "Cache-Control": "public, max-age=3600",
    ETag: etag,
    "X-Robots-Tag": "noindex",
  };
  if (ifNoneMatchHits(request.headers.get("if-none-match"), etag)) {
    return new Response(null, { status: 304, headers });
  }
  return new Response(request.method === "HEAD" ? null : body, {
    status: 200,
    headers: { ...headers, "Content-Type": `${contentType}; charset=utf-8` },
  });
}

export function discoveryOptionsResponse(): Response {
  return new Response(null, {
    status: 204,
    headers: { ...DISCOVERY_CORS_HEADERS, "Access-Control-Max-Age": "86400" },
  });
}
