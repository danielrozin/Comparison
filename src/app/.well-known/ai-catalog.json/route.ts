import { SITE_URL } from "@/lib/utils/constants";
import { AI_CATALOG_MEDIA_TYPE, buildAiCatalog } from "@/lib/mcp/discovery";
import { discoveryJsonResponse, discoveryOptionsResponse } from "@/lib/mcp/discovery-response";

// /.well-known/ai-catalog.json — Agentic Resource Discovery (ARD) catalog.
// Lists the A Versus B MCP connector so AI agents can find it on their own.
// ard.json and ai-catalog.json serve the same document: the ARD spec has
// consumers read both, and Chrome Lighthouse's ARD audit reads ard.json.
// Spec: https://github.com/ards-project/ard-spec

export const dynamic = "force-dynamic";

export function GET(request: Request) {
  return discoveryJsonResponse(request, buildAiCatalog(SITE_URL), AI_CATALOG_MEDIA_TYPE);
}

export function HEAD(request: Request) {
  return discoveryJsonResponse(request, buildAiCatalog(SITE_URL), AI_CATALOG_MEDIA_TYPE);
}

export function OPTIONS() {
  return discoveryOptionsResponse();
}
