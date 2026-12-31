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
const UPDATED = "2026-12-31T00:00:00Z";

const GOOGLE_STORAGE = "https://support.google.com/mail/answer/9312312";
const OUTLOOK_STORAGE = "https://support.microsoft.com/en-us/Outlook/storage-limits-in-outlook-com";
const M365_BASIC = "https://www.microsoft.com/en-us/microsoft-365/basic";
const GMAIL_ADS = "https://support.google.com/mail/answer/10434152?hl=en";
const GMAIL_OTHER_ACCOUNTS = "https://support.google.com/mail/answer/17101213?hl=en";

const SHORT_ANSWER = "On free accounts, Outlook.com gives you a 15 GB mailbox, plus a separate 5 GB of cloud storage that OneDrive files and email attachments share. Gmail's free 15 GB is shared with Google Drive and Google Photos. Keep an eye on both, because a full OneDrive stops Outlook.com mail and a full Google account can stop Gmail. Choose Gmail if you already use Android, Google Docs or Google Photos; choose Outlook if you live in Windows, Word and Excel, or want an ad-free inbox for $19.99 a year with Microsoft 365 Basic.";

const STORAGE_TABLE = [
  "Free personal accounts, December 2026.",
  "| | Gmail | Outlook.com |",
  "| --- | --- | --- |",
  "| Free email storage | Up to 15 GB, shared with Drive and Photos | 15 GB mailbox |",
  "| Free file storage | Same 15 GB pool | 5 GB, for OneDrive files and Outlook.com attachments |",
  "| When storage is full | Sending and receiving mail can be affected | No sending or receiving, whether the mailbox or the 5 GB of cloud storage is full |",
  "| Paid upgrade | Google One storage plans | Microsoft 365 Basic: $19.99 a year or $1.99 a month, 100 GB mailbox, ad-free |",
].join("\n");

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Both free accounts offer up to 15 GB, but Gmail shares its space with Google Drive and Google Photos, while Outlook.com keeps a 15 GB mailbox apart from 5 GB of OneDrive.
- When a Google account runs out of space, Google says your ability to send and receive email in Gmail can be affected. In Outlook.com you can't send or receive once the mailbox or the 5 GB of cloud storage is full.
- Microsoft 365 Basic, listed at $19.99 a year or $1.99 a month, gives an ad-free Outlook inbox with 100 GB of mailbox storage plus 100 GB of cloud storage.
- For a business address on your own domain, compare Google Workspace vs Microsoft 365 instead: both start at $7 per user per month with a one-year commitment.

## Storage

${STORAGE_TABLE}

The storage model matters more than the headline number. A Gmail user who backs up phone photos to Google Photos draws on the same 15 GB as their inbox. Google says that when the account is full you can still sign in, but Drive uploads and Photos backups stop and Gmail sending and receiving can be affected. Outlook.com has a 15 GB mailbox for mail, while OneDrive files, Outlook.com attachments and Microsoft 365 apps share a separate 5 GB of cloud storage. If either one is full, Microsoft says you can't send or receive email. When it's the mailbox, mail sent to you goes back to the sender. Microsoft also notes that deleted items still count toward the mailbox until you empty Deleted Items or they are removed after 30 days.

## Ads and paid upgrades

Microsoft 365 Basic adds an ad-free Outlook inbox, a 100 GB mailbox and 100 GB of cloud storage for $19.99 a year or $1.99 a month. Microsoft 365 subscribers on other personal plans also get a 100 GB mailbox per person. Personal Gmail accounts show ads in the Promotions and Social tabs, and Google says work and school accounts never do. Google One plans raise the storage that Gmail, Drive and Photos share.

## Which ecosystem you live in

Gmail fits people who use Android, Chrome, Google Docs, Google Calendar and Google Photos. Outlook fits people on Windows who use Word, Excel and OneDrive, and it reads Gmail accounts too in the Outlook apps. The Gmail app on phones can add an Outlook account too. Gmail in a browser can't: it stops collecting mail from other services in January 2027. You do not have to move your address to try a different inbox.

## Email on your own domain

Neither free account gives you an address on your own domain such as you@yourcompany.com. For that, Google Workspace and Microsoft 365 business plans both start at $7 per user per month with a one-year commitment, and Zoho Mail starts at $1 per user per month, billed yearly. Our Google Workspace vs Microsoft 365 and Zoho Mail vs Google Workspace pages cover those choices.`;

const BUILT = buildEditorialComparison({
  slug: "outlook-vs-gmail",
  title: "Outlook vs Gmail",
  shortAnswer: SHORT_ANSWER,
  verdict: "Outlook.com: 15 GB mailbox kept apart from 5 GB of OneDrive; ad-free with Microsoft 365 Basic at $19.99 a year.\n\nGmail: 15 GB shared with Google Drive and Google Photos; best fit for Android and Google Docs users.\n\nFor email on your own domain, compare Google Workspace and Microsoft 365 business plans.",
  category: "software",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {"id": "outlook", "slug": "outlook", "name": "Outlook", "shortDesc": "Microsoft's free Outlook.com email service and Outlook apps.", "imageUrl": null, "entityType": "software", "position": 0, "pros": ["15 GB mailbox separate from 5 GB OneDrive", "Ad-free inbox and 100 GB mailbox with Microsoft 365 Basic", "Fits Windows, Word, Excel and OneDrive"], "cons": ["Free cloud storage is 5 GB, and mail stops when it is full", "Ad-free inbox needs a Microsoft 365 plan"], "bestFor": "Windows and Microsoft Office users"},
    {"id": "gmail", "slug": "gmail", "name": "Gmail", "shortDesc": "Google's free email service, part of every Google account.", "imageUrl": null, "entityType": "software", "position": 1, "pros": ["15 GB free across Gmail, Drive and Photos", "Fits Android, Chrome and Google Docs", "Same account opens Drive, Calendar and Photos"], "cons": ["Storage is shared with Drive and Photos, and the Promotions and Social tabs show ads", "A full account can affect sending and receiving mail"], "bestFor": "Android, Chrome and Google Docs users"},
  ],
  keyDifferences: [{"label": "Free email storage", "entityAValue": "15 GB mailbox", "entityBValue": "Up to 15 GB, shared with Drive and Photos", "winner": "tie"}, {"label": "Free file storage", "entityAValue": "5 GB OneDrive, separate", "entityBValue": "Same 15 GB pool", "winner": "tie"}, {"label": "Ads in the inbox", "entityAValue": "Gone with Microsoft 365 Basic, $19.99 a year", "entityBValue": "In the Promotions and Social tabs; none on work or school accounts", "winner": "tie"}],
  attributes: [
    textAttr("a0", "Free storage", "Email", "outlook", "gmail", "15 GB mailbox + 5 GB for files and attachments", "Up to 15 GB shared with Drive and Photos"),
    textAttr("a1", "When storage is full", "Email", "outlook", "gmail", "No sending or receiving until you free space", "Sending and receiving can be affected"),
    textAttr("a2", "Paid upgrade", "Email", "outlook", "gmail", "Microsoft 365 Basic: 100 GB mailbox, ad-free, $19.99 a year", "Google One storage plans"),
    textAttr("a3", "Ecosystem", "Email", "outlook", "gmail", "Windows, Word, Excel, OneDrive", "Android, Chrome, Docs, Photos"),
    textAttr("a4", "Own domain", "Email", "outlook", "gmail", "Microsoft 365 business plans from $7 per user a month", "Google Workspace from $7 per user a month"),
  ],
  faqs: [
    {"question": "Is Outlook or Gmail better?", "answer": "It depends on where you work. Outlook.com gives a 15 GB mailbox kept apart from 5 GB of OneDrive, and fits Windows and Office users. Gmail's free 15 GB is shared with Google Drive and Google Photos, and it fits Android and Google Docs users."},
    {"question": "Which gives more free storage, Outlook or Gmail?", "answer": "Both offer up to 15 GB, but they count it differently. Outlook.com has a 15 GB mailbox plus a separate 5 GB of cloud storage, shared by OneDrive files and Outlook.com attachments. Gmail's up to 15 GB is shared across Gmail, Google Drive and Google Photos."},
    {"question": "What happens when my Gmail or Outlook storage is full?", "answer": "In Outlook.com you can't send or receive email once your 15 GB mailbox or your 5 GB of cloud storage is full. With a full mailbox, mail sent to you is returned to the sender. For Gmail, Google says you can still sign in, but Drive uploads and Photos backups stop, and your ability to send and receive email in Gmail can be affected. If you stay over the limit for two years or more, Google says content may be removed after at least three months' notice."},
    {"question": "How do I get Outlook without ads?", "answer": "Microsoft 365 Basic, listed at $19.99 a year or $1.99 a month, includes an ad-free Outlook inbox with 100 GB of mailbox storage and 100 GB of cloud storage."},
    {"question": "Can I use my own domain with Outlook or Gmail?", "answer": "Not on the free accounts. For an address like you@yourcompany.com, Google Workspace and Microsoft 365 business plans both start at $7 per user per month with a one-year commitment. Zoho Mail offers a free plan for up to 5 users on one domain."},
    {"question": "Can I read Gmail in Outlook?", "answer": "Yes. The Outlook apps can add a Gmail account, and the Gmail app on Android, iPhone and iPad can add other accounts. Gmail in a browser stops collecting mail from other services in January 2027."},
  ],
  relatedComparisons: [{"slug": "google-workspace-vs-microsoft-365", "title": "Google Workspace vs Microsoft 365", "category": "software"}, {"slug": "proton-mail-vs-gmail", "title": "Proton Mail vs Gmail", "category": "software"}, {"slug": "google-drive-vs-onedrive", "title": "Google Drive vs OneDrive", "category": "software"}],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: { tldr: SHORT_ANSWER, winnerName: null, winnerReason: "Outlook for a mailbox kept apart from file storage and Office users; Gmail for Android and Google Docs users.", keyFact: "Outlook.com's free 15 GB mailbox is separate from 5 GB of OneDrive; Gmail's free 15 GB is shared with Drive and Photos." },
  citationStats: {"sourceCount": 5, "dataPointCount": 11, "reviewsAnalyzed": null, "preferencePercent": null, "preferenceEntity": null, "lastResearched": "2026-12-31", "sources": [{"name": "Google: How your Google storage works", "url": GOOGLE_STORAGE}, {"name": "Microsoft: Storage limits in Outlook.com", "url": OUTLOOK_STORAGE}, {"name": "Microsoft 365 Basic", "url": M365_BASIC}, {"name": "Google: How Gmail protects your privacy", "url": GMAIL_ADS}, {"name": "Google: Changes to third-party email accounts in Gmail", "url": GMAIL_OTHER_ACCOUNTS}]},
  resources: [
    {"type": "external", "label": "Google: How your Google storage works", "url": GOOGLE_STORAGE, "description": "Up to 15 GB per Google account, shared across Gmail, Drive and Photos; what happens when it is full."},
    {"type": "external", "label": "Microsoft: Storage limits in Outlook.com", "url": OUTLOOK_STORAGE, "description": "15 GB free mailbox, separate 5 GB cloud storage; 100 GB mailbox for Microsoft 365 subscribers."},
    {"type": "external", "label": "Microsoft 365 Basic", "url": M365_BASIC, "description": "$19.99 a year or $1.99 a month; ad-free Outlook with a 100 GB mailbox and 100 GB cloud storage."},
    {"type": "external", "label": "Google: How Gmail protects your privacy", "url": GMAIL_ADS, "description": "Ads in the Promotions and Social tabs of personal accounts; none on work or school accounts."},
    {"type": "external", "label": "Google: Changes to third-party email accounts in Gmail", "url": GMAIL_OTHER_ACCOUNTS, "description": "What stops in Gmail on the web in January 2027, and what stays in the phone apps."},
  ],
  metaTitle: "Outlook vs Gmail: Storage, Ads and Price (2026)",
});

BUILT.metadata.metaDescription = "Outlook vs Gmail: 15 GB mailbox vs 15 GB shared with Drive and Photos, ad-free upgrades, and which fits Windows or Android users.";

export const OUTLOOK_VS_GMAIL: EditorialComparison = BUILT;
