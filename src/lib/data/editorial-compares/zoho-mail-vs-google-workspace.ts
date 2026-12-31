import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Zoho Mail vs Google Workspace, opened 19 December 2026 (email hosting category).
 * Read 19 December 2026 from official sources only:
 * - zoho.com/mail/pricing (default USD list): Mail Free up to 5 users, 5 GB each, one domain,
 *   no IMAP/POP/ActiveSync, select data centers only; Mail Lite $1 (5 GB) or $1.25 (10 GB) and
 *   Mail Premium $4 (50 GB + 50 GB retention), yearly only; Workplace Standard $3 yearly / $4
 *   monthly (30 GB mail), Professional $6 / $7 (100 GB mail).
 * - knowledge.workspace.google.com (Flexible vs Annual plan prices, updated 17 Dec 2026):
 *   Business Starter $7 / $8.40, Standard $14 / $16.80, Plus $22 / $26.40.
 * - workspace.google.com/pricing: pooled 30 GB / 2 TB / 5 TB; 14-day trial; no free plan.
 * No winner. No shop links until affiliate programs are joined.
 */

const PUBLISHED = "2026-12-19T00:00:00Z";
const UPDATED = "2026-12-31T00:00:00Z";

const ZOHO_PRICING = "https://www.zoho.com/mail/pricing";
const GW_PRICES = "https://knowledge.workspace.google.com/admin/billing/compare-flexible-and-annual-fixed-term-payment-plans";
const GW_PRICING = "https://workspace.google.com/pricing";

const SHORT_ANSWER = "Choose Zoho Mail if cost matters most: its free plan covers up to 5 users with 5 GB each on one domain, and paid mailboxes start at $1 per user per month billed yearly. Choose Google Workspace if you want Gmail, Docs, Sheets and Meet together: Business Starter is $7 per user per month with a one-year commitment and includes 30 GB per user shared by Gmail and Drive. Zoho's free plan leaves out IMAP, POP and ActiveSync, so you read mail in Zoho's own web and mobile apps.";

const PRICE_TABLE = [
  "US list prices per user per month, December 2026, before tax.",
  "| Plan | Zoho | Google Workspace |",
  "| --- | --- | --- |",
  "| Free plan | Mail Free: up to 5 users, 5 GB each, one domain | None. 14-day trial |",
  "| Cheapest paid mailbox | Mail Lite: $1 (5 GB) or $1.25 (10 GB), yearly only | Business Starter: $7 with a one-year commitment, $8.40 without |",
  "| Bigger mailbox | Mail Premium: $4 (50 GB + 50 GB retention), yearly only | Business Standard: $14 with a one-year commitment (2 TB pooled) |",
  "| Mail plus office apps | Workplace Standard: $3 a month billed yearly, or $4 billed monthly (30 GB mail) | Business Starter: $7 with a one-year commitment (30 GB pooled) |",
  "| Highest plan with a listed price | Workplace Professional: $6 yearly, $7 monthly (100 GB mail) | Business Plus: $22 with a one-year commitment (5 TB pooled) |",
].join("\n");

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Zoho Mail Free covers up to 5 users with 5 GB each on one custom domain. Google Workspace has no free plan.
- Zoho's cheapest paid mailbox is Mail Lite at $1 per user per month, billed yearly. Google Workspace starts at $7 per user per month with a one-year commitment, paid monthly or yearly.
- Zoho's free plan has no IMAP, POP or ActiveSync, so desktop clients such as Outlook or Apple Mail need a paid plan.
- Google Workspace pools storage: 30 GB per user on Starter, 2 TB on Standard and 5 TB on Plus, shared by Gmail and Drive.
- Zoho Workplace adds Writer, Sheet and Show, WorkDrive file storage, Cliq chat and Meeting from $3 per user per month billed yearly.

## Price

${PRICE_TABLE}

For a five-person team over a year, Zoho Mail Lite (5 GB) comes to $60 a year and Google Workspace Business Starter to $420 a year. Zoho Workplace Standard, which adds office apps and file storage, comes to $180 a year for the same team.

## The free plan

Zoho Mail Free gives up to 5 users a 5 GB mailbox each on one custom domain. It has no file storage, and IMAP, POP and ActiveSync are not included, so you use Zoho's web and mobile apps rather than a desktop mail client. Zoho says the free plan is available only in select data centers. When you add a sixth user, every user moves to a paid plan. Google Workspace has no free tier; its 14-day trial is the only way to try it without paying.

## Apps

Google Workspace includes Gmail, Drive, Docs, Sheets, Slides, Meet, Calendar and Chat on every business plan. Gemini works in Gmail on every plan, and in Docs and Sheets from Business Standard. Zoho Mail plans are email-first; Zoho Workplace bundles mail with Writer, Sheet and Show, WorkDrive, Cliq and Meeting.

## Storage

Zoho gives each user a fixed mailbox: 5 GB or 10 GB on Mail Lite, 50 GB on Mail Premium, 30 GB on Workplace Standard and 100 GB on Workplace Professional. Google Workspace pools email and file storage: 30 GB per user on Starter, 2 TB on Standard and 5 TB on Plus.

## Who should pick which

Pick Zoho Mail for the lowest cost per mailbox, a free plan for up to five people, or a mail-only setup. Pick Google Workspace if your team already works in Gmail and Google Docs or needs Meet and Gemini in the same plan. If you are also weighing Microsoft, see Google Workspace vs Microsoft 365.`;

const BUILT = buildEditorialComparison({
  slug: "zoho-mail-vs-google-workspace",
  title: "Zoho Mail vs Google Workspace",
  shortAnswer: SHORT_ANSWER,
  verdict: "Zoho Mail: free for up to 5 users on one domain, paid mailboxes from $1 per user per month billed yearly.\n\nGoogle Workspace: from $7 per user per month with a one-year commitment, with Gmail, Docs, Sheets, Meet and Gemini.\n\nPrices are US list prices as of December 2026; check both pricing pages before you buy.",
  category: "software",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {"id": "zoho-mail", "slug": "zoho-mail", "name": "Zoho Mail", "shortDesc": "Zoho's business email, sold alone or inside the Zoho Workplace suite.", "imageUrl": null, "entityType": "software", "position": 0, "pros": ["Free plan for up to 5 users on one domain", "Paid mailboxes from $1 per user per month, billed yearly", "Workplace adds office apps, WorkDrive and Meeting from $3"], "cons": ["Free plan has no IMAP, POP or ActiveSync", "Mail Lite and Mail Premium are billed yearly only"], "bestFor": "Small teams that want custom-domain email at the lowest cost"},
    {"id": "google-workspace", "slug": "google-workspace", "name": "Google Workspace", "shortDesc": "Google's business suite: Gmail, Drive, Docs, Sheets, Meet and Gemini.", "imageUrl": null, "entityType": "software", "position": 1, "pros": ["Gmail, Docs, Sheets, Slides and Meet on every plan", "Pooled storage: 30 GB, 2 TB or 5 TB per user", "Every business plan can be paid monthly"], "cons": ["No free plan", "Starts at $7 per user per month with a one-year commitment"], "bestFor": "Teams that already work in Gmail and Google Docs"},
  ],
  keyDifferences: [{"label": "Free plan", "entityAValue": "Up to 5 users, 5 GB each", "entityBValue": "None; 14-day trial", "winner": "tie"}, {"label": "Cheapest paid mailbox", "entityAValue": "$1 per user a month, yearly", "entityBValue": "$7 per user a month, one-year commitment", "winner": "tie"}, {"label": "Office apps", "entityAValue": "Zoho Workplace from $3", "entityBValue": "Included on every plan", "winner": "tie"}, {"label": "Storage model", "entityAValue": "Fixed mailbox per user", "entityBValue": "Pooled with Drive", "winner": "tie"}],
  attributes: [
    textAttr("a0", "Free plan", "Business email", "zoho-mail", "google-workspace", "Up to 5 users, 5 GB each, one domain; no IMAP/POP/ActiveSync", "None; 14-day trial"),
    textAttr("a1", "Entry price", "Business email", "zoho-mail", "google-workspace", "Mail Lite $1 (5 GB) or $1.25 (10 GB), yearly", "Business Starter $7 with a one-year commitment, $8.40 without"),
    textAttr("a2", "Mid tier", "Business email", "zoho-mail", "google-workspace", "Mail Premium $4 (50 GB), yearly", "Business Standard $14 with a one-year commitment (2 TB pooled)"),
    textAttr("a3", "Suite with office apps", "Business email", "zoho-mail", "google-workspace", "Workplace Standard $3 a month, Professional $6, billed yearly", "Docs, Sheets, Slides on every plan"),
    textAttr("a4", "Mailbox storage", "Business email", "zoho-mail", "google-workspace", "5 GB to 100 GB per user by plan", "30 GB / 2 TB / 5 TB pooled per user"),
  ],
  faqs: [
    {"question": "Is Zoho Mail really free?", "answer": "Yes, for up to 5 users. Zoho Mail Free gives each user 5 GB of mail storage on one custom domain. It has no file storage and no IMAP, POP or ActiveSync, and Zoho says it is available only in select data centers. Adding a sixth user moves every user to a paid plan."},
    {"question": "Is Zoho Mail cheaper than Google Workspace?", "answer": "Yes. Zoho Mail Lite is $1 per user per month billed yearly, against $7 per user per month for Google Workspace Business Starter with a one-year commitment, as of December 2026. For five users that is $60 a year against $420 a year."},
    {"question": "Can I use Outlook or Apple Mail with Zoho Mail?", "answer": "On a paid plan. Zoho's free plan does not include IMAP, POP or ActiveSync, so desktop clients need Mail Lite or a higher plan. Google Workspace supports Gmail plus third-party clients on every plan."},
    {"question": "Does Zoho have an equivalent to Google Docs?", "answer": "Zoho Workplace includes Writer, Sheet and Show, WorkDrive file storage, Cliq chat and Meeting. Workplace Standard is $3 per user per month billed yearly or $4 monthly; Professional is $6 or $7."},
    {"question": "How much storage does each give?", "answer": "Zoho gives a fixed mailbox per user: 5 GB or 10 GB on Mail Lite, 50 GB on Mail Premium, 30 GB on Workplace Standard and 100 GB on Workplace Professional. Google Workspace pools storage shared by Gmail and Drive: 30 GB per user on Starter, 2 TB on Standard and 5 TB on Plus."},
    {"question": "Can I pay monthly?", "answer": "Yes, with both on some plans. Google Workspace costs $8.40, $16.80 or $26.40 per user a month with no commitment. Its $7, $14 and $22 prices can also be paid monthly, but you commit to a year. Zoho Mail Lite and Mail Premium are yearly only; Zoho Workplace plans can be billed monthly."},
  ],
  relatedComparisons: [{"slug": "google-workspace-vs-microsoft-365", "title": "Google Workspace vs Microsoft 365", "category": "software"}, {"slug": "outlook-vs-gmail", "title": "Outlook vs Gmail", "category": "software"}, {"slug": "fastmail-vs-proton-mail", "title": "Fastmail vs Proton Mail", "category": "software"}],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: { tldr: SHORT_ANSWER, winnerName: null, winnerReason: "Zoho Mail for the lowest cost and a free plan for up to 5 users; Google Workspace for Gmail with Docs, Sheets and Meet.", keyFact: "Zoho Mail Lite is $1 per user per month billed yearly; Google Workspace Business Starter is $7 with a one-year commitment." },
  citationStats: {"sourceCount": 3, "dataPointCount": 16, "reviewsAnalyzed": null, "preferencePercent": null, "preferenceEntity": null, "lastResearched": "2026-12-31", "sources": [{"name": "Zoho Mail: Pricing", "url": ZOHO_PRICING}, {"name": "Google Workspace: Flexible and Annual plan prices", "url": GW_PRICES}, {"name": "Google Workspace: Pricing", "url": GW_PRICING}]},
  resources: [
    {"type": "external", "label": "Zoho Mail: Pricing", "url": ZOHO_PRICING, "description": "Mail Free up to 5 users; Mail Lite $1 or $1.25 and Mail Premium $4 yearly; Workplace Standard $3 and Professional $6 yearly."},
    {"type": "external", "label": "Google Workspace: Flexible and Annual plan prices", "url": GW_PRICES, "description": "Business Starter $7, Standard $14, Plus $22 per user per month with a one-year commitment; $8.40, $16.80, $26.40 without."},
    {"type": "external", "label": "Google Workspace: Pricing", "url": GW_PRICING, "description": "Pooled storage 30 GB, 2 TB or 5 TB per user; 14-day trial; 300-user cap."},
  ],
  metaTitle: "Zoho Mail vs Google Workspace (2026 Prices)",
});

BUILT.metadata.metaDescription = "Zoho Mail vs Google Workspace: free plan for 5 users vs $7 per user, mailbox storage, office apps and billing compared. December 2026 prices.";

export const ZOHO_MAIL_VS_GOOGLE_WORKSPACE: EditorialComparison = BUILT;
