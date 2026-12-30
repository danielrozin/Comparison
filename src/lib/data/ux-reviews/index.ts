import { ASANA_UX } from "./asana";
import { CLICKUP_UX } from "./clickup";
import { DISCORD_UX } from "./discord";
import { GOOGLE_MEET_UX } from "./google-meet";
import { JIRA_UX } from "./jira";
import { LINEAR_UX } from "./linear";
import { MATTERMOST_UX } from "./mattermost";
import { MICROSOFT_TEAMS_UX } from "./microsoft-teams";
import { MONDAY_COM_UX } from "./monday-com";
import { NOTION_UX } from "./notion";
import { UX_PAIRS } from "./pairs";
import { SLACK_UX } from "./slack";
import { SMARTSHEET_UX } from "./smartsheet";
import { TELEGRAM_UX } from "./telegram";
import { TRELLO_UX } from "./trello";
import type { UxProfile, UxReview } from "./types";
import { ZOOM_UX } from "./zoom";

export const UX_PROFILES: readonly UxProfile[] = [
  ASANA_UX,
  CLICKUP_UX,
  DISCORD_UX,
  GOOGLE_MEET_UX,
  JIRA_UX,
  LINEAR_UX,
  MATTERMOST_UX,
  MICROSOFT_TEAMS_UX,
  MONDAY_COM_UX,
  NOTION_UX,
  SLACK_UX,
  SMARTSHEET_UX,
  TELEGRAM_UX,
  TRELLO_UX,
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
