// Software comparisons corrected together with their user experience section,
// from Dec 31, 2026. Each file corrects one page against the makers' own price
// lists and help pages, so the page's facts and its section agree. Layered onto
// the earlier rounds in compare-content-overrides.ts.
//
// Every page here lists the rows it keeps (keepAttributeSlugs), because an older
// row can sit behind the table's 25-row limit and come up when another is dropped.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";
import { ONEPASSWORD_VS_BITWARDEN } from "./1password-vs-bitwarden";
import { ACTIVECAMPAIGN_VS_CONSTANT_CONTACT } from "./activecampaign-vs-constant-contact";
import { ACTIVECAMPAIGN_VS_DRIP } from "./activecampaign-vs-drip";
import { ADOBE_EXPRESS_VS_SKETCH } from "./adobe-express-vs-sketch";
import { ADOBE_XD_VS_FIGMA } from "./adobe-xd-vs-figma";
import { ADOBE_XD_VS_FRAMER } from "./adobe-xd-vs-framer";
import { AIDER_VS_SWEEP } from "./aider-vs-sweep";
import { AIRTABLE_VS_CLICKUP } from "./airtable-vs-clickup";
import { AIRTABLE_VS_MONDAY } from "./airtable-vs-monday";
import { AMAZON_VS_SHOPIFY } from "./amazon-vs-shopify";
import { AMPLITUDE_VS_PENDO } from "./amplitude-vs-pendo";
import { ANDROID_VS_GRAPHENEOS } from "./android-vs-grapheneos";
import { APPLE_MAPS_VS_WAZE } from "./apple-maps-vs-waze";
import { ASANA_VS_CLICKUP } from "./asana-vs-clickup";
import { AVAST_VS_MCAFEE } from "./avast-vs-mcafee";
import { AZURE_DEVOPS_VS_JIRA } from "./azure-devops-vs-jira";
import { BAMBOOHR_VS_GREENHOUSE } from "./bamboohr-vs-greenhouse";
import { BASECAMP_VS_NOTION } from "./basecamp-vs-notion";
import { BITDEFENDER_VS_ESET } from "./bitdefender-vs-eset";
import { BITDEFENDER_VS_KASPERSKY } from "./bitdefender-vs-kaspersky";
import { BITWARDEN_VS_DASHLANE } from "./bitwarden-vs-dashlane";
import { BITWARDEN_VS_KEEPASS } from "./bitwarden-vs-keepass";
import { BLUEHOST_VS_SITEGROUND } from "./bluehost-vs-siteground";
import { BRAVE_VS_DUCKDUCKGO } from "./brave-vs-duckduckgo";
import { BREVO_VS_OMNISEND } from "./brevo-vs-omnisend";
import { CANVA_VS_FIGMA } from "./canva-vs-figma";
import { CANVA_VS_PHOTOSHOP } from "./canva-vs-photoshop";
import { CHATGPT_VS_COPILOT } from "./chatgpt-vs-copilot";
import { CHATGPT_VS_GEMINI } from "./chatgpt-vs-gemini";
import { CHROME_VS_FIREFOX } from "./chrome-vs-firefox";
import { CLAUDE_VS_CURSOR } from "./claude-vs-cursor";
import { CLAUDE_VS_PERPLEXITY } from "./claude-vs-perplexity";
import { CLICKUP_VS_NOTION } from "./clickup-vs-notion";
import { CLICKUP_VS_TRELLO } from "./clickup-vs-trello";
import { CLOVER_VS_SQUARE } from "./clover-vs-square";
import { CODA_VS_GOOGLE_DOCS } from "./coda-vs-google-docs";
import { CODA_VS_QUIP } from "./coda-vs-quip";
import { CONFLUENCE_VS_OBSIDIAN } from "./confluence-vs-obsidian";
import { CURSOR_VS_CLAUDE_CODE } from "./cursor-vs-claude-code";
import { CURSOR_VS_COPILOT } from "./cursor-vs-copilot";
import { CURSOR_VS_JETBRAINS } from "./cursor-vs-jetbrains";
import { DALL_E_VS_MIDJOURNEY } from "./dall-e-vs-midjourney";
import { DASHLANE_VS_NORDPASS } from "./dashlane-vs-nordpass";
import { DASHLANE_VS_NORDVPN } from "./dashlane-vs-nordvpn";
import { DISCORD_VS_TELEGRAM } from "./discord-vs-telegram";
import { DROPBOX_VS_ONEDRIVE } from "./dropbox-vs-onedrive";
import { DROPBOX_VS_PCLOUD } from "./dropbox-vs-pcloud";
import { ELEVENLABS_VS_MURF } from "./elevenlabs-vs-murf";
import { ESET_VS_KASPERSKY } from "./eset-vs-kaspersky";
import { FATHOM_VS_PLAUSIBLE } from "./fathom-vs-plausible";
import { FIGMA_VS_INVISION } from "./figma-vs-invision";
import { FIGMA_VS_PHOTOSHOP } from "./figma-vs-photoshop";
import { FIGMA_VS_SKETCH } from "./figma-vs-sketch";
import { FIGMA_VS_SKETCH_VS_ADOBE_XD } from "./figma-vs-sketch-vs-adobe-xd";
import { FIREFOX_VS_SAFARI } from "./firefox-vs-safari";
import { FRAMER_VS_WIX } from "./framer-vs-wix";
import { FRESHBOOKS_VS_HONEYBOOK } from "./freshbooks-vs-honeybook";
import { FRESHBOOKS_VS_QUICKBOOKS } from "./freshbooks-vs-quickbooks";
import { FRESHBOOKS_VS_WAVE } from "./freshbooks-vs-wave";
import { GODADDY_VS_NAMECHEAP } from "./godaddy-vs-namecheap";
import { GOOGLE_MEET_VS_MICROSOFT_TEAMS } from "./google-meet-vs-microsoft-teams";
import { GOOGLE_WORKSPACE_VS_NOTION } from "./google-workspace-vs-notion";
import { GUSTO_VS_HIBOB } from "./gusto-vs-hibob";
import { HIBOB_VS_LATTICE } from "./hibob-vs-lattice";
import { HUBSPOT_VS_INTERCOM } from "./hubspot-vs-intercom";
import { KLAVIYO_VS_MAILCHIMP } from "./klaviyo-vs-mailchimp";
import { KLAVIYO_VS_POSTSCRIPT } from "./klaviyo-vs-postscript";
import { LINEAR_VS_SHORTCUT } from "./linear-vs-shortcut";
import { LINUX_VS_WINDOWS } from "./linux-vs-windows";
import { LUCIDCHART_VS_MIRO } from "./lucidchart-vs-miro";
import { MALWAREBYTES_VS_NORTON } from "./malwarebytes-vs-norton";
import { MATTERMOST_VS_MICROSOFT_TEAMS } from "./mattermost-vs-microsoft-teams";
import { MATTERMOST_VS_SLACK } from "./mattermost-vs-slack";
import { MCAFEE_VS_NORTON } from "./mcafee-vs-norton";
import { MEDIUM_VS_SUBSTACK } from "./medium-vs-substack";
import { MICROSOFT_PLANNER_VS_PROJECT } from "./microsoft-planner-vs-project";
import { MONDAY_VS_ZOHO } from "./monday-vs-zoho";
import { NOTION_VS_SMARTSHEET } from "./notion-vs-smartsheet";
import { PENPOT_VS_SKETCH } from "./penpot-vs-sketch";
import { POWER_BI_VS_SIGMA } from "./power-bi-vs-sigma";
import { PRESTASHOP_VS_WOOCOMMERCE } from "./prestashop-vs-woocommerce";
import { QUICKBOOKS_VS_XERO } from "./quickbooks-vs-xero";
import { SALESFORCE_VS_ZOHO } from "./salesforce-vs-zoho";
import { SHOPIFY_VS_WORDPRESS } from "./shopify-vs-wordpress";
import { SLACK_VS_MICROSOFT_TEAMS } from "./slack-vs-microsoft-teams";
import { SQUARE_VS_STRIPE } from "./square-vs-stripe";
import { WEBFLOW_VS_SQUARESPACE } from "./webflow-vs-squarespace";
import { WEBFLOW_VS_WIX } from "./webflow-vs-wix";
import { WORDPRESS_VS_WIX } from "./wordpress-vs-wix";
import { ZOOM_VS_MICROSOFT_TEAMS } from "./zoom-vs-microsoft-teams";

export const SOFTWARE_FACTS: Record<string, CompareContentOverride> = {
  ...ONEPASSWORD_VS_BITWARDEN,
  ...ACTIVECAMPAIGN_VS_CONSTANT_CONTACT,
  ...ACTIVECAMPAIGN_VS_DRIP,
  ...ADOBE_EXPRESS_VS_SKETCH,
  ...ADOBE_XD_VS_FIGMA,
  ...ADOBE_XD_VS_FRAMER,
  ...AIDER_VS_SWEEP,
  ...AIRTABLE_VS_CLICKUP,
  ...AIRTABLE_VS_MONDAY,
  ...AMAZON_VS_SHOPIFY,
  ...AMPLITUDE_VS_PENDO,
  ...ANDROID_VS_GRAPHENEOS,
  ...APPLE_MAPS_VS_WAZE,
  ...ASANA_VS_CLICKUP,
  ...AVAST_VS_MCAFEE,
  ...AZURE_DEVOPS_VS_JIRA,
  ...BAMBOOHR_VS_GREENHOUSE,
  ...BASECAMP_VS_NOTION,
  ...BITDEFENDER_VS_ESET,
  ...BITDEFENDER_VS_KASPERSKY,
  ...BITWARDEN_VS_DASHLANE,
  ...BITWARDEN_VS_KEEPASS,
  ...BLUEHOST_VS_SITEGROUND,
  ...BRAVE_VS_DUCKDUCKGO,
  ...BREVO_VS_OMNISEND,
  ...CANVA_VS_FIGMA,
  ...CANVA_VS_PHOTOSHOP,
  ...CHATGPT_VS_COPILOT,
  ...CHATGPT_VS_GEMINI,
  ...CHROME_VS_FIREFOX,
  ...CLAUDE_VS_CURSOR,
  ...CLAUDE_VS_PERPLEXITY,
  ...CLICKUP_VS_NOTION,
  ...CLICKUP_VS_TRELLO,
  ...CLOVER_VS_SQUARE,
  ...CODA_VS_GOOGLE_DOCS,
  ...CODA_VS_QUIP,
  ...CONFLUENCE_VS_OBSIDIAN,
  ...CURSOR_VS_CLAUDE_CODE,
  ...CURSOR_VS_COPILOT,
  ...CURSOR_VS_JETBRAINS,
  ...DALL_E_VS_MIDJOURNEY,
  ...DASHLANE_VS_NORDPASS,
  ...DASHLANE_VS_NORDVPN,
  ...DISCORD_VS_TELEGRAM,
  ...DROPBOX_VS_ONEDRIVE,
  ...DROPBOX_VS_PCLOUD,
  ...ELEVENLABS_VS_MURF,
  ...ESET_VS_KASPERSKY,
  ...FATHOM_VS_PLAUSIBLE,
  ...FIGMA_VS_INVISION,
  ...FIGMA_VS_PHOTOSHOP,
  ...FIGMA_VS_SKETCH,
  ...FIGMA_VS_SKETCH_VS_ADOBE_XD,
  ...FIREFOX_VS_SAFARI,
  ...FRAMER_VS_WIX,
  ...FRESHBOOKS_VS_HONEYBOOK,
  ...FRESHBOOKS_VS_QUICKBOOKS,
  ...FRESHBOOKS_VS_WAVE,
  ...GODADDY_VS_NAMECHEAP,
  ...GOOGLE_MEET_VS_MICROSOFT_TEAMS,
  ...GOOGLE_WORKSPACE_VS_NOTION,
  ...GUSTO_VS_HIBOB,
  ...HIBOB_VS_LATTICE,
  ...HUBSPOT_VS_INTERCOM,
  ...KLAVIYO_VS_MAILCHIMP,
  ...KLAVIYO_VS_POSTSCRIPT,
  ...LINEAR_VS_SHORTCUT,
  ...LINUX_VS_WINDOWS,
  ...LUCIDCHART_VS_MIRO,
  ...MALWAREBYTES_VS_NORTON,
  ...MATTERMOST_VS_MICROSOFT_TEAMS,
  ...MATTERMOST_VS_SLACK,
  ...MCAFEE_VS_NORTON,
  ...MEDIUM_VS_SUBSTACK,
  ...MICROSOFT_PLANNER_VS_PROJECT,
  ...MONDAY_VS_ZOHO,
  ...NOTION_VS_SMARTSHEET,
  ...PENPOT_VS_SKETCH,
  ...POWER_BI_VS_SIGMA,
  ...PRESTASHOP_VS_WOOCOMMERCE,
  ...QUICKBOOKS_VS_XERO,
  ...SALESFORCE_VS_ZOHO,
  ...SHOPIFY_VS_WORDPRESS,
  ...SLACK_VS_MICROSOFT_TEAMS,
  ...SQUARE_VS_STRIPE,
  ...WEBFLOW_VS_SQUARESPACE,
  ...WEBFLOW_VS_WIX,
  ...WORDPRESS_VS_WIX,
  ...ZOOM_VS_MICROSOFT_TEAMS,
};
