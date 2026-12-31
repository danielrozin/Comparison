// Software comparisons corrected together with their user experience section,
// from Dec 31, 2026. Each file corrects one page against the makers' own price
// lists and help pages, so the page's facts and its section agree. Layered onto
// the earlier rounds in compare-content-overrides.ts.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";
import { ASANA_VS_CLICKUP } from "./asana-vs-clickup";
import { CLICKUP_VS_NOTION } from "./clickup-vs-notion";
import { CLICKUP_VS_TRELLO } from "./clickup-vs-trello";
import { DISCORD_VS_TELEGRAM } from "./discord-vs-telegram";
import { GOOGLE_MEET_VS_MICROSOFT_TEAMS } from "./google-meet-vs-microsoft-teams";
import { MATTERMOST_VS_MICROSOFT_TEAMS } from "./mattermost-vs-microsoft-teams";
import { MATTERMOST_VS_SLACK } from "./mattermost-vs-slack";
import { NOTION_VS_SMARTSHEET } from "./notion-vs-smartsheet";
import { SLACK_VS_MICROSOFT_TEAMS } from "./slack-vs-microsoft-teams";
import { ZOOM_VS_MICROSOFT_TEAMS } from "./zoom-vs-microsoft-teams";

export const SOFTWARE_FACTS: Record<string, CompareContentOverride> = {
  ...ASANA_VS_CLICKUP,
  ...CLICKUP_VS_NOTION,
  ...CLICKUP_VS_TRELLO,
  ...NOTION_VS_SMARTSHEET,
  ...SLACK_VS_MICROSOFT_TEAMS,
  ...ZOOM_VS_MICROSOFT_TEAMS,
  ...GOOGLE_MEET_VS_MICROSOFT_TEAMS,
  ...MATTERMOST_VS_SLACK,
  ...MATTERMOST_VS_MICROSOFT_TEAMS,
  ...DISCORD_VS_TELEGRAM,
};
