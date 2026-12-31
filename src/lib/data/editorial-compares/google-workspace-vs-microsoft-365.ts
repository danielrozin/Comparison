import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * ROO-224: Google Workspace vs Microsoft 365, opened 16 October 2026.
 * Email hosting category refresh, 19 December 2026: list prices added.
 * - knowledge.workspace.google.com (Flexible vs Annual plan help page, updated 17 Dec 2026):
 *   Business Starter $7 annual / $8.40 Flexible; Standard $14 / $16.80; Plus $22 / $26.40.
 * - workspace.google.com/pricing: pooled storage 30 GB / 2 TB / 5 TB; Meet 100 / 150 / 500;
 *   300-user cap; 14-day trial. (Dollar figures did not render there; the help page above has them.)
 * - microsoft.com business plans (with Teams): Basic $7 yearly / $8.40 monthly; Standard $14 /
 *   $16.80; Premium $22 / $26.40; 100 GB mailbox on all three; 1 TB OneDrive; Basic web and
 *   mobile apps only; 1 to 300 users.
 * Read 19 December 2026 from official sources only. No winner.
 */

const PUBLISHED = "2026-10-16T00:00:00Z";
const UPDATED = "2026-12-31T00:00:00Z";

const GW_PRICES = "https://knowledge.workspace.google.com/admin/billing/compare-flexible-and-annual-fixed-term-payment-plans";
const GW_PRICING = "https://workspace.google.com/pricing";
const M365_PRICING = "https://www.microsoft.com/en-us/microsoft-365/business/with-teams-plans-and-pricing";
const M365_BASIC = "https://www.microsoft.com/en-us/microsoft-365/business/microsoft-365-business-basic";
const M365_COMPARE = "https://www.microsoft.com/en-us/microsoft-365/business/compare-all-microsoft-365-business-products";

const SHORT_ANSWER = "Both cost the same at list price: $7, $14 or $22 per user per month with a one-year commitment, or $8.40, $16.80 and $26.40 month to month. Google Workspace is browser-first (Gmail, Docs, Sheets, Meet) with pooled storage of 30 GB, 2 TB or 5 TB per user by plan. Microsoft 365 centres on Outlook, Word, Excel and Teams, gives every business plan a 100 GB mailbox and 1 TB of OneDrive, and adds desktop Office apps from Business Standard up. Choose by the apps your team already uses.";

const PRICE_TABLE = [
  "US list prices per user per month, December 2026, before tax.",
  "| Tier | Google Workspace | Microsoft 365 |",
  "| --- | --- | --- |",
  "| Entry, one-year commitment | Business Starter: $7 | Business Basic: $7 |",
  "| Entry, month to month | $8.40 | $8.40 |",
  "| Middle, one-year commitment | Business Standard: $14 | Business Standard: $14 |",
  "| Middle, month to month | $16.80 | $16.80 |",
  "| Top, one-year commitment | Business Plus: $22 | Business Premium: $22 |",
  "| Top, month to month | $26.40 | $26.40 |",
  "| Email storage | Pooled: 30 GB, 2 TB or 5 TB per user | 100 GB mailbox on every plan |",
  "| File storage | Same pool as email | 1 TB OneDrive per user |",
  "| Desktop Office apps | None; works with Office files | Business Standard and Premium |",
].join("\n");

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- The list prices match tier for tier: $7, $14 and $22 per user per month with a one-year commitment, $8.40, $16.80 and $26.40 month to month.
- Google Workspace business plans: Starter, Standard, Plus. Microsoft 365 business plans: Basic, Standard, Premium. Both cap business plans at 300 users.
- Workspace pools storage: 30 GB per user on Starter, 2 TB on Standard and 5 TB on Plus, shared by Gmail and Drive.
- Every Microsoft 365 business plan includes a 100 GB mailbox and 1 TB of OneDrive per user.
- Microsoft 365 Business Basic has web and mobile apps only; Standard and Premium add desktop apps.

## Price

${PRICE_TABLE}

The lower prices need a one-year commitment on both sides. Google lets you pay them monthly or yearly, and Microsoft lists them as paid yearly. If you don't need Teams, Business Basic without it is $5.40 per user per month, paid yearly.

Because the prices match, the choice comes down to apps and storage. On the entry tier, Microsoft 365 Business Basic gives each user a 100 GB mailbox plus 1 TB of OneDrive, while Google Workspace Business Starter gives 30 GB per user shared between Gmail and Drive. From the middle tier up, Workspace's pool grows to 2 TB and then 5 TB per user.

## Apps

Google Workspace includes Gmail, Drive, Docs, Sheets, Slides, Vids, Meet, Calendar, Chat and Gemini, and opens Office files. Microsoft 365 includes Word, Excel, PowerPoint, Outlook, OneNote, Teams, OneDrive, SharePoint, Exchange, Bookings, Planner and Forms. Loop and Clipchamp start at Business Standard.

## Storage and meetings

Workspace pools storage across the organisation: 30 GB per user on Starter, 2 TB on Standard and 5 TB on Plus. Meet supports 100 participants on Starter, 150 on Standard, 500 on Plus and 1,000 on Enterprise. Microsoft says Teams meetings hold up to 300 people on Business Basic. Microsoft 365 business plans keep email and files apart: a 100 GB mailbox and 1 TB of OneDrive per user.

## Security and management

1. Workspace Plus adds Vault, eDiscovery, secure LDAP and advanced endpoint management.
2. Microsoft 365 Business Premium adds Defender for Business, Intune device management and Purview data protection.

## AI

Workspace plans include Gemini in Gmail and, from Standard, in Docs, Meet and more. Microsoft 365 includes Copilot Chat for eligible users, and sells Copilot in Word, Excel, PowerPoint, Outlook and Teams as a paid add-on to every business plan.

## Who should pick which

Pick Google Workspace if your team lives in the browser and Gmail. Pick Microsoft 365 if you need desktop Office apps, a large mailbox on the cheapest plan, or Windows device management. For a cheaper mailbox without the office suite, see Zoho Mail vs Google Workspace. Google Drive vs OneDrive and Slack vs Microsoft Teams cover related choices.`;

const BUILT = buildEditorialComparison({
  slug: "google-workspace-vs-microsoft-365",
  title: "Google Workspace vs Microsoft 365 for Business",
  shortAnswer: SHORT_ANSWER,
  verdict: "Same list prices: $7, $14 or $22 per user per month with a one-year commitment.\n\nGoogle Workspace: browser-first, pooled storage up to 5 TB per user on Plus.\n\nMicrosoft 365: 100 GB mailbox and 1 TB OneDrive on every plan, desktop Office apps from Business Standard, device security on Business Premium.\n\nBoth cap business plans at 300 users.",
  category: "software",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {"id": "google-workspace", "slug": "google-workspace", "name": "Google Workspace", "shortDesc": "Google's business suite: Gmail, Drive, Docs, Sheets, Meet and Gemini.", "imageUrl": null, "entityType": "software", "position": 0, "pros": ["Pooled storage: 30 GB, 2 TB or 5 TB per user by plan", "Browser-first Docs, Sheets and Slides", "Meet calls up to 100, 150 or 500 participants by plan, and 1,000 on Enterprise"], "cons": ["Business Starter shares 30 GB per user between Gmail and Drive", "No desktop Office apps; works with Office files"], "bestFor": "Teams that work in the browser and Gmail"},
    {"id": "microsoft-365", "slug": "microsoft-365", "name": "Microsoft 365", "shortDesc": "Microsoft's business suite: Word, Excel, PowerPoint, Outlook, Teams, OneDrive and Copilot.", "imageUrl": null, "entityType": "software", "position": 1, "pros": ["100 GB mailbox and 1 TB OneDrive on every business plan", "Desktop, web and mobile Office apps on Business Standard and Premium", "Business Premium adds Defender for Business, Intune and Purview"], "cons": ["Business Basic has web and mobile apps only", "Business plans capped at 300 users"], "bestFor": "Teams that rely on desktop Word, Excel and Outlook"},
  ],
  keyDifferences: [{"label": "Price per user", "entityAValue": "$7 / $14 / $22 a month, one-year commitment", "entityBValue": "$7 / $14 / $22 a month, one-year commitment", "winner": "tie"}, {"label": "Core apps", "entityAValue": "Gmail, Docs, Sheets, Slides, Meet", "entityBValue": "Outlook, Word, Excel, PowerPoint, Teams", "winner": "tie"}, {"label": "Entry-tier storage", "entityAValue": "30 GB pooled per user", "entityBValue": "100 GB mailbox + 1 TB OneDrive", "winner": "tie"}, {"label": "Desktop apps", "entityAValue": "Browser-based; Drive for desktop", "entityBValue": "Desktop apps on Standard and Premium", "winner": "tie"}, {"label": "User cap", "entityAValue": "300 on business plans", "entityBValue": "300 on business plans", "winner": "tie"}],
  attributes: [
    textAttr("a5", "Price, one-year commitment", "Office suites", "google-workspace", "microsoft-365", "Starter $7, Standard $14, Plus $22 per user a month", "Basic $7, Standard $14, Premium $22 per user a month"),
    textAttr("a6", "Price, month to month", "Office suites", "google-workspace", "microsoft-365", "$8.40, $16.80, $26.40 per user", "$8.40, $16.80, $26.40 per user"),
    textAttr("a0", "Storage", "Office suites", "google-workspace", "microsoft-365", "30 GB / 2 TB / 5 TB pooled per user", "100 GB mailbox + 1 TB OneDrive per user"),
    textAttr("a1", "Meetings", "Office suites", "google-workspace", "microsoft-365", "Meet: 100 / 150 / 500 participants by plan", "Teams: up to 300 people on Business Basic"),
    textAttr("a2", "Security add-ons", "Office suites", "google-workspace", "microsoft-365", "Vault, eDiscovery, secure LDAP on Plus", "Defender for Business, Intune, Purview on Premium"),
    textAttr("a3", "AI", "Office suites", "google-workspace", "microsoft-365", "Gemini in Gmail; in Docs, Meet and more from Standard", "Copilot Chat; Copilot in the apps is a paid add-on"),
    textAttr("a4", "Over 300 users", "Office suites", "google-workspace", "microsoft-365", "Enterprise plans", "Enterprise plans"),
  ],
  faqs: [{"question": "Is Google Workspace or Microsoft 365 cheaper?", "answer": "Neither, at list price. Both charge $7, $14 or $22 per user per month with a one-year commitment, and $8.40, $16.80 or $26.40 month to month, as of December 2026. Microsoft 365 Business Basic gives more storage on the entry tier: a 100 GB mailbox plus 1 TB of OneDrive, against 30 GB per user shared by Gmail and Drive on Workspace Business Starter."}, {"question": "Is Google Workspace or Microsoft 365 better for small business?", "answer": "Neither is better for every business. Google Workspace suits browser-first teams using Gmail and Docs; Microsoft 365 suits teams that need desktop Word, Excel and Outlook. Both include custom email, storage, meetings and AI."}, {"question": "How much storage do I get?", "answer": "Google Workspace pools storage per user: 30 GB on Business Starter, 2 TB on Business Standard and 5 TB on Business Plus, shared by Gmail and Drive. Microsoft 365 business plans include a 100 GB mailbox and 1 TB of OneDrive per user."}, {"question": "Do Microsoft 365 business plans include desktop Office apps?", "answer": "Business Standard and Business Premium include desktop, web and mobile versions of Word, Excel, PowerPoint and Outlook. Business Basic includes web and mobile versions only."}, {"question": "How many users can a business plan have?", "answer": "Both cap business plans at 300 users. Larger organisations move to enterprise plans."}, {"question": "Which includes AI?", "answer": "Both. Google Workspace includes Gemini in Gmail and, from Business Standard, in Docs, Meet and more. Microsoft 365 includes Copilot Chat for eligible users, and Copilot inside the apps is a paid add-on."}],
  relatedComparisons: [{"slug": "google-drive-vs-onedrive", "title": "Google Drive vs OneDrive", "category": "software"}, {"slug": "slack-vs-microsoft-teams", "title": "Slack vs Microsoft Teams", "category": "software"}, {"slug": "zoho-mail-vs-google-workspace", "title": "Zoho Mail vs Google Workspace", "category": "software"}, {"slug": "outlook-vs-gmail", "title": "Outlook vs Gmail", "category": "software"}],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: { tldr: SHORT_ANSWER, winnerName: null, winnerReason: "Same list prices; Google Workspace for browser-first teams, Microsoft 365 for desktop Office apps and a 100 GB mailbox on every plan.", keyFact: "Both list $7, $14 and $22 per user per month with a one-year commitment; both cap business plans at 300 users." },
  citationStats: {"sourceCount": 5, "dataPointCount": 18, "reviewsAnalyzed": null, "preferencePercent": null, "preferenceEntity": null, "lastResearched": "2026-12-31", "sources": [{"name": "Google Workspace: Flexible and Annual plan prices", "url": GW_PRICES}, {"name": "Google Workspace: Pricing", "url": GW_PRICING}, {"name": "Microsoft 365: Business plans and pricing", "url": M365_PRICING}, {"name": "Microsoft 365: Compare business plans", "url": M365_COMPARE}, {"name": "Microsoft 365 Business Basic", "url": M365_BASIC}]},
  resources: [
    {"type": "external", "label": "Google Workspace: Flexible and Annual plan prices", "url": GW_PRICES, "description": "Business Starter $7, Standard $14, Plus $22 per user per month with a one-year commitment; $8.40, $16.80, $26.40 without."},
    {"type": "external", "label": "Google Workspace: Pricing", "url": GW_PRICING, "description": "Starter 30 GB, Standard 2 TB, Plus 5 TB pooled storage; Meet 100/150/500/1,000 participants; 300-user cap."},
    {"type": "external", "label": "Microsoft 365: Business plans and pricing", "url": M365_PRICING, "description": "Basic $7, Standard $14, Premium $22 per user per month yearly; 100 GB mailbox and 1 TB OneDrive per user."},
    {"type": "external", "label": "Microsoft 365: Compare business plans", "url": M365_COMPARE, "description": "Business Basic web and mobile apps; Standard and Premium desktop apps; Premium adds Defender, Intune, Purview; 300-user cap."},
    {"type": "external", "label": "Microsoft 365 Business Basic", "url": M365_BASIC, "description": "Apps on the cheapest plan, meetings of up to 300 people, and the price with and without Teams."},
  ],
  metaTitle: "Google Workspace vs Microsoft 365 (2026 Prices)",
});

BUILT.metadata.metaDescription = "Google Workspace vs Microsoft 365: both list $7, $14 or $22 per user a month. Storage, desktop Office apps, security tiers and AI compared.";

export const GOOGLE_WORKSPACE_VS_MICROSOFT_365: EditorialComparison = BUILT;
