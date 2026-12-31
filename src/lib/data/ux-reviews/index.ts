import { ADOBE_EXPRESS_UX } from "./adobe-express";
import { AMAZON_UX } from "./amazon";
import { ASANA_UX } from "./asana";
import { BASE44_UX } from "./base44";
import { CANVA_UX } from "./canva";
import { CHATGPT_UX } from "./chatgpt";
import { CLAUDE_UX } from "./claude";
import { CLAUDE_CODE_UX } from "./claude-code";
import { CLICKUP_UX } from "./clickup";
import { CURSOR_UX } from "./cursor";
import { DAVINCI_RESOLVE_UX } from "./davinci-resolve";
import { DISCORD_UX } from "./discord";
import { ELEVENLABS_UX } from "./elevenlabs";
import { FIGMA_UX } from "./figma";
import { FRAMER_UX } from "./framer";
import { GEMINI_UX } from "./gemini";
import { GITHUB_COPILOT_UX } from "./github-copilot";
import { GOOGLE_MEET_UX } from "./google-meet";
import { HOSTINGER_UX } from "./hostinger";
import { JETBRAINS_UX } from "./jetbrains";
import { JIRA_UX } from "./jira";
import { KDENLIVE_UX } from "./kdenlive";
import { LINEAR_UX } from "./linear";
import { LOVABLE_UX } from "./lovable";
import { LUCIDCHART_UX } from "./lucidchart";
import { MATTERMOST_UX } from "./mattermost";
import { MICROSOFT_COPILOT_UX } from "./microsoft-copilot";
import { MICROSOFT_TEAMS_UX } from "./microsoft-teams";
import { MIRO_UX } from "./miro";
import { MONDAY_COM_UX } from "./monday-com";
import { MURF_UX } from "./murf";
import { NOTION_UX } from "./notion";
import { UX_PAIRS } from "./pairs";
import { PENPOT_UX } from "./penpot";
import { PERPLEXITY_UX } from "./perplexity";
import { PHOTOSHOP_UX } from "./photoshop";
import { PRESTASHOP_UX } from "./prestashop";
import { SHOPIFY_UX } from "./shopify";
import { SHOTCUT_UX } from "./shotcut";
import { SKETCH_UX } from "./sketch";
import { SLACK_UX } from "./slack";
import { SMARTSHEET_UX } from "./smartsheet";
import { SQUARESPACE_UX } from "./squarespace";
import { TELEGRAM_UX } from "./telegram";
import { TRELLO_UX } from "./trello";
import type { UxProfile, UxReview } from "./types";
import { WEBFLOW_UX } from "./webflow";
import { WIX_UX } from "./wix";
import { WOOCOMMERCE_UX } from "./woocommerce";
import { WORDPRESS_UX } from "./wordpress";
import { ZOOM_UX } from "./zoom";

export const UX_PROFILES: readonly UxProfile[] = [
  ADOBE_EXPRESS_UX,
  AMAZON_UX,
  ASANA_UX,
  BASE44_UX,
  CANVA_UX,
  CHATGPT_UX,
  CLAUDE_UX,
  CLAUDE_CODE_UX,
  CLICKUP_UX,
  CURSOR_UX,
  DAVINCI_RESOLVE_UX,
  DISCORD_UX,
  ELEVENLABS_UX,
  FIGMA_UX,
  FRAMER_UX,
  GEMINI_UX,
  GITHUB_COPILOT_UX,
  GOOGLE_MEET_UX,
  HOSTINGER_UX,
  JETBRAINS_UX,
  JIRA_UX,
  KDENLIVE_UX,
  LINEAR_UX,
  LOVABLE_UX,
  LUCIDCHART_UX,
  MATTERMOST_UX,
  MICROSOFT_COPILOT_UX,
  MICROSOFT_TEAMS_UX,
  MIRO_UX,
  MONDAY_COM_UX,
  MURF_UX,
  NOTION_UX,
  PENPOT_UX,
  PERPLEXITY_UX,
  PHOTOSHOP_UX,
  PRESTASHOP_UX,
  SHOPIFY_UX,
  SHOTCUT_UX,
  SKETCH_UX,
  SLACK_UX,
  SMARTSHEET_UX,
  SQUARESPACE_UX,
  TELEGRAM_UX,
  TRELLO_UX,
  WEBFLOW_UX,
  WIX_UX,
  WOOCOMMERCE_UX,
  WORDPRESS_UX,
  ZOOM_UX,
];

const BY_SLUG: ReadonlyMap<string, UxProfile> = new Map(
  UX_PROFILES.flatMap((p) => [p.slug, ...(p.aliases ?? [])].map((slug) => [slug, p] as const)),
);

/**
 * The section for one comparison, with the products in the page's own order.
 * Null unless the comparison is listed in pairs.ts and both products have a profile.
 */
export function getUxReview(comparisonSlug: string, entitySlugs: string[]): UxReview | null {
  if (!Object.hasOwn(UX_PAIRS, comparisonSlug) || entitySlugs.length !== 2) return null;
  const first = BY_SLUG.get(entitySlugs[0]);
  const second = BY_SLUG.get(entitySlugs[1]);
  if (!first || !second || first === second) return null;
  return {
    ...UX_PAIRS[comparisonSlug],
    products: [first, second],
    checkedOn: first.checkedOn < second.checkedOn ? first.checkedOn : second.checkedOn,
  };
}
