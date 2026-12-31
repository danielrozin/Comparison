import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Proton Mail vs Gmail (personal accounts), opened 19 December 2026 (email hosting category).
 * Official sources:
 * - proton.me/mail/pricing (copy dated 18 Dec 2026, 12-month prices only): Free up to 1 GB (starts at
 *   500 MB, 1 GB after the Get started checklist), 150 messages a day, 1 address, no custom domain;
 *   Mail Plus $3.99/mo billed $47.88 a year, 15 GB, 10 addresses, 1 custom domain; Proton Unlimited
 *   $9.99/mo billed $119.88 a year, 500 GB, 15 addresses, 3 custom domains.
 * - proton.me/support/proton-mail-encryption-explained: zero-access encryption of the inbox;
 *   end-to-end between Proton users; TLS to other providers; password-protected emails for
 *   end-to-end to non-Proton addresses; subject lines not end-to-end encrypted.
 * - support.google.com/mail/answer/9312312: up to 15 GB shared across Gmail, Drive and Photos.
 * No winner. No shop links until the Proton affiliate program is joined.
 */

const PUBLISHED = "2026-12-19T00:00:00Z";
const UPDATED = "2026-12-31T00:00:00Z";

const PROTON_PRICING = "https://proton.me/mail/pricing";
const PROTON_ENCRYPTION = "https://proton.me/support/proton-mail-encryption-explained";
const GMAIL_ENCRYPTION = "https://support.google.com/mail/answer/13317990";
const GOOGLE_STORAGE = "https://support.google.com/mail/answer/9312312";

const SHORT_ANSWER = "Choose Proton Mail for privacy: your inbox uses zero-access encryption, so Proton says it cannot read your mail, and messages between Proton users are end-to-end encrypted. Choose Gmail for space and convenience: the free account gives up to 15 GB, shared with Google Drive and Photos, against up to 1 GB on Proton Free, which also caps you at 150 messages a day. Proton Mail Plus, at $3.99 a month billed yearly, raises that to 15 GB and adds a custom domain.";

const PLAN_TABLE = [
  "Personal plans, US prices billed yearly, December 2026.",
  "| | Proton Mail | Gmail |",
  "| --- | --- | --- |",
  "| Free storage | Up to 1 GB (starts at 500 MB) | Up to 15 GB, shared with Drive and Photos |",
  "| Addresses on the free plan | 1 | 1 |",
  "| Paid email plan | Mail Plus: $3.99 a month ($47.88 a year) or $4.99 month to month, 15 GB, 10 addresses, 1 custom domain | Google One storage plans raise the shared pool |",
  "| Larger plan | Proton Unlimited: $9.99 a month ($119.88 a year), 500 GB, 3 custom domains | Google One higher tiers |",
  "| Encryption model | Zero-access storage; end-to-end between Proton users | Not end-to-end encrypted |",
].join("\n");

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Proton stores every message with zero-access encryption and end-to-end encrypts mail between Proton users. Mail to Gmail and other providers travels over TLS unless you send a password-protected email.
- Subject lines in Proton Mail are not end-to-end encrypted, so Proton suggests keeping them generic.
- Gmail's free account gives up to 15 GB shared with Google Drive and Google Photos. Proton Free gives up to 1 GB and 150 messages a day.
- Proton Mail Plus costs $3.99 a month billed yearly ($47.88) for 15 GB, 10 addresses and one custom domain.
- Gmail has no custom domain on a personal account; that needs Google Workspace, from $7 per user per month with a one-year commitment.

## Plans and price

${PLAN_TABLE}

## Encryption and privacy

Proton says every message and attachment in your inbox is secured with zero-access encryption, which means nobody else can access your emails, not even Proton. Messages between two Proton addresses are end-to-end encrypted in transit. When you write to a Gmail or Outlook address, Proton sends the message with TLS, and once delivered it is not end-to-end encrypted by default, so the recipient's provider may be able to read it. To keep it end-to-end encrypted, Proton offers password-protected emails, or the recipient can use PGP.

Proton notes that subject lines are not end-to-end encrypted, because they sit in the message header under the OpenPGP standard.

Gmail does not offer end-to-end encryption on personal accounts. Its strength is the link to the rest of your Google account.

## Storage and limits

A free Google account includes up to 15 GB, shared across Gmail, Google Drive and Google Photos. Proton Free starts at 500 MB and rises to 1 GB if you finish its Get started checklist within 18 days, with a limit of 150 messages a day, 3 folders, 3 labels and 1 filter. Mail Plus moves you to 15 GB and 10 addresses at $3.99 a month on a yearly plan.

## Custom domains

Proton Mail Plus includes one custom domain and Proton Unlimited includes three, so you can use an address such as you@yourname.com on a personal plan. A personal Gmail account can't host email on your own domain, though it can send from an address you have elsewhere. For Gmail on your domain you need Google Workspace, which starts at $7 per user per month with a one-year commitment.

## Who should pick which

Pick Proton Mail if privacy is the reason you are switching, or if you want your own domain for under $4 a month. Pick Gmail if you want the most free storage or rely on Google Docs, Photos and Calendar. If you want a private inbox without end-to-end encryption, see Fastmail vs Proton Mail.`;

const BUILT = buildEditorialComparison({
  slug: "proton-mail-vs-gmail",
  title: "Proton Mail vs Gmail",
  shortAnswer: SHORT_ANSWER,
  verdict: "Proton Mail: zero-access encryption, end-to-end between Proton users, custom domain from $3.99 a month billed yearly; free plan up to 1 GB.\n\nGmail: up to 15 GB free shared with Drive and Photos, tied into Google's apps; no end-to-end encryption on personal accounts.\n\nPrices are US list prices as of December 2026.",
  category: "software",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {"id": "proton-mail", "slug": "proton-mail", "name": "Proton Mail", "shortDesc": "Swiss encrypted email service from Proton.", "imageUrl": null, "entityType": "software", "position": 0, "pros": ["Zero-access encryption of the inbox", "End-to-end encryption between Proton users", "Custom domain on Mail Plus from $3.99 a month billed yearly"], "cons": ["Free plan up to 1 GB and 150 messages a day", "Subject lines are not end-to-end encrypted"], "bestFor": "People switching email for privacy"},
    {"id": "gmail", "slug": "gmail", "name": "Gmail", "shortDesc": "Google's free email service, part of every Google account.", "imageUrl": null, "entityType": "software", "position": 1, "pros": ["Up to 15 GB free", "Same account opens Drive, Docs, Calendar and Photos", "Familiar apps on Android, iOS and the web"], "cons": ["Storage shared with Drive and Photos", "No end-to-end encryption or custom domain on personal accounts"], "bestFor": "People who live in Google's apps"},
  ],
  keyDifferences: [{"label": "Encryption", "entityAValue": "Zero-access; end-to-end between Proton users", "entityBValue": "Not end-to-end encrypted", "winner": "tie"}, {"label": "Free storage", "entityAValue": "Up to 1 GB", "entityBValue": "Up to 15 GB, shared", "winner": "tie"}, {"label": "Lowest price with your own domain, a month", "entityAValue": "$3.99 on Mail Plus, billed yearly", "entityBValue": "$7 on Google Workspace, for each user", "winner": "tie"}],
  attributes: [
    textAttr("a0", "Encryption", "Email", "proton-mail", "gmail", "Zero-access storage; end-to-end between Proton users", "Not end-to-end on personal accounts"),
    textAttr("a1", "Free storage", "Email", "proton-mail", "gmail", "Up to 1 GB (starts at 500 MB)", "Up to 15 GB shared with Drive and Photos"),
    textAttr("a2", "Free plan limits", "Email", "proton-mail", "gmail", "150 messages a day, 1 address, 3 folders", "One address on a personal account"),
    textAttr("a3", "Paid email plan", "Email", "proton-mail", "gmail", "Mail Plus $3.99 a month billed yearly: 15 GB, 10 addresses", "Google One storage plans"),
    textAttr("a4", "Custom domain", "Email", "proton-mail", "gmail", "1 on Mail Plus, 3 on Unlimited", "Google Workspace from $7 per user a month"),
  ],
  faqs: [
    {"question": "Is Proton Mail more private than Gmail?", "answer": "Yes. Proton stores your mail with zero-access encryption and says it cannot read it, and messages between Proton users are end-to-end encrypted. Gmail does not offer end-to-end encryption on personal accounts. Mail from Proton to a Gmail address travels over TLS unless you send it as a password-protected email."},
    {"question": "Is Proton Mail free?", "answer": "Yes. Proton Free gives one address and starts at 500 MB, rising to 1 GB if you finish the Get started checklist within 18 days, with a limit of 150 messages a day. Mail Plus costs $3.99 a month billed yearly ($47.88) for 15 GB and 10 addresses, as of December 2026."},
    {"question": "Which gives more free storage?", "answer": "Gmail. A free Google account includes up to 15 GB, shared across Gmail, Drive and Photos. Proton Free gives up to 1 GB."},
    {"question": "Are Proton Mail subject lines encrypted?", "answer": "Not end-to-end. Proton says subject lines are not end-to-end encrypted because they sit in the message header under the OpenPGP standard, and it suggests using generic subjects. Message bodies and attachments in your inbox use zero-access encryption."},
    {"question": "Can I use my own domain with Proton Mail or Gmail?", "answer": "Proton Mail Plus includes one custom domain and Proton Unlimited includes three. A personal Gmail account can't host one; you need Google Workspace, which starts at $7 per user per month with a one-year commitment."},
    {"question": "Can I email Gmail users from Proton Mail?", "answer": "Yes. Proton sends to other providers over TLS. Once delivered, the message is not end-to-end encrypted by default. For end-to-end encryption to a Gmail address, use Proton's password-protected emails or PGP."},
  ],
  relatedComparisons: [{"slug": "fastmail-vs-proton-mail", "title": "Fastmail vs Proton Mail", "category": "software"}, {"slug": "outlook-vs-gmail", "title": "Outlook vs Gmail", "category": "software"}, {"slug": "signal-vs-whatsapp", "title": "Signal vs WhatsApp", "category": "software"}],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: { tldr: SHORT_ANSWER, winnerName: null, winnerReason: "Proton Mail for privacy and a cheap custom domain; Gmail for free storage and Google's apps.", keyFact: "Proton Free gives up to 1 GB and 150 messages a day; Gmail gives up to 15 GB shared with Drive and Photos." },
  citationStats: {"sourceCount": 4, "dataPointCount": 15, "reviewsAnalyzed": null, "preferencePercent": null, "preferenceEntity": null, "lastResearched": "2026-12-31", "sources": [{"name": "Proton Mail: Pricing", "url": PROTON_PRICING}, {"name": "Proton: Proton Mail encryption explained", "url": PROTON_ENCRYPTION}, {"name": "Google: How your Google storage works", "url": GOOGLE_STORAGE}, {"name": "Gmail Help: Client-side encryption", "url": GMAIL_ENCRYPTION}]},
  resources: [
    {"type": "external", "label": "Proton Mail: Pricing", "url": PROTON_PRICING, "description": "Free up to 1 GB and 150 messages a day; Mail Plus $3.99 a month billed yearly; Unlimited $9.99."},
    {"type": "external", "label": "Proton: Proton Mail encryption explained", "url": PROTON_ENCRYPTION, "description": "Zero-access encryption, end-to-end between Proton users, TLS to other providers, subject lines not end-to-end."},
    {"type": "external", "label": "Google: How your Google storage works", "url": GOOGLE_STORAGE, "description": "Up to 15 GB per Google account, shared across Gmail, Drive and Photos."},
    {"type": "external", "label": "Gmail Help: Client-side encryption", "url": GMAIL_ENCRYPTION, "description": "Only for four Google Workspace editions, not for personal accounts."},
  ],
  metaTitle: "Proton Mail vs Gmail: Privacy, Storage, Price",
});

BUILT.metadata.metaDescription = "Proton Mail vs Gmail: zero-access encryption vs 15 GB free, free-plan limits, custom domains and Mail Plus at $3.99 a month. December 2026.";

export const PROTON_MAIL_VS_GMAIL: EditorialComparison = BUILT;
