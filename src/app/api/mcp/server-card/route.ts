import { SITE_URL } from "@/lib/utils/constants";
import { SERVER_CARD_MEDIA_TYPE, buildServerCard } from "@/lib/mcp/discovery";
import { discoveryJsonResponse, discoveryOptionsResponse } from "@/lib/mcp/discovery-response";

// GET /api/mcp/server-card — MCP Server Card for the A Versus B connector.
// Describes the server (name, version, Streamable HTTP endpoint, protocol
// versions) before a client connects. The ARD catalog at
// /.well-known/ard.json points here.
// Spec: https://github.com/modelcontextprotocol/experimental-ext-server-card

export const dynamic = "force-dynamic";

export function GET(request: Request) {
  return discoveryJsonResponse(request, buildServerCard(SITE_URL), SERVER_CARD_MEDIA_TYPE);
}

export function HEAD(request: Request) {
  return discoveryJsonResponse(request, buildServerCard(SITE_URL), SERVER_CARD_MEDIA_TYPE);
}

export function OPTIONS() {
  return discoveryOptionsResponse();
}
