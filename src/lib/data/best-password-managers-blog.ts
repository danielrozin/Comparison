/**
 * Repo override for /blog/best-password-managers-2026-1password-vs-bitwarden-vs-lastpass.
 * The URL stays; this copy replaces the DB row.
 *
 * Checked on 9 December 2026 against:
 * - 1password.com/pricing/password-manager (Individual and Families prices, promo terms,
 *   14-day trial, 5 seats on Families, 1 GB storage per user, supported apps, Travel mode)
 * - support.1password.com/secret-key (Secret Key works with the account password)
 * - bitwarden.com/pricing (Free "always free", Premium $19.80/yr, Families $47.88/yr for 6,
 *   Teams $4 and Enterprise $6 per user per month, core features in every account)
 * - bitwarden.com/help/self-host-an-organization (self-hosting rules)
 * - lastpass.com/pricing (plan names, free plan limited to 1 device type, 30-day trials,
 *   50% promo ending 14 Dec 2026, Teams up to 50 users). The page renders prices from
 *   lastpass.com/lpapi/purchase/productcatalog, which returned USD UpfrontAnnual prices:
 *   Premium 36, Families 48, Plus 84, Teams 51, Business 84, Business Max 132.
 * - LastPass incident notice (blog.lastpass.com) for the 2022 breach facts, and The Record
 *   (11 Dec 2025) for the UK ICO GBP 1.2 million fine (ico.org.uk returned 403 to our fetch).
 *
 * Corrected vs the old post: 1Password Individual is $3.99/mo (was $4.99) and Families
 * $5.99/mo for 5 people (was $7.99); Bitwarden Premium is $19.80/yr (was $10/yr), Families
 * $47.88/yr (was $40), Teams $4/user/mo (was $33/user/yr); LastPass Families is $4/mo for the
 * whole 6-account plan (was "$4/month per person"), Teams $4.25/user/mo (was $3.99); LastPass
 * free plan is limited to one device type (old post implied full free use).
 * Removed as unsupported: "G2's top-ranked password manager" claim for LastPass, support and
 * UI quality ratings, "best free password manager", "no feature limitations in free tier",
 * "automatic password changes", RoboForm/Keeper/NordPass/Dashlane one-liners, the 1Password
 * Teams $19.95 price, and every "best overall" ranking.
 */

import type { BlogArticle } from "@/lib/services/blog-generator";

export const BEST_PASSWORD_MANAGERS_BLOG_SLUG = "best-password-managers-2026-1password-vs-bitwarden-vs-lastpass";

/** Original DB publish date is preserved; only updatedAt moves. */
const PUBLISHED_AT = "2026-03-29T14:11:16.422Z";
const UPDATED_AT = "2026-12-31T00:00:00Z";

const OP_PRICING = "https://1password.com/pricing/password-manager";
const OP_SECRET_KEY = "https://support.1password.com/secret-key/";
const BW_PRICING = "https://bitwarden.com/pricing/";
const BW_SELF_HOST = "https://bitwarden.com/help/self-host-an-organization/";
const LP_PRICING = "https://www.lastpass.com/pricing";
const LP_INCIDENT = "https://blog.lastpass.com/posts/notice-of-recent-security-incident";
const RECORD_ICO = "https://therecord.media/uk-fines-lastpass-over-1-million-data-breach";

export const BEST_PASSWORD_MANAGERS_FAQS = [
  {
    question: "Is 1Password or Bitwarden better?",
    answer:
      "Bitwarden is the better pick if you want a free plan or the lowest price: its free plan covers unlimited passwords on unlimited devices, and Premium is $19.80 a year. 1Password is the better pick if you are happy to pay $3.99 a month for features such as Travel mode and a Secret Key that works alongside your account password. 1Password has no free plan, only a 14-day trial.",
  },
  {
    question: "Is Bitwarden really free?",
    answer:
      "Yes. Bitwarden says its free plan is always free and includes unlimited passwords, unlimited devices, passkey management and zero-knowledge encryption. Premium ($19.80 a year) adds an integrated authenticator, file attachments, emergency access and security reports.",
  },
  {
    question: "Did 1Password, Bitwarden or LastPass have a security incident in 2026?",
    answer:
      "All three did. In April 2026, a harmful copy of Bitwarden's command-line tool, version 2026.4.0, was handed out through npm for about an hour and a half. Bitwarden says it found no evidence that vault data was accessed. In June 2026, LastPass said an attacker who had broken into its supplier Klue took customers' contact details and support case data from its customer system. It says vaults were not affected. In November 2026, 1Password said an attacker who got into an employee's GitHub account ran code on its live service, and copied source code and account records of some customers, such as names and email addresses. It says vault contents were not accessed.",
  },
  {
    question: "Does 1Password have a free plan?",
    answer:
      "No. 1Password offers a 14-day free trial of Individual or Families. After that, Individual is $3.99 a month and Families is $5.99 a month for up to 5 people, both billed yearly, as of December 2026.",
  },
  {
    question: "Is LastPass safe to use after the 2022 breach?",
    answer:
      "LastPass says an attacker copied encrypted vault backups plus unencrypted account data such as names, email addresses and website URLs, but never had master passwords, which LastPass does not store. The UK ICO fined LastPass UK GBP 1.2 million in December 2025 and said there was no evidence the hackers decrypted customer passwords. Whether that history is acceptable is your call; if you used LastPass before 2023, LastPass advised changing stored passwords where your master password was weaker than its defaults.",
  },
  {
    question: "Can I use the free LastPass plan on my phone and laptop?",
    answer:
      "Not both. LastPass says its free plan is limited to one device type: either computers (all browsers on desktops and laptops) or mobile (phones, tablets and watches). Premium removes that limit.",
  },
  {
    question: "Which password manager can I self-host?",
    answer:
      "Bitwarden. Its pricing page lists self-hosting with the Enterprise plan, and its help center says Families and Enterprise organizations can be moved to a self-hosted server. 1Password and LastPass do not list a self-hosted option on their pricing pages.",
  },
];

const FAQ_SECTION = BEST_PASSWORD_MANAGERS_FAQS.map((f) => `### ${f.question}\n\n${f.answer}`).join("\n\n");

const CONTENT = `**Updated Dec 2026.** 1Password vs Bitwarden comes down to what you want to pay for. Bitwarden has a free plan with unlimited passwords on unlimited devices and charges $19.80 a year for Premium; 1Password has no free plan and costs $3.99 a month ($47.88 a year) for one person, with extras like Travel mode and a Secret Key. LastPass sits in between on price ($36 a year for Premium) but its free plan works on only one device type, and its 2022 breach is still a factor for many buyers.

| | 1Password | Bitwarden | LastPass |
| --- | --- | --- | --- |
| Free plan | No (14-day trial) | Yes, unlimited devices | Yes, 1 device type only |
| One person | $3.99/mo, billed yearly | $19.80/yr ($1.65/mo) | $36/yr ($3/mo) |
| Family plan | $5.99/mo, 5 people | $47.88/yr ($3.99/mo), 6 people | $48/yr ($4/mo), 6 people |
| Business (per user/mo) | Quote / separate business pricing | Teams $4, Enterprise $6 | Teams $4.25, Business $7, Business Max $11 |
| Free trial of paid plan | 14 days | Families trial | 30 days |
| Open source | No | Yes | No |
| Self-hosting | Not listed | Yes (organizations) | Not listed |
| Passkeys | Yes | Yes, in every account | Yes |

*Table: regular US prices billed annually, as listed on each company's pricing page. 1Password was read on December 30, 2026, Bitwarden on December 31 and LastPass on December 9. Taxes not included; promotions below.*

For a full spec-by-spec view, see our [1Password vs Bitwarden comparison](/compare/1password-vs-bitwarden).

## 1Password vs Bitwarden: which should you choose?

Pick **Bitwarden** if cost matters most or you want to try a password manager without paying. Its free plan includes unlimited passwords and devices, passkey management, a username and password generator, encrypted export and zero-knowledge encryption, according to Bitwarden's pricing page. Bitwarden's code is open source.

Pick **1Password** if you will pay for a paid-only product with family sharing built in. 1Password's plans include apps for macOS, iOS, watchOS, Windows, Android and Linux, alerts for weak or compromised credentials, sharing with people who do not use 1Password, and Travel mode, which hides selected vaults when you cross a border. Your data is protected by your account password plus a Secret Key that you need to sign in on a new device.

Both store passkeys and both offer family plans. Bitwarden's family plan covers six people; 1Password's covers five.

## How much does 1Password cost?

As of December 2026, 1Password Individual is $3.99 a month and Families is $5.99 a month for up to 5 people, both billed yearly. Each user gets 1 GB of storage. New customers who pay yearly on 1Password's website pay $2.99 (Individual) or $4.49 (Families) a month for the first 12 months. The offer doesn't apply in app stores. There is no free plan, but both plans have a 14-day trial with no credit card required. Official site: [1Password pricing](${OP_PRICING}).

## How much does Bitwarden cost?

Bitwarden Free costs nothing. Premium is $1.65 a month, billed at $19.80 a year, and adds an integrated authenticator, 5 GB of file attachments, emergency access and security reports. Families is $3.99 a month, billed at $47.88 a year, for six premium accounts with unlimited sharing. For businesses, Teams is $4 and Enterprise $6 per user per month, billed annually. Official site: [Bitwarden pricing](${BW_PRICING}).

## How much does LastPass cost?

LastPass's regular annual prices are $36 for Premium ($3 a month), $48 for Families ($4 a month for six Premium accounts) and $84 for Plus ($7 a month). Business plans are $4.25 (Teams, up to 50 users), $7 (Business) and $11 (Business Max) per user per month, billed annually. Premium and Families come with a 30-day trial. Official site: [LastPass pricing](${LP_PRICING}).

The free LastPass plan includes unlimited password storage, autofill, dark web monitoring and basic sharing, but it is limited to one device type: computers or mobile, not both.

## What happened in the LastPass breach?

LastPass disclosed two linked incidents in 2022. In August, an attacker used a compromised developer account to take source code and technical information from its development environment. On November 30, LastPass reported unusual activity in a third-party cloud storage service, and on December 22 it said the attacker had copied a backup containing:

- unencrypted account data: names, billing addresses, email addresses, phone numbers and IP addresses
- customer vault data, with some fields unencrypted (such as website URLs) and others, including passwords, encrypted with 256-bit AES

LastPass says it never stores master passwords, so the attacker would have to guess them to decrypt a vault. It advised customers whose master passwords did not meet its defaults to change the passwords stored in their vault.

In December 2025 the UK Information Commissioner's Office fined LastPass UK GBP 1.2 million over the breach, which affected up to 1.6 million UK users. The ICO said there was no evidence the hackers decrypted customer passwords.

## Security incidents in 2026

All three companies had one this year.

- In April 2026, a harmful copy of Bitwarden's command-line tool, version 2026.4.0, was handed out through npm for about an hour and a half. Bitwarden says it found no evidence that vault data was accessed.
- In June 2026, LastPass said an attacker who had broken into its supplier Klue took customers' contact details and support case data from its customer system. It says vaults were not affected.
- In November 2026, 1Password said an attacker who got into an employee's GitHub account ran code on its live service, and copied source code and account records of some customers, such as names and email addresses. It says vault contents were not accessed.

## Which one is best for a business?

All three sell business plans with admin controls. Bitwarden is the only one of the three that lets organizations self-host: its Enterprise plan lists self-hosting, and its help center says Families and Enterprise organizations can be imported to a self-hosted server. LastPass Teams is capped at 50 users. 1Password sells business plans separately from its personal plans. Compare LastPass with another option in [Dashlane vs LastPass](/compare/dashlane-vs-lastpass).

## What about other password managers?

If none of these three fits, compare [1Password vs Keeper](/compare/1password-vs-keeper), [Bitwarden vs Dashlane](/compare/bitwarden-vs-dashlane), or [Bitwarden vs KeePass](/compare/bitwarden-vs-keepass) if you want an offline, file-based vault. A password manager protects logins; for network privacy, see our [VPN services guide](/blog/best-vpn-services-2026-complete-comparison-guide).

## Frequently asked questions

${FAQ_SECTION}

## Sources

- [1Password: Password manager pricing for individuals and families](${OP_PRICING})
- [1Password Support: About your Secret Key](${OP_SECRET_KEY})
- [Bitwarden: Pricing](${BW_PRICING})
- [Bitwarden Help: Self-host an organization](${BW_SELF_HOST})
- [LastPass: Pricing](${LP_PRICING})
- [LastPass: Notice of recent security incident (2022, updated December 22, 2022)](${LP_INCIDENT})
- [The Record: UK fines LastPass over 2022 data breach (December 11, 2025)](${RECORD_ICO})
- [1Password: Update on the November 2026 security incident](https://1password.com/blog/update-on-nov-2026-security-incident)
- [Bitwarden: Statement on the April 2026 npm incident](https://community.bitwarden.com/t/bitwarden-statement-on-checkmarx-supply-chain-incident/96127)
- [LastPass: Klue incident (June 22, 2026)](https://blog.lastpass.com/posts/klue-supply-chain-incident-and-lastpass-response)
`;

export const BEST_PASSWORD_MANAGERS_ARTICLE: BlogArticle = {
  id: "blog-best-password-managers",
  slug: BEST_PASSWORD_MANAGERS_BLOG_SLUG,
  title: "1Password vs Bitwarden vs LastPass: 2026 Prices, Plans and Security",
  excerpt:
    "Bitwarden is free or $19.80 a year; 1Password has no free plan and costs $3.99 a month; LastPass Premium is $36 a year. Plans, prices and the 2022 breach.",
  content: CONTENT,
  category: "technology",
  tags: [
    "password managers",
    "1Password vs Bitwarden",
    "1Password",
    "Bitwarden",
    "LastPass",
    "LastPass breach",
    "password manager pricing",
  ],
  metaTitle: "1Password vs Bitwarden vs LastPass (2026)",
  metaDescription:
    "1Password vs Bitwarden vs LastPass: free plans, Dec 2026 prices, family and business plans, and the LastPass breach facts. See which fits you.",
  relatedComparisonSlugs: [
    "1password-vs-bitwarden",
    "dashlane-vs-lastpass",
    "1password-vs-keeper",
    "bitwarden-vs-dashlane",
    "bitwarden-vs-keepass",
  ],
  status: "published",
  publishedAt: PUBLISHED_AT,
  createdAt: PUBLISHED_AT,
  updatedAt: UPDATED_AT,
  viewCount: 0,
};
