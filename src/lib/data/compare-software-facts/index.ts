// Software comparisons corrected together with their user experience section,
// from Dec 31, 2026. Each file corrects one page against the makers' own price
// lists and help pages, so the page's facts and its section agree. Layered onto
// the earlier rounds in compare-content-overrides.ts.
//
// Every page here lists the rows it keeps (keepAttributeSlugs), because an older
// row can sit behind the table's 25-row limit and come up when another is dropped.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";
import { ADOBE_EXPRESS_VS_SKETCH } from "./adobe-express-vs-sketch";
import { AMAZON_VS_SHOPIFY } from "./amazon-vs-shopify";
import { ASANA_VS_CLICKUP } from "./asana-vs-clickup";
import { CANVA_VS_FIGMA } from "./canva-vs-figma";
import { CANVA_VS_PHOTOSHOP } from "./canva-vs-photoshop";
import { CLICKUP_VS_NOTION } from "./clickup-vs-notion";
import { CLICKUP_VS_TRELLO } from "./clickup-vs-trello";
import { DISCORD_VS_TELEGRAM } from "./discord-vs-telegram";
import { FIGMA_VS_PHOTOSHOP } from "./figma-vs-photoshop";
import { FIGMA_VS_SKETCH } from "./figma-vs-sketch";
import { FRAMER_VS_WIX } from "./framer-vs-wix";
import { GOOGLE_MEET_VS_MICROSOFT_TEAMS } from "./google-meet-vs-microsoft-teams";
import { LUCIDCHART_VS_MIRO } from "./lucidchart-vs-miro";
import { MATTERMOST_VS_MICROSOFT_TEAMS } from "./mattermost-vs-microsoft-teams";
import { MATTERMOST_VS_SLACK } from "./mattermost-vs-slack";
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
  ...AMAZON_VS_SHOPIFY,
  ...ASANA_VS_CLICKUP,
  ...CANVA_VS_FIGMA,
  ...CANVA_VS_PHOTOSHOP,
  ...CLICKUP_VS_NOTION,
  ...CLICKUP_VS_TRELLO,
  ...DISCORD_VS_TELEGRAM,
  ...FIGMA_VS_PHOTOSHOP,
  ...FIGMA_VS_SKETCH,
  ...FRAMER_VS_WIX,
  ...GOOGLE_MEET_VS_MICROSOFT_TEAMS,
  ...LUCIDCHART_VS_MIRO,
  ...MATTERMOST_VS_MICROSOFT_TEAMS,
  ...MATTERMOST_VS_SLACK,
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
