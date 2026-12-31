import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Fastmail vs Proton Mail, opened 19 December 2026 (email hosting category).
 * Official sources:
 * - fastmail.com/pricing (read 19 Dec 2026; the page uses "$" without a currency code):
 *   Individual $5/mo yearly ($60) or $6 monthly, 60 GB, custom domains; Duo $8/$10; Family $11/$14;
 *   Business Basic $3/$4 per user (6 GB, no custom domain), Standard $5/$6 (60 GB),
 *   Professional $9/$10 (150 GB); trial up to 30 days; no free plan.
 * - fastmail.com/features/security (copy dated 18 Dec 2026): "We don't offer end-to-end encryption
 *   in our own apps"; PGP or S/MIME in third-party apps; TLS 1.3; data residency EU or USA;
 *   two-step verification and passkeys.
 * - proton.me/mail/pricing (copy dated 18 Dec 2026): Free up to 1 GB, 150 messages a day;
 *   Mail Plus $3.99/mo billed $47.88 a year, 15 GB, 10 addresses, 1 custom domain;
 *   Unlimited $9.99/mo billed $119.88, 500 GB, 3 custom domains.
 * - proton.me/support/proton-mail-encryption-explained: zero-access encryption; end-to-end between
 *   Proton users; subject lines not end-to-end encrypted.
 * - proton.me/business/plans (copy dated 18 Dec 2026): Mail Essentials $6.99, Workspace Standard $12.99,
 *   Workspace Premium $19.99 per user per month on annual billing.
 * No winner. No shop links until the affiliate programs are joined.
 */

const PUBLISHED = "2026-12-19T00:00:00Z";
const UPDATED = "2026-12-31T00:00:00Z";

const FM_PRICING = "https://www.fastmail.com/pricing";
const FM_SECURITY = "https://www.fastmail.com/features/security/";
const PROTON_PRICING = "https://proton.me/mail/pricing";
const PROTON_ENCRYPTION = "https://proton.me/support/proton-mail-encryption-explained";
const PROTON_BUSINESS = "https://proton.me/business/plans";
const PROTON_PRIVACY = "https://proton.me/mail/privacy-policy";

const SHORT_ANSWER = "Choose Proton Mail if encryption is the point: your inbox uses zero-access encryption and mail between Proton users is end-to-end encrypted, and Mail Plus costs $3.99 a month billed yearly for 15 GB and one custom domain. Choose Fastmail if you want more storage and a standard inbox: Individual is $5 a month billed yearly for 60 GB with custom domains, but Fastmail says it does not offer end-to-end encryption in its own apps. Proton has a free plan; Fastmail has a trial of up to 30 days.";

const PRICE_TABLE = [
  "Personal and business plans, December 2026, before tax.",
  "| Plan | Fastmail | Proton Mail |",
  "| --- | --- | --- |",
  "| Free plan | None; trial up to 30 days | Yes: up to 1 GB, 150 messages a day |",
  "| One person, billed yearly | Individual: $5 a month ($60 a year), 60 GB | Mail Plus: $3.99 a month ($47.88 a year), 15 GB |",
  "| Custom domains | Yes, on Individual, Duo and Family | 1 on Mail Plus, 3 on Proton Unlimited |",
  "| Bigger personal plan | Family: $11 a month yearly, up to 6 people | Proton Unlimited: $9.99 a month yearly, 500 GB |",
  "| Business, per user | Basic $3 (no custom domain), Standard $5, Professional $9, billed yearly | Mail Essentials $6.99, Workspace Standard $12.99, Workspace Premium $19.99, billed yearly |",
].join("\n");

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Proton stores mail with zero-access encryption and end-to-end encrypts mail between Proton users. Fastmail encrypts mail in transit and at rest but says it does not offer end-to-end encryption in its own apps.
- Fastmail Individual is $5 a month billed yearly for 60 GB; Proton Mail Plus is $3.99 a month billed yearly for 15 GB.
- Proton has a free plan, up to 1 GB with a limit of 150 messages a day. Fastmail has no free plan, only a trial of up to 30 days.
- Fastmail lets you choose EU or USA as your primary data residency. Proton is a Swiss company with servers in Switzerland, Germany and Norway.
- Fastmail's Business Basic plan, at $3 per user billed yearly, does not support custom domains; Business Standard at $5 does.

## Price

${PRICE_TABLE}

Over a year for one person on yearly billing, Proton Mail Plus comes to $47.88 and Fastmail Individual to $60. Fastmail gives four times the storage for that $12.12 difference: 60 GB against 15 GB.

## Encryption

Proton says all messages and attachments in your inbox are secured with zero-access encryption, so nobody else can access them, not even Proton. Mail between Proton addresses is end-to-end encrypted. Mail to other providers goes over TLS and is not end-to-end encrypted once delivered, unless you use Proton's password-protected emails. Subject lines are not end-to-end encrypted.

Fastmail says communication between its data centers, servers and your devices is always encrypted, using TLS 1.3 with Perfect Forward Secrecy, and that data is stored encrypted on disk. It states plainly that it does not offer end-to-end encryption in its own apps; customers who want it can use PGP or S/MIME in third-party mail apps.

## Storage and accounts

Fastmail Individual includes 60 GB, Duo 120 GB and Family up to 360 GB across six people. Proton Mail Plus includes 15 GB and Proton Unlimited 500 GB. Proton Free starts at 500 MB and rises to 1 GB if you finish its Get started checklist within 18 days.

## Sign-in security and data location

Fastmail supports two-step verification and passkeys, and lets you choose EU or USA as your primary data residency. Proton is based in Switzerland and says its servers are only in Switzerland, Germany or Norway.

## Who should pick which

Pick Proton Mail if you want end-to-end encryption with other Proton users, a free plan, or the lowest price for one custom domain. Pick Fastmail if you want 60 GB of storage, standard email that works in any mail app without extra software, and a choice of EU or US data residency. If you are moving from Gmail, see Proton Mail vs Gmail.`;

const BUILT = buildEditorialComparison({
  slug: "fastmail-vs-proton-mail",
  title: "Fastmail vs Proton Mail",
  shortAnswer: SHORT_ANSWER,
  verdict: "Proton Mail: zero-access encryption, end-to-end between Proton users, a free plan, Mail Plus at $3.99 a month billed yearly for 15 GB.\n\nFastmail: no end-to-end encryption in its own apps, but 60 GB and custom domains on Individual at $5 a month billed yearly, with EU or US data residency.\n\nPrices are list prices as of December 2026.",
  category: "software",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {"id": "fastmail", "slug": "fastmail", "name": "Fastmail", "shortDesc": "Paid email service with custom domains, calendars and contacts.", "imageUrl": null, "entityType": "software", "position": 0, "pros": ["60 GB on Individual, $5 a month billed yearly", "Custom domains on Individual, Duo and Family", "EU or USA data residency, passkeys"], "cons": ["No end-to-end encryption in its own apps", "No free plan; trial up to 30 days"], "bestFor": "People who want a roomy inbox on their own domain"},
    {"id": "proton-mail", "slug": "proton-mail", "name": "Proton Mail", "shortDesc": "Swiss encrypted email service from Proton.", "imageUrl": null, "entityType": "software", "position": 1, "pros": ["Zero-access encryption of the inbox", "End-to-end encryption between Proton users", "Free plan; Mail Plus from $3.99 a month billed yearly"], "cons": ["Mail Plus includes 15 GB, against 60 GB on Fastmail Individual", "Subject lines are not end-to-end encrypted"], "bestFor": "People who want encrypted email"},
  ],
  keyDifferences: [{"label": "End-to-end encryption", "entityAValue": "Not in Fastmail's own apps", "entityBValue": "Between Proton users", "winner": "tie"}, {"label": "One person, billed yearly", "entityAValue": "$5 a month, 60 GB", "entityBValue": "$3.99 a month, 15 GB", "winner": "tie"}, {"label": "Free plan", "entityAValue": "None; trial up to 30 days", "entityBValue": "Up to 1 GB", "winner": "tie"}],
  attributes: [
    textAttr("a0", "Encryption", "Email", "fastmail", "proton-mail", "TLS 1.3 in transit, encrypted at rest; no end-to-end in own apps", "Zero-access storage; end-to-end between Proton users"),
    textAttr("a1", "Entry personal plan", "Email", "fastmail", "proton-mail", "Individual $5 a month yearly, $6 monthly, 60 GB", "Mail Plus $3.99 a month yearly, 15 GB"),
    textAttr("a2", "Free plan", "Email", "fastmail", "proton-mail", "None; trial up to 30 days", "Up to 1 GB, 150 messages a day"),
    textAttr("a3", "Custom domains", "Email", "fastmail", "proton-mail", "Individual, Duo, Family; business from Standard", "1 on Mail Plus, 3 on Unlimited"),
    textAttr("a4", "Data location", "Email", "fastmail", "proton-mail", "Choose EU or USA", "Switzerland, Germany or Norway"),
  ],
  faqs: [
    {"question": "Is Fastmail or Proton Mail more secure?", "answer": "Proton Mail offers more encryption: zero-access encryption of your inbox and end-to-end encryption between Proton users. Fastmail encrypts mail in transit with TLS 1.3 and at rest on disk, supports passkeys and two-step verification, but says it does not offer end-to-end encryption in its own apps."},
    {"question": "Which is cheaper, Fastmail or Proton Mail?", "answer": "Proton Mail Plus is $3.99 a month billed yearly ($47.88 a year) for 15 GB. Fastmail Individual is $5 a month billed yearly ($60 a year) for 60 GB, or $6 month to month, as of December 2026. Proton also has a free plan; Fastmail does not."},
    {"question": "Does Fastmail have a free plan?", "answer": "No. Fastmail offers a free trial of up to 30 days. Proton Mail has a free plan with up to 1 GB and a limit of 150 messages a day."},
    {"question": "Can I use my own domain on Fastmail and Proton Mail?", "answer": "Yes on both. Fastmail supports custom domains on Individual, Duo and Family, and on business plans from Standard ($5 per user billed yearly); Business Basic does not. Proton Mail Plus includes one custom domain and Proton Unlimited three."},
    {"question": "Does Fastmail support PGP?", "answer": "Not in its own apps. Fastmail says customers who want end-to-end encryption can use PGP or S/MIME in many third-party mail apps."},
    {"question": "Where is my data stored?", "answer": "Fastmail lets you choose EU or USA as your primary data residency. Proton is a Swiss company and says its servers are only in Switzerland, Germany or Norway."},
  ],
  relatedComparisons: [{"slug": "proton-mail-vs-gmail", "title": "Proton Mail vs Gmail", "category": "software"}, {"slug": "zoho-mail-vs-google-workspace", "title": "Zoho Mail vs Google Workspace", "category": "software"}, {"slug": "outlook-vs-gmail", "title": "Outlook vs Gmail", "category": "software"}],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: { tldr: SHORT_ANSWER, winnerName: null, winnerReason: "Proton Mail for encryption and a free plan; Fastmail for 60 GB, custom domains and EU or US data residency.", keyFact: "Fastmail Individual is $5 a month billed yearly for 60 GB; Proton Mail Plus is $3.99 for 15 GB." },
  citationStats: {"sourceCount": 6, "dataPointCount": 21, "reviewsAnalyzed": null, "preferencePercent": null, "preferenceEntity": null, "lastResearched": "2026-12-31", "sources": [{"name": "Fastmail: Pricing", "url": FM_PRICING}, {"name": "Fastmail: Security", "url": FM_SECURITY}, {"name": "Proton Mail: Pricing", "url": PROTON_PRICING}, {"name": "Proton: Proton Mail encryption explained", "url": PROTON_ENCRYPTION}, {"name": "Proton for Business: Plans", "url": PROTON_BUSINESS}, {"name": "Proton Mail: Privacy policy", "url": PROTON_PRIVACY}]},
  resources: [
    {"type": "external", "label": "Fastmail: Pricing", "url": FM_PRICING, "description": "Individual $5 a month billed yearly, or $6 billed monthly, 60 GB; business plans from $3 per user; trial up to 30 days."},
    {"type": "external", "label": "Fastmail: Security", "url": FM_SECURITY, "description": "TLS 1.3, encrypted at rest, no end-to-end in own apps, PGP or S/MIME in third-party apps, EU or USA data residency."},
    {"type": "external", "label": "Proton Mail: Pricing", "url": PROTON_PRICING, "description": "Free up to 1 GB; Mail Plus $3.99 a month billed yearly, 15 GB; Unlimited $9.99, 500 GB."},
    {"type": "external", "label": "Proton: Proton Mail encryption explained", "url": PROTON_ENCRYPTION, "description": "Zero-access encryption, end-to-end between Proton users, subject lines not end-to-end."},
    {"type": "external", "label": "Proton for Business: Plans", "url": PROTON_BUSINESS, "description": "Mail Essentials $6.99, Workspace Standard $12.99, Workspace Premium $19.99 per user per month, billed yearly."},
    {"type": "external", "label": "Proton Mail: Privacy policy", "url": PROTON_PRIVACY, "description": "Servers only in Switzerland, Germany or Norway; last changed September 14, 2026."},
  ],
  metaTitle: "Fastmail vs Proton Mail: Encryption and Price",
});

BUILT.metadata.metaDescription = "Fastmail vs Proton Mail: end-to-end encryption vs 60 GB storage, prices from $3.99 and $5 a month, custom domains and free plans compared.";

export const FASTMAIL_VS_PROTON_MAIL: EditorialComparison = BUILT;
