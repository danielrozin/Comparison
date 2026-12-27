// /llms-full.txt — the live catalog, not a stored snapshot. A static copy in
// /public went stale within weeks (old console prices, links to retired pages).
export { GET } from "@/app/api/llms-full/route";

export const dynamic = "force-dynamic";
