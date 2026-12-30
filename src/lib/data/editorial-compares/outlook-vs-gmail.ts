import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Outlook vs Gmail (free personal accounts), opened 19 December 2026 (email hosting category).
 * Official sources:
 * - support.google.com/mail/answer/9312312: "up to 15 GB of storage, which is shared across
 *   Gmail, Google Drive, and Google Photos"; when full, sending and receiving can be impacted.
 * - support.microsoft.com "Storage limits in Outlook.com": 15 GB free Outlook.com email storage,
 *   separate from 5 GB free Microsoft cloud storage (OneDrive, attachments, Microsoft 365 apps);
 *   Microsoft 365 subscribers get a 100 GB mailbox per person.
 * - microsoft.com/microsoft-365/basic: Microsoft 365 Basic $19.99 a year or $1.99 a month, ad-free
 *   Outlook, 100 GB mailbox, 100 GB cloud storage (Microsoft page copy dated 26 Oct 2026).
 * Business plans (Workspace vs Microsoft 365) live on their own compare. No winner.
 */

const PUBLISHED = "2026-12-19T00:00:00Z";

const GOOGLE_STORAGE = "https://support.google.com/mail/answer/9312312";
const OUTLOOK_STORAGE = "https://support.microsoft.com/en-us/Outlook/storage-limits-in-outlook-com";
const M365_BASIC = "https://www.microsoft.com/en-us/microsoft-365/basic";

const SHORT_ANSWER = "On free accounts, Outlook.com gives you more room for email: 15 GB of mailbox storage kept separate from 5 GB of OneDrive cloud storage. Gmail's free 15 GB is shared with Google Drive and Google Photos, so a full photo backup can stop new mail. Choose Gmail if you already use Android, Google Docs or Google Photos; choose Outlook if you live in Windows, Word and Excel, or want an ad-free inbox for $19.99 a year with Microsoft 365 Basic.";

const STORAGE_TABLE = [
  "Free personal accounts, December 2026.",
  "| | Gmail | Outlook.com |",
  "| --- | --- | --- |",
  "| Free email storage | Up to 15 GB, shared with Drive and Photos | 15 GB mailbox |",
  "| Free file storage | Same 15 GB pool | 5 GB OneDrive, separate from the mailbox |",
  "| When storage is full | Sending and receiving mail can be affected | Free space by emptying Deleted Items |",
  "| Paid upgrade | Google One storage plans | Microsoft 365 Basic: $19.99 a year or $1.99 a month, 100 GB mailbox, ad-free |",
].join("\n");

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Both free accounts start at 15 GB, but Gmail shares its 15 GB with Google Drive and Google Photos, while Outlook.com keeps a 15 GB mailbox apart from 5 GB of OneDrive.
- When a Google account runs out of space, Google says your ability to send and receive email in Gmail can be affected.
- Microsoft 365 Basic, listed at $19.99 a year or $1.99 a month, gives an ad-free Outlook inbox with 100 GB of mailbox storage plus 100 GB of cloud storage.
- For a business address on your own domain, compare Google Workspace vs Microsoft 365 instead: both start at $7 per user per month on an annual plan.

## Storage

${STORAGE_TABLE}

The storage model matters more than the headline number. A Gmail user who backs up phone photos to Google Photos draws on the same 15 GB as their inbox. Google says that when the account is full you can still sign in, but Drive uploads and Photos backups stop and Gmail sending and receiving can be affected. Outlook.com counts mail against its own 15 GB mailbox; attachments saved to OneDrive and Microsoft 365 files draw on the separate 5 GB of cloud storage. Microsoft notes that deleted items still count toward the mailbox until you empty Deleted Items or they are removed after 30 days.

## Ads and paid upgrades

Microsoft 365 Basic adds an ad-free Outlook inbox, a 100 GB mailbox and 100 GB of cloud storage for $19.99 a year or $1.99 a month. Microsoft 365 subscribers on other personal plans also get a 100 GB mailbox per person. Gmail upgrades come through Google One storage plans, which raise the shared pool for Gmail, Drive and Photos together.

## Which ecosystem you live in

Gmail fits people who use Android, Chrome, Google Docs, Google Calendar and Google Photos. Outlook fits people on Windows who use Word, Excel and OneDrive, and it reads Gmail accounts too in the Outlook apps. Each service's apps can add the other account, so you do not have to move your address to try a different inbox.

## Email on your own domain

Neither free account gives you an address on your own domain such as you@yourcompany.com. For that, Google Workspace and Microsoft 365 business plans both start at $7 per user per month on an annual plan, and cheaper hosts such as Zoho Mail start at $1. Our Google Workspace vs Microsoft 365 and Zoho Mail vs Google Workspace pages cover those choices.`;

const BUILT = buildEditorialComparison({
  slug: "outlook-vs-gmail",
  title: "Outlook vs Gmail",
  shortAnswer: SHORT_ANSWER,
  verdict: "Outlook.com: 15 GB mailbox kept apart from 5 GB of OneDrive; ad-free with Microsoft 365 Basic at $19.99 a year.\n\nGmail: 15 GB shared with Google Drive and Google Photos; best fit for Android and Google Docs users.\n\nFor email on your own domain, compare Google Workspace and Microsoft 365 business plans.",
  category: "software",
  publishedAt: PUBLISHED,
  updatedAt: PUBLISHED,
  entities: [
    {"id": "outlook", "slug": "outlook", "name": "Outlook", "shortDesc": "Microsoft's free Outlook.com email service and Outlook apps.", "imageUrl": null, "entityType": "software", "position": 0, "pros": ["15 GB mailbox separate from 5 GB OneDrive", "Ad-free inbox and 100 GB mailbox with Microsoft 365 Basic", "Fits Windows, Word, Excel and OneDrive"], "cons": ["Free cloud storage is 5 GB", "Ad-free inbox needs a Microsoft 365 plan"], "bestFor": "Windows and Microsoft Office users"},
    {"id": "gmail", "slug": "gmail", "name": "Gmail", "shortDesc": "Google's free email service, part of every Google account.", "imageUrl": null, "entityType": "software", "position": 1, "pros": ["15 GB free across Gmail, Drive and Photos", "Fits Android, Chrome and Google Docs", "Same account opens Drive, Calendar and Photos"], "cons": ["Storage is shared with Drive and Photos", "A full account can affect sending and receiving mail"], "bestFor": "Android, Chrome and Google Docs users"},
  ],
  keyDifferences: [{"label": "Free email storage", "entityAValue": "15 GB mailbox", "entityBValue": "Up to 15 GB, shared with Drive and Photos", "winner": "tie"}, {"label": "Free file storage", "entityAValue": "5 GB OneDrive, separate", "entityBValue": "Same 15 GB pool", "winner": "tie"}, {"label": "Cheapest ad-free upgrade", "entityAValue": "Microsoft 365 Basic, $19.99 a year", "entityBValue": "Google One storage plans", "winner": "tie"}],
  attributes: [
    textAttr("a0", "Free storage", "Email", "outlook", "gmail", "15 GB mailbox + 5 GB OneDrive", "Up to 15 GB shared with Drive and Photos"),
    textAttr("a1", "When storage is full", "Email", "outlook", "gmail", "Empty Deleted Items to free space", "Sending and receiving can be affected"),
    textAttr("a2", "Paid upgrade", "Email", "outlook", "gmail", "Microsoft 365 Basic: 100 GB mailbox, ad-free, $19.99 a year", "Google One storage plans"),
    textAttr("a3", "Ecosystem", "Email", "outlook", "gmail", "Windows, Word, Excel, OneDrive", "Android, Chrome, Docs, Photos"),
    textAttr("a4", "Own domain", "Email", "outlook", "gmail", "Microsoft 365 business plans from $7 per user", "Google Workspace from $7 per user"),
  ],
  faqs: [
    {"question": "Is Outlook or Gmail better?", "answer": "It depends on where you work. Outlook.com gives a 15 GB mailbox kept apart from 5 GB of OneDrive, and fits Windows and Office users. Gmail's free 15 GB is shared with Google Drive and Google Photos, and it fits Android and Google Docs users."},
    {"question": "Which gives more free storage, Outlook or Gmail?", "answer": "Both start at 15 GB, but they count it differently. Outlook.com has a 15 GB mailbox plus a separate 5 GB of OneDrive cloud storage. Gmail's up to 15 GB is shared across Gmail, Google Drive and Google Photos."},
    {"question": "What happens when my Gmail storage is full?", "answer": "Google says you can still sign in, but Drive uploads and Photos backups stop, and your ability to send and receive email in Gmail can be affected. If you stay over the limit for two years or more, Google says content may be removed after at least three months' notice."},
    {"question": "How do I get Outlook without ads?", "answer": "Microsoft 365 Basic, listed at $19.99 a year or $1.99 a month, includes an ad-free Outlook inbox with 100 GB of mailbox storage and 100 GB of cloud storage."},
    {"question": "Can I use my own domain with Outlook or Gmail?", "answer": "Not on the free accounts. For an address like you@yourcompany.com, Google Workspace and Microsoft 365 business plans both start at $7 per user per month on an annual plan. Zoho Mail offers a free plan for up to 5 users on one domain."},
    {"question": "Can I read Gmail in Outlook?", "answer": "Yes. The Outlook apps can add a Gmail account, and Gmail's apps can add other accounts too, so you can try either inbox without changing your address."},
  ],
  relatedComparisons: [{"slug": "google-workspace-vs-microsoft-365", "title": "Google Workspace vs Microsoft 365", "category": "software"}, {"slug": "proton-mail-vs-gmail", "title": "Proton Mail vs Gmail", "category": "software"}, {"slug": "google-drive-vs-onedrive", "title": "Google Drive vs OneDrive", "category": "software"}],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: { tldr: SHORT_ANSWER, winnerName: null, winnerReason: "Outlook for a mailbox kept apart from file storage and Office users; Gmail for Android and Google Docs users.", keyFact: "Outlook.com's free 15 GB mailbox is separate from 5 GB of OneDrive; Gmail's free 15 GB is shared with Drive and Photos." },
  citationStats: {"sourceCount": 3, "dataPointCount": 11, "reviewsAnalyzed": null, "preferencePercent": null, "preferenceEntity": null, "lastResearched": "2026-12-19", "sources": [{"name": "Google: How your Google storage works", "url": GOOGLE_STORAGE}, {"name": "Microsoft: Storage limits in Outlook.com", "url": OUTLOOK_STORAGE}, {"name": "Microsoft 365 Basic", "url": M365_BASIC}]},
  resources: [
    {"type": "external", "label": "Google: How your Google storage works", "url": GOOGLE_STORAGE, "description": "Up to 15 GB per Google account, shared across Gmail, Drive and Photos; what happens when it is full."},
    {"type": "external", "label": "Microsoft: Storage limits in Outlook.com", "url": OUTLOOK_STORAGE, "description": "15 GB free mailbox, separate 5 GB cloud storage; 100 GB mailbox for Microsoft 365 subscribers."},
    {"type": "external", "label": "Microsoft 365 Basic", "url": M365_BASIC, "description": "$19.99 a year or $1.99 a month; ad-free Outlook with a 100 GB mailbox and 100 GB cloud storage."},
  ],
  metaTitle: "Outlook vs Gmail: Storage, Ads and Price (2026)",
});

BUILT.metadata.metaDescription = "Outlook vs Gmail: 15 GB mailbox vs 15 GB shared with Drive and Photos, ad-free upgrades, and which fits Windows or Android users.";

export const OUTLOOK_VS_GMAIL: EditorialComparison = BUILT;
