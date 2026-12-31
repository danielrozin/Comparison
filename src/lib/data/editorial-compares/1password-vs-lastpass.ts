import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * 1Password vs LastPass, opened 9 December 2026.
 * Facts reuse src/lib/data/best-password-managers-blog.ts (verified the same day) and were
 * re-read on 9 December 2026:
 * - 1password.com/pricing/password-manager: Individual $3.99/mo and Families $5.99/mo billed
 *   yearly; $4.99 and $7.99 billed monthly (priceMonthly in the page data); 1 and 5 users;
 *   14-day trial, no credit card; 1 GB per user; apps list; Travel mode; Secret Key; Watchtower.
 * - lastpass.com/pricing + lastpass.com/lpapi/purchase/productcatalog (USD UpfrontAnnual):
 *   Premium 36, Families 48, Plus 84, Teams 51, Business 84, Business Max 132. Free plan limited
 *   to 1 device type. 30-day Premium/Families trial. Teams up to 50 users. "Monthly price is
 *   billed annually." Plus VPN is Windows only. 1 GB file storage.
 * - LastPass incident notice (via WebFetch; curl got 403) for the 2022 breach facts.
 * - The Record (11 Dec 2025) for the UK ICO fine; ico.org.uk returned 403 in earlier research.
 * - 31 December 2026: 1Password's and LastPass's own posts on their 2026 incidents added. 1Password's yearly
 *   prices re-read; LastPass's pricing page gave no figures that day, so its prices rest on 9 December.
 * Time-limited promotional prices on both vendors are deliberately left out.
 * winnerName null; every row is a tie. dataPointCount 0. No shop link on the entities.
 */

const PUBLISHED = "2026-12-09T00:00:00Z";
const UPDATED = "2026-12-31T00:00:00Z";
const SOURCE_DATE = "2026-12-31";

const ONEPASSWORD = "1password";
const LASTPASS = "lastpass";

const OP_PRICING = "https://1password.com/pricing/password-manager";
const OP_SECRET_KEY = "https://support.1password.com/secret-key/";
const LP_PRICING = "https://www.lastpass.com/pricing";
const LP_INCIDENT = "https://blog.lastpass.com/posts/notice-of-recent-security-incident";
const RECORD_ICO = "https://therecord.media/uk-fines-lastpass-over-1-million-data-breach";
const OP_INCIDENT = "https://1password.com/blog/update-on-nov-2026-security-incident";
const LP_KLUE = "https://blog.lastpass.com/posts/klue-supply-chain-incident-and-lastpass-response";

const SHORT_ANSWER = `Choose LastPass if you want a free plan or the lower list price: Premium is $36 a year against $47.88 a year for 1Password Individual, but the free plan works on only one device type, computer or mobile. Choose 1Password if you will pay for a Secret Key that works alongside your account password, Travel mode, and monthly billing, or if LastPass's 2022 breach, in which an attacker copied encrypted vault backups, rules it out for you.`;

const PRICE_TABLE = [
  "Regular US list prices as of December 2026, before tax.",
  "| Plan | 1Password | LastPass |",
  "| --- | --- | --- |",
  "| Free plan | None. 14-day trial, no credit card | Yes, limited to 1 device type |",
  "| One person, billed yearly | Individual: $3.99 a month ($47.88 a year) | Premium: $3 a month ($36 a year) |",
  "| One person, billed monthly | Individual: $4.99 a month | Not offered. LastPass bills its monthly price annually |",
  "| Family, billed yearly | Families: $5.99 a month, 5 users | Families: $4 a month ($48 a year), 6 Premium accounts |",
  "| Family, billed monthly | Families: $7.99 a month | Not offered |",
  "| Trial of a paid plan | 14 days, Individual or Families | 30 days, Premium or Families |",
  "| File storage | 1 GB per user | 1 GB on Premium, Families and Plus |",
  "| Extra plan | None listed for individuals | Plus: $7 a month ($84 a year), adds LastPass VPN on Windows only |",
].join("\n");

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways.

- LastPass Premium lists at $36 a year and 1Password Individual at $3.99 a month billed yearly, or $47.88 a year.
- LastPass has a free plan, limited to one device type. 1Password has no free plan, only a 14-day trial.
- 1Password also sells month-to-month: $4.99 for Individual and $7.99 for Families. LastPass bills its plans annually.
- LastPass Families covers 6 Premium accounts for $48 a year. 1Password Families covers 5 users for $5.99 a month billed yearly.
- In 2022 an attacker copied LastPass vault backups. Passwords in those vaults were encrypted with 256-bit AES, and LastPass says it never stores master passwords.
- Both had a security incident in 2026 in which customer contact details were taken. Both say vaults were not affected.
- Prices are regular US list prices as of December 2026; check both pricing pages before you buy.

## Which one to choose

Choose LastPass to pay less or to start free. Choose 1Password if you want to pay monthly, want its Secret Key and Travel mode, or do not want a vendor with LastPass's 2022 breach history.

${PRICE_TABLE}

## Price, billing and trials

As of December 2026, 1Password Individual is $3.99 a month and Families is $5.99 a month, both billed yearly. Billed monthly, they are $4.99 and $7.99. Individual includes 1 user and Families includes 5. Both come with a 14-day free trial and no credit card is required. There is no free 1Password plan.

LastPass lists Premium at $36 a year ($3 a month), Families at $48 a year ($4 a month for 6 Premium accounts) and Plus at $84 a year ($7 a month). LastPass says its monthly price is billed annually. Premium and Families come with a 30-day free trial, no credit card required. Plus adds LastPass VPN, which LastPass says runs on Windows only for now.

Over a year for one person, the list prices come to $36 for LastPass Premium and $47.88 for 1Password Individual on yearly billing, an $11.88 difference. On monthly billing, 1Password Individual is $4.99 a month, which is $59.88 over twelve months.

## The free plan

LastPass Free includes unlimited password storage, autofill, dark web monitoring and basic password sharing. It is limited to one device type. LastPass defines the two device types as computer (all browsers running on desktops and laptops) or mobile (phones, smart watches and tablets). If you want the same vault on a laptop and a phone, you need Premium or Families.

1Password does not have a free tier. The 14-day trial of Individual or Families is the only way to use it without paying.

## Security model and the LastPass breach

1Password protects vault data with your account password plus a Secret Key. 1Password Support says you use the Secret Key to sign in on a new device or web browser, and that it is not a backup code: it does not let you sign in if you forget your account password. The pricing lists end-to-end encryption of all vault information, including URLs and item titles, and Watchtower alerts for weak or reused passwords.

LastPass disclosed two linked incidents in 2022. On August 25 it said an attacker had reached portions of its development environment through a single compromised developer account. On November 30 it reported unusual activity in a third-party cloud storage service. On December 22 it said the attacker had copied a backup of customer vault data and basic account information. Website URLs in those vaults were unencrypted. Website usernames and passwords, secure notes and form-filled data were encrypted with 256-bit AES.

LastPass says the master password is never known to LastPass and is not stored by LastPass. It advised customers whose master password did not meet its default settings to consider changing the passwords of websites stored in their vault.

In December 2025 the UK Information Commissioner's Office fined LastPass's UK subsidiary GBP 1.2 million over the 2022 breach, which affected up to 1.6 million UK users, as reported by The Record. The office said it had no evidence that the hackers decrypted customer passwords.

## Security incidents in 2026

Both companies had one. In June 2026, LastPass said an attacker who had broken into its supplier Klue took customers' contact details and support case data from its customer system. It says vaults were not affected.

In November 2026, 1Password said an attacker who got into an employee's GitHub account ran code on its live service, and copied source code and account records of some customers, such as names and email addresses. It says vault contents were not accessed.

## Families and sharing

LastPass Families gives 6 Premium accounts for $48 a year. 1Password Families gives 5 users for $5.99 a month billed yearly, and its pricing says you can share unlimited vaults and share items with people who do not use 1Password. Travel mode hides selected vaults when you cross a border.

## Apps and devices

1Password lists apps for macOS, iOS, watchOS, Windows, Android and Linux, plus browser extensions. Paid LastPass plans sync across browsers, desktop computers, phones and tablets; the free plan stays on one device type.

## Business plans

LastPass lists Teams at $4.25, Business at $7 and Business Max at $11 per user per month, billed annually, each with a 14-day trial. Teams is capped at 50 users. 1Password sells business plans separately from its Individual and Families plans.

## More on password managers

Our guide to 1Password vs Bitwarden vs LastPass covers Bitwarden's free plan and prices next to these two. See also 1Password vs Bitwarden and Dashlane vs LastPass.`;

const FAQS = [
  {
    question: "Is 1Password better than LastPass?",
    answer:
      "It depends on what you pay for. LastPass costs less, $36 a year for Premium against $47.88 a year for 1Password Individual on yearly billing, and it has a free plan limited to one device type. 1Password has no free plan but offers monthly billing, a Secret Key alongside your account password, and Travel mode. LastPass's 2022 breach, in which an attacker copied encrypted vault backups, is a deciding factor for some buyers.",
  },
  {
    question: "Is LastPass safe to use after the 2022 breach?",
    answer:
      "LastPass says the attacker copied a backup of customer vault data in which website URLs were unencrypted and usernames, passwords, secure notes and form-filled data were encrypted with 256-bit AES. It says it never stores master passwords. It advised customers whose master password did not meet its defaults to consider changing stored website passwords. In December 2025 the UK ICO fined LastPass's UK subsidiary GBP 1.2 million over the breach. Whether that history is acceptable is your decision.",
  },
  {
    question: "Did 1Password or LastPass have a security incident in 2026?",
    answer:
      "Both did. In June 2026, LastPass said an attacker who had broken into its supplier Klue took customers' contact details and support case data from its customer system. It says vaults were not affected. In November 2026, 1Password said an attacker who got into an employee's GitHub account ran code on its live service, and copied source code and account records of some customers, such as names and email addresses. It says vault contents were not accessed.",
  },
  {
    question: "Does 1Password have a free plan?",
    answer:
      "No. 1Password offers a 14-day free trial of Individual or Families with no credit card required. After that, Individual is $3.99 a month and Families is $5.99 a month billed yearly, or $4.99 and $7.99 billed monthly, as of December 2026.",
  },
  {
    question: "Can I use free LastPass on my phone and my computer?",
    answer:
      "Not both. LastPass says its free plan is limited to one device type: computer, meaning all browsers on desktops and laptops, or mobile, meaning phones, smart watches and tablets. Premium, at $36 a year, removes that limit.",
  },
  {
    question: "Can I pay monthly for 1Password or LastPass?",
    answer:
      "1Password, yes: Individual is $4.99 a month and Families $7.99 a month on monthly billing, against $3.99 and $5.99 a month billed yearly. LastPass shows monthly prices but says they are billed annually, so Premium is charged as $36 a year.",
  },
  {
    question: "Which family plan covers more people?",
    answer:
      "LastPass Families covers 6 Premium accounts for $48 a year. 1Password Families covers 5 users for $5.99 a month billed yearly, which is $71.88 a year. 1Password Families lets you share unlimited vaults and share items with people who do not use 1Password.",
  },
];

const VERDICT = `Choose LastPass if price or a free tier matters most: Premium is $36 a year and the free plan works on one device type. Choose 1Password if you want monthly billing, a Secret Key alongside your account password, and Travel mode, or if LastPass's 2022 breach rules it out for you.

Prices are regular US list prices as of December 2026; check both pricing pages before you buy.`;

const BUILT = buildEditorialComparison({
  slug: "1password-vs-lastpass",
  title: "1Password vs LastPass",
  shortAnswer: SHORT_ANSWER,
  verdict: VERDICT,
  category: "software",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {
      id: ONEPASSWORD,
      slug: ONEPASSWORD,
      name: "1Password",
      shortDesc:
        "Paid-only password manager. Individual $3.99 a month and Families $5.99 a month for 5 users, billed yearly. 14-day trial.",
      imageUrl: null,
      entityType: "software",
      position: 0,
      pros: [
        "Monthly billing available: $4.99 Individual, $7.99 Families",
        "Secret Key works alongside your account password",
        "Travel mode hides selected vaults when you cross a border",
        "Apps for macOS, iOS, watchOS, Windows, Android and Linux",
      ],
      cons: [
        "No free plan, only a 14-day trial",
        "Individual costs $47.88 a year on yearly billing, against $36 for LastPass Premium",
        "Families covers 5 users, against 6 on LastPass Families",
        "November 2026 incident: names, email addresses and other account records of some customers copied",
      ],
      bestFor: null,
    },
    {
      id: LASTPASS,
      slug: LASTPASS,
      name: "LastPass",
      shortDesc:
        "Password manager with a free plan limited to one device type. Premium $36 a year, Families $48 a year for 6 accounts. 30-day trial.",
      imageUrl: null,
      entityType: "software",
      position: 1,
      pros: [
        "Free plan with unlimited password storage on one device type",
        "Premium lists at $36 a year",
        "Families covers 6 Premium accounts for $48 a year",
        "30-day trial of Premium or Families",
      ],
      cons: [
        "2022 breach: an attacker copied vault backups. Passwords in them were encrypted, website addresses were not",
        "June 2026 incident at a supplier: customer contact details and support case data taken",
        "Free plan works on computer or mobile, not both",
        "Plans are billed annually, with no month-to-month option",
      ],
      bestFor: null,
    },
  ],
  keyDifferences: [
    {
      label: "Free plan",
      entityAValue: "None. 14-day trial",
      entityBValue: "Yes, limited to 1 device type",
      winner: "tie",
    },
    {
      label: "One person",
      entityAValue: "$3.99 a month billed yearly ($47.88), or $4.99 billed monthly",
      entityBValue: "Premium $36 a year ($3 a month), billed annually",
      winner: "tie",
    },
    {
      label: "Family plan",
      entityAValue: "$5.99 a month billed yearly, 5 users",
      entityBValue: "$48 a year, 6 Premium accounts",
      winner: "tie",
    },
    {
      label: "Security history",
      entityAValue: "November 2026: account records of some customers copied. No vault contents, it says",
      entityBValue: "2022: encrypted vault backups copied. June 2026: contact details and support case data taken through a supplier",
      winner: "tie",
    },
  ],
  attributes: [
    textAttr(
      "free-plan",
      "Free plan",
      "Pricing",
      ONEPASSWORD,
      LASTPASS,
      "No free plan. 14-day trial of Individual or Families, no credit card",
      "Free plan limited to 1 device type. 30-day trial of Premium or Families",
    ),
    textAttr(
      "individual-price",
      "One-person plan",
      "Pricing",
      ONEPASSWORD,
      LASTPASS,
      "Individual: $3.99 a month billed yearly, $4.99 billed monthly",
      "Premium: $36 a year ($3 a month), billed annually",
    ),
    textAttr(
      "family-price",
      "Family plan",
      "Pricing",
      ONEPASSWORD,
      LASTPASS,
      "Families: $5.99 a month billed yearly, $7.99 billed monthly, 5 users",
      "Families: $48 a year ($4 a month), 6 Premium accounts",
    ),
    textAttr(
      "storage",
      "File storage",
      "Features",
      ONEPASSWORD,
      LASTPASS,
      "1 GB per user",
      "1 GB on Premium, Families and Plus",
    ),
    textAttr(
      "security",
      "Sign-in protection",
      "Security",
      ONEPASSWORD,
      LASTPASS,
      "Account password plus a Secret Key needed on a new device",
      "Master password, which LastPass says it never stores",
    ),
    textAttr(
      "business",
      "Business plans",
      "Business",
      ONEPASSWORD,
      LASTPASS,
      "Sold separately from Individual and Families",
      "Teams $4.25, Business $7, Business Max $11 per user per month, billed annually. Teams up to 50 users",
    ),
  ],
  faqs: FAQS,
  relatedComparisons: [
    {
      slug: "1password-vs-bitwarden",
      title: "1Password vs Bitwarden",
      category: "software",
    },
    {
      slug: "dashlane-vs-lastpass",
      title: "Dashlane vs LastPass",
      category: "software",
    },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: null,
    keyFact:
      "As of December 2026, LastPass Premium lists at $36 a year and 1Password Individual at $3.99 a month billed yearly ($47.88 a year). LastPass has a free plan limited to one device type; 1Password has a 14-day trial.",
  },
  citationStats: {
    sourceCount: 7,
    dataPointCount: 0,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: SOURCE_DATE,
    sources: [
      { name: "1Password: Pricing for individuals and families", url: OP_PRICING },
      { name: "1Password Support: Secret Key", url: OP_SECRET_KEY },
      { name: "LastPass: Pricing", url: LP_PRICING },
      { name: "LastPass: Notice of recent security incident (updated December 22, 2022)", url: LP_INCIDENT },
      { name: "The Record: UK fines LastPass over 2022 data breach (December 11, 2025)", url: RECORD_ICO },
      { name: "1Password: Update on the November 2026 security incident", url: OP_INCIDENT },
      { name: "LastPass: Klue supply chain incident (June 22, 2026)", url: LP_KLUE },
    ],
  },
  resources: [
    {
      type: "external",
      label: "1Password pricing",
      url: OP_PRICING,
      description:
        "Individual $3.99 and Families $5.99 a month billed yearly, $4.99 and $7.99 billed monthly. 14-day trial. 1 GB per user. Travel mode and Secret Key.",
    },
    {
      type: "external",
      label: "1Password Support: Secret Key",
      url: OP_SECRET_KEY,
      description:
        "Used to sign in on a new device or browser. Not a backup code for a forgotten account password.",
    },
    {
      type: "external",
      label: "LastPass pricing",
      url: LP_PRICING,
      description:
        "Premium $36, Families $48 and Plus $84 a year. Free plan limited to 1 device type. 30-day trial. Teams up to 50 users.",
    },
    {
      type: "external",
      label: "LastPass security incident notice",
      url: LP_INCIDENT,
      description:
        "August, November 30 and December 22, 2022 updates. Vault backups copied; passwords encrypted with 256-bit AES; master passwords not stored.",
    },
    {
      type: "external",
      label: "The Record: UK ICO fine",
      url: RECORD_ICO,
      description:
        "December 11, 2025. GBP 1.2 million fine on LastPass's UK subsidiary over the 2022 breach, affecting up to 1.6 million UK users.",
    },
    {
      type: "external",
      label: "1Password: November 2026 incident",
      url: OP_INCIDENT,
      description:
        "Source code and account records of some customers copied. 1Password says vault contents were not accessed.",
    },
    {
      type: "external",
      label: "LastPass: Klue incident, June 2026",
      url: LP_KLUE,
      description:
        "Customer contact details and support case data taken through a supplier. LastPass says vaults were not affected.",
    },
  ],
  metaTitle: "1Password vs LastPass",
});

BUILT.metadata.metaDescription =
  "1Password vs LastPass in December 2026: prices, free plan limits, family plans and the 2022 LastPass breach. See which password manager fits you.";

BUILT.relatedBlogPosts = [
  {
    slug: "best-password-managers-2026-1password-vs-bitwarden-vs-lastpass",
    title: "1Password vs Bitwarden vs LastPass: 2026 Prices, Plans and Security",
    excerpt:
      "Bitwarden's free plan and prices next to 1Password and LastPass, with the 2022 LastPass breach facts.",
    category: "technology",
  },
];

export const ONEPASSWORD_VS_LASTPASS: EditorialComparison = BUILT;
