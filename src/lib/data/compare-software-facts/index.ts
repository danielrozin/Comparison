// Software comparisons corrected together with their user experience section,
// from Dec 31, 2026. Each file corrects one page against the makers' own price
// lists and help pages, so the page's facts and its section agree. Layered onto
// the earlier rounds in compare-content-overrides.ts.
//
// Every page here lists the rows it keeps (keepAttributeSlugs), because an older
// row can sit behind the table's 25-row limit and come up when another is dropped.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";
import { ADOBE_EXPRESS_VS_SKETCH } from "./adobe-express-vs-sketch";
import { ADOBE_XD_VS_FIGMA } from "./adobe-xd-vs-figma";
import { ADOBE_XD_VS_FRAMER } from "./adobe-xd-vs-framer";
import { AIDER_VS_SWEEP } from "./aider-vs-sweep";
import { AIRTABLE_VS_CLICKUP } from "./airtable-vs-clickup";
import { AIRTABLE_VS_MONDAY } from "./airtable-vs-monday";
import { AMAZON_VS_SHOPIFY } from "./amazon-vs-shopify";
import { ANDROID_VS_GRAPHENEOS } from "./android-vs-grapheneos";
import { APPLE_MAPS_VS_WAZE } from "./apple-maps-vs-waze";
import { ASANA_VS_CLICKUP } from "./asana-vs-clickup";
import { AZURE_DEVOPS_VS_JIRA } from "./azure-devops-vs-jira";
import { BASECAMP_VS_NOTION } from "./basecamp-vs-notion";
import { BRAVE_VS_DUCKDUCKGO } from "./brave-vs-duckduckgo";
import { CANVA_VS_FIGMA } from "./canva-vs-figma";
import { CANVA_VS_PHOTOSHOP } from "./canva-vs-photoshop";
import { CHATGPT_VS_COPILOT } from "./chatgpt-vs-copilot";
import { CHATGPT_VS_GEMINI } from "./chatgpt-vs-gemini";
import { CHROME_VS_FIREFOX } from "./chrome-vs-firefox";
import { CLAUDE_VS_CURSOR } from "./claude-vs-cursor";
import { CLAUDE_VS_PERPLEXITY } from "./claude-vs-perplexity";
import { CLICKUP_VS_NOTION } from "./clickup-vs-notion";
import { CLICKUP_VS_TRELLO } from "./clickup-vs-trello";
import { CODA_VS_GOOGLE_DOCS } from "./coda-vs-google-docs";
import { CODA_VS_QUIP } from "./coda-vs-quip";
import { CONFLUENCE_VS_OBSIDIAN } from "./confluence-vs-obsidian";
import { CURSOR_VS_CLAUDE_CODE } from "./cursor-vs-claude-code";
import { CURSOR_VS_COPILOT } from "./cursor-vs-copilot";
import { CURSOR_VS_JETBRAINS } from "./cursor-vs-jetbrains";
import { DALL_E_VS_MIDJOURNEY } from "./dall-e-vs-midjourney";
import { DISCORD_VS_TELEGRAM } from "./discord-vs-telegram";
import { DROPBOX_VS_ONEDRIVE } from "./dropbox-vs-onedrive";
import { DROPBOX_VS_PCLOUD } from "./dropbox-vs-pcloud";
import { ELEVENLABS_VS_MURF } from "./elevenlabs-vs-murf";
import { FIGMA_VS_INVISION } from "./figma-vs-invision";
import { FIGMA_VS_PHOTOSHOP } from "./figma-vs-photoshop";
import { FIGMA_VS_SKETCH } from "./figma-vs-sketch";
import { FIGMA_VS_SKETCH_VS_ADOBE_XD } from "./figma-vs-sketch-vs-adobe-xd";
import { FIREFOX_VS_SAFARI } from "./firefox-vs-safari";
import { FRAMER_VS_WIX } from "./framer-vs-wix";
import { GOOGLE_MEET_VS_MICROSOFT_TEAMS } from "./google-meet-vs-microsoft-teams";
import { GOOGLE_WORKSPACE_VS_NOTION } from "./google-workspace-vs-notion";
import { LINEAR_VS_SHORTCUT } from "./linear-vs-shortcut";
import { LINUX_VS_WINDOWS } from "./linux-vs-windows";
import { LUCIDCHART_VS_MIRO } from "./lucidchart-vs-miro";
import { MATTERMOST_VS_MICROSOFT_TEAMS } from "./mattermost-vs-microsoft-teams";
import { MATTERMOST_VS_SLACK } from "./mattermost-vs-slack";
import { MICROSOFT_PLANNER_VS_PROJECT } from "./microsoft-planner-vs-project";
import { MONDAY_VS_ZOHO } from "./monday-vs-zoho";
import { NOTION_VS_SMARTSHEET } from "./notion-vs-smartsheet";
import { PENPOT_VS_SKETCH } from "./penpot-vs-sketch";
import { PRESTASHOP_VS_WOOCOMMERCE } from "./prestashop-vs-woocommerce";
import { SHOPIFY_VS_WORDPRESS } from "./shopify-vs-wordpress";
import { SLACK_VS_MICROSOFT_TEAMS } from "./slack-vs-microsoft-teams";
import { WEBFLOW_VS_SQUARESPACE } from "./webflow-vs-squarespace";
import { WEBFLOW_VS_WIX } from "./webflow-vs-wix";
import { WORDPRESS_VS_WIX } from "./wordpress-vs-wix";
import { ZOOM_VS_MICROSOFT_TEAMS } from "./zoom-vs-microsoft-teams";

export const SOFTWARE_FACTS: Record<string, CompareContentOverride> = {
  ...ADOBE_EXPRESS_VS_SKETCH,
  ...ADOBE_XD_VS_FIGMA,
  ...ADOBE_XD_VS_FRAMER,
  ...AIDER_VS_SWEEP,
  ...AIRTABLE_VS_CLICKUP,
  ...AIRTABLE_VS_MONDAY,
  ...AMAZON_VS_SHOPIFY,
  ...ANDROID_VS_GRAPHENEOS,
  ...APPLE_MAPS_VS_WAZE,
  ...ASANA_VS_CLICKUP,
  ...AZURE_DEVOPS_VS_JIRA,
  ...BASECAMP_VS_NOTION,
  ...BRAVE_VS_DUCKDUCKGO,
  ...CANVA_VS_FIGMA,
  ...CANVA_VS_PHOTOSHOP,
  ...CHATGPT_VS_COPILOT,
  ...CHATGPT_VS_GEMINI,
  ...CHROME_VS_FIREFOX,
  ...CLAUDE_VS_CURSOR,
  ...CLAUDE_VS_PERPLEXITY,
  ...CLICKUP_VS_NOTION,
  ...CLICKUP_VS_TRELLO,
  ...CODA_VS_GOOGLE_DOCS,
  ...CODA_VS_QUIP,
  ...CONFLUENCE_VS_OBSIDIAN,
  ...CURSOR_VS_CLAUDE_CODE,
  ...CURSOR_VS_COPILOT,
  ...CURSOR_VS_JETBRAINS,
  ...DALL_E_VS_MIDJOURNEY,
  ...DISCORD_VS_TELEGRAM,
  ...DROPBOX_VS_ONEDRIVE,
  ...DROPBOX_VS_PCLOUD,
  ...ELEVENLABS_VS_MURF,
  ...FIGMA_VS_INVISION,
  ...FIGMA_VS_PHOTOSHOP,
  ...FIGMA_VS_SKETCH,
  ...FIGMA_VS_SKETCH_VS_ADOBE_XD,
  ...FIREFOX_VS_SAFARI,
  ...FRAMER_VS_WIX,
  ...GOOGLE_MEET_VS_MICROSOFT_TEAMS,
  ...GOOGLE_WORKSPACE_VS_NOTION,
  ...LINEAR_VS_SHORTCUT,
  ...LINUX_VS_WINDOWS,
  ...LUCIDCHART_VS_MIRO,
  ...MATTERMOST_VS_MICROSOFT_TEAMS,
  ...MATTERMOST_VS_SLACK,
  ...MICROSOFT_PLANNER_VS_PROJECT,
  ...MONDAY_VS_ZOHO,
  ...NOTION_VS_SMARTSHEET,
  ...PENPOT_VS_SKETCH,
  ...PRESTASHOP_VS_WOOCOMMERCE,
  ...SHOPIFY_VS_WORDPRESS,
  ...SLACK_VS_MICROSOFT_TEAMS,
  ...WEBFLOW_VS_SQUARESPACE,
  ...WEBFLOW_VS_WIX,
  ...WORDPRESS_VS_WIX,
  ...ZOOM_VS_MICROSOFT_TEAMS,
};
