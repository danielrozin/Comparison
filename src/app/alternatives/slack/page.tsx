import type { Metadata } from "next";
import Link from "next/link";
import { CompareLink } from "@/components/comparison/CompareLink";
import { AlternativeCompareLink } from "@/components/comparison/AlternativeCompareLink";
import { compareLinksByProduct } from "@/lib/seo/compare-links";
import { SITE_URL, SITE_NAME } from "@/lib/utils/constants";
import { NewsletterSignup } from "@/components/engagement/NewsletterSignup";

const PAGE_URL = `${SITE_URL}/alternatives/slack`;
const PAGE_TITLE = "Best Slack Alternatives in 2026: 8 Team Chat Apps Compared";
const PAGE_DESCRIPTION =
  "Microsoft Teams, Google Chat, Discord, Mattermost, Rocket.Chat, Zoom, Element, and Zulip compared. Find the best Slack alternative for your Microsoft 365 or Google Workspace org, self-hosted compliance needs, or free team chat in 2026.";
const OG_IMAGE = `${SITE_URL}/api/og?title=${encodeURIComponent(
  "Best Slack Alternatives in 2026",
)}&a=${encodeURIComponent("Slack")}&b=${encodeURIComponent("Alternatives")}&type=comparison`;

export const revalidate = 3600;

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" as const , "max-video-preview": -1 },
  },
  alternates: {
    canonical: PAGE_URL,
    languages: { "en": PAGE_URL, "x-default": PAGE_URL },
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    type: "article",

    locale: "en_US",    siteName: SITE_NAME,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Best Slack Alternatives in 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [OG_IMAGE],
  },
  other: {
    "citation_title": PAGE_TITLE,
    "citation_author": SITE_NAME,
    "citation_journal_title": "A Versus B",
    "citation_language": "en",
    "citation_abstract": PAGE_DESCRIPTION,
      "citation_publication_date": "2024-01-01",
      "citation_online_date": "2024-01-01",
    "DC.title": PAGE_TITLE,
    "DC.creator": SITE_NAME,
    "DC.publisher": "A Versus B",
    "DC.language": "en",
    "DC.type": "Text",
    "DC.format": "text/html",
      "DC.date": "2024-01-01",
    "DC.identifier": PAGE_URL,
  },
};

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Best Slack Alternatives in 2026",
  itemListOrder: "https://schema.org/ItemListOrderAscending",
  numberOfItems: 8,
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      item: {
        "@type": "SoftwareApplication",
        name: "Microsoft Teams",
        applicationCategory: "Team Chat / Collaboration",
        operatingSystem: "Web, Windows, macOS, iOS, Android, Linux",
        offers: { "@type": "Offer", price: "6", priceCurrency: "USD" },
        url: "https://www.microsoft.com/microsoft-teams",
      },
    },
    {
      "@type": "ListItem",
      position: 2,
      item: {
        "@type": "SoftwareApplication",
        name: "Google Chat",
        applicationCategory: "Team Chat / Collaboration",
        operatingSystem: "Web, iOS, Android",
        offers: { "@type": "Offer", price: "7", priceCurrency: "USD" },
        url: "https://workspace.google.com/products/chat/",
      },
    },
    {
      "@type": "ListItem",
      position: 3,
      item: {
        "@type": "SoftwareApplication",
        name: "Discord",
        applicationCategory: "Community Chat / Voice",
        operatingSystem: "Web, Windows, macOS, iOS, Android, Linux",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        url: "https://discord.com",
      },
    },
    {
      "@type": "ListItem",
      position: 4,
      item: {
        "@type": "SoftwareApplication",
        name: "Mattermost",
        applicationCategory: "Team Chat / Self-hosted",
        operatingSystem: "Web, Windows, macOS, iOS, Android, Linux",
        offers: { "@type": "Offer", price: "10", priceCurrency: "USD" },
        url: "https://mattermost.com",
      },
    },
    {
      "@type": "ListItem",
      position: 5,
      item: {
        "@type": "SoftwareApplication",
        name: "Rocket.Chat",
        applicationCategory: "Team Chat / Omnichannel",
        operatingSystem: "Web, Windows, macOS, iOS, Android, Linux",
        offers: { "@type": "Offer", price: "4", priceCurrency: "USD" },
        url: "https://www.rocket.chat",
      },
    },
    {
      "@type": "ListItem",
      position: 6,
      item: {
        "@type": "SoftwareApplication",
        name: "Zoom Team Chat",
        applicationCategory: "Team Chat / Video-first",
        operatingSystem: "Web, Windows, macOS, iOS, Android, Linux",
        offers: { "@type": "Offer", price: "13.32", priceCurrency: "USD" },
        url: "https://www.zoom.com/en/products/team-chat/",
      },
    },
    {
      "@type": "ListItem",
      position: 7,
      item: {
        "@type": "SoftwareApplication",
        name: "Element",
        applicationCategory: "Team Chat / Federated (Matrix)",
        operatingSystem: "Web, Windows, macOS, iOS, Android, Linux",
        offers: { "@type": "Offer", price: "5", priceCurrency: "EUR" },
        url: "https://element.io",
      },
    },
    {
      "@type": "ListItem",
      position: 8,
      item: {
        "@type": "SoftwareApplication",
        name: "Zulip",
        applicationCategory: "Team Chat / Threaded",
        operatingSystem: "Web, Windows, macOS, iOS, Android, Linux",
        offers: { "@type": "Offer", price: "6.67", priceCurrency: "USD" },
        url: "https://zulip.com",
      },
    },
  ],
};

// FAQ copy is byte-identical to the FAQ section below — if you change one,
// you MUST change the other (DAN-872 acceptance).
// Dev caveat (DAN-608 / DAN-701 carryforward): FAQPage is emitted for
// semantic/AIO completeness only. Google's Aug 2023 change disqualifies
// non-gov/non-health domains from FAQ rich results; do not track FAQ
// rich-result impressions as a KPI on this page.
const faqPageSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the best free Slack alternative?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Discord is the best free Slack alternative for most teams — full features, unlimited message history, no seat cap. For engineering and async teams, Zulip Cloud Free offers a similar value with topic-based threading. For self-hosted free, Mattermost Team Edition and Element + Synapse both work.",
      },
    },
    {
      "@type": "Question",
      name: "Is Microsoft Teams a good replacement for Slack?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, especially if your organization already pays for Microsoft 365. Teams is bundled with M365 Business Basic ($6/user/mo) and above, so chat becomes 'free' relative to Slack's $7.25/user/mo Pro tier. Teams also includes built-in HD video meetings where Slack requires bolting on Huddles or Zoom/Meet.",
      },
    },
    {
      "@type": "Question",
      name: "Which Slack alternative can be self-hosted?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Mattermost, Rocket.Chat, Element (Matrix), and Zulip all offer self-hosted editions with open-source licenses. Mattermost is the most polished for enterprise/regulated on-prem deployments. Rocket.Chat is strongest for SMBs that want omnichannel customer messaging plus internal chat. Element + Synapse is the choice for E2E encryption and federation. Zulip is the choice for topic-based threading on-prem.",
      },
    },
    {
      "@type": "Question",
      name: "Is there a Slack alternative that's actually cheaper?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — Rocket.Chat Starter is $4/user/mo (vs Slack Pro $7.25). Zulip Standard is $6.67/user/mo. Element EMS is ~€5/user/mo. If you're on Microsoft 365 or Google Workspace, Teams and Google Chat are effectively $0 incremental. Self-hosted Mattermost, Rocket.Chat, Element, and Zulip are free at the community level.",
      },
    },
    {
      "@type": "Question",
      name: "Why are people leaving Slack in 2026?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Three big drivers: (1) Salesforce's 2024 price increases pushed Slack Pro to $7.25/user/mo; (2) the 90-day message-history cap on the free plan hits small teams hard; and (3) orgs already paying for Microsoft 365 or Google Workspace increasingly view a separate Slack bill as a cuttable budget line. For engineering teams specifically, Zulip's threading model has become a documented productivity win.",
      },
    },
  ],
};

const breadcrumbListSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": `${PAGE_URL}#breadcrumbs`,
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: { "@type": "WebPage", "@id": `${SITE_URL}/`, name: "Home", url: `${SITE_URL}/` } },
    {
      "@type": "ListItem",
      position: 2,
      name: "Alternatives",
      item: { "@type": "WebPage", "@id": `${SITE_URL}/alternatives/`, name: "Alternatives", url: `${SITE_URL}/alternatives/` },
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Slack Alternatives",
      item: { "@type": "WebPage", "@id": PAGE_URL, name: "Slack Alternatives", url: PAGE_URL },
    },
  ],
};

const collectionPageSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${PAGE_URL}#collectionpage`,
  name: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  url: PAGE_URL,
  genre: "Alternatives Guide",
  inLanguage: "en-US",
  interactivityType: "expositive",
  isAccessibleForFree: true,
  conditionsOfAccess: "Free",
  datePublished: "2026-05-01",
  dateModified: "2026-07-11",
  contentReferenceTime: "2026-07-11",
  thumbnailUrl: OG_IMAGE,
  image: { "@type": "ImageObject", "@id": `${PAGE_URL}#primaryImage`, url: OG_IMAGE, contentUrl: OG_IMAGE, width: 1200, height: 630, caption: "Best Slack Alternatives in 2026 — A Versus B" },
  license: "https://creativecommons.org/licenses/by/4.0/",
  usageInfo: `${SITE_URL}/terms`,
  copyrightNotice: `© ${new Date().getFullYear()} ${SITE_NAME}. Licensed under CC BY 4.0.`,
  copyrightHolder: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, url: SITE_URL },
  acquireLicensePage: `${SITE_URL}/terms`,
  audience: { "@type": "Audience", audienceType: "Technology professionals comparing team chat apps", geographicArea: { "@type": "AdministrativeArea", name: "Worldwide" } },
  accessMode: ["textual"],
  accessibilityFeature: ["tableOfContents", "readingOrder", "structuralNavigation", "alternativeText"],
  accessibilitySummary: "Structured comparison content with table of contents, heading navigation, alternative text for images, and logical reading order. All data tables include captions and row/column headers.",
  publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, url: SITE_URL },
  isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: SITE_NAME, url: SITE_URL },
      publishingPrinciples: `${SITE_URL}/how-we-write-verdicts`,
      ethicsPolicy: `${SITE_URL}/disclaimer`,
      correctionsPolicy: `${SITE_URL}/how-we-write-verdicts`,
  speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", ".alternatives-intro"] },
  potentialAction: { "@type": "ReadAction", target: PAGE_URL },
  timeRequired: "PT4M",
  wordCount: 800,
};
interface AlternativeRow {
  rank: number;
  name: string;
  bestFor: string;
  freeTier: string;
  paidEntry: string;
  advantage: string;
}

const TABLE_ROWS: AlternativeRow[] = [
  {
    rank: 1,
    name: "Microsoft Teams",
    bestFor: "Microsoft 365 orgs",
    freeTier: "Yes (with M365)",
    paidEntry: "Bundled in M365 Business Basic $6/u/mo",
    advantage: "Built-in video + M365 integration; often “free” if you already have M365",
  },
  {
    rank: 2,
    name: "Google Chat",
    bestFor: "Google Workspace orgs",
    freeTier: "Yes (with Workspace)",
    paidEntry: "Bundled in Workspace Starter $7/u/mo",
    advantage: "In-flow with Gmail/Docs/Meet; no extra SKU",
  },
  {
    rank: 3,
    name: "Discord",
    bestFor: "Communities, gaming, casual orgs",
    freeTier: "Yes (full features)",
    paidEntry: "Nitro $9.99/mo (cosmetic)",
    advantage: "Free with unlimited history; voice-first; huge community ecosystem",
  },
  {
    rank: 4,
    name: "Mattermost",
    bestFor: "Self-hosted, regulated industries",
    freeTier: "Yes (Team Edition, self-host)",
    paidEntry: "Professional $10/u/mo",
    advantage: "Open-source; self-host on your infra; ITAR/FedRAMP options",
  },
  {
    rank: 5,
    name: "Rocket.Chat",
    bestFor: "Customer-facing chat + self-host",
    freeTier: "Yes (community, self-host)",
    paidEntry: "Starter $4/u/mo",
    advantage: "Open-source; omnichannel (chat + Twitter + WhatsApp + email)",
  },
  {
    rank: 6,
    name: "Zoom Team Chat",
    bestFor: "Zoom-first orgs",
    freeTier: "Yes (with any Zoom plan)",
    paidEntry: "Bundled in Zoom Pro $13.32/u/mo",
    advantage: "Video-first; tightest meeting↔chat handoff",
  },
  {
    rank: 7,
    name: "Element (Matrix)",
    bestFor: "Privacy, federation, EU sovereignty",
    freeTier: "Yes (matrix.org / self-host)",
    paidEntry: "EMS €5/u/mo",
    advantage: "End-to-end encrypted by default; federated; no vendor lock-in",
  },
  {
    rank: 8,
    name: "Zulip",
    bestFor: "Engineering teams, async-heavy",
    freeTier: "Yes (Cloud Free, self-host)",
    paidEntry: "Standard $6.67/u/mo",
    advantage: "Topic-based threading; the only chat app devs prefer over Slack on async",
  },
];

export default async function SlackAlternativesPage() {
  const compareLinks = await compareLinksByProduct(
    { name: "Slack" },
    TABLE_ROWS.map((row) => row.name),
  );
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionPageSchema) }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Breadcrumbs */}
        <nav className="mb-6" aria-label="Breadcrumb">
          <ol className="flex items-center gap-1.5 text-sm text-text-secondary flex-wrap">
            <li>
              <Link href="/" className="hover:text-primary-600 transition-colors flex items-center gap-1">
                <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                <span className="sr-only sm:not-sr-only">Home</span>
              </Link>
            </li>
            <li aria-hidden="true">
              <svg className="w-3 h-3 text-border flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </li>
            <li>
              <Link href="/alternatives/slack" className="hover:text-primary-600 transition-colors">
                Alternatives
              </Link>
            </li>
            <li aria-hidden="true">
              <svg className="w-3 h-3 text-border flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </li>
            <li className="text-text font-medium" aria-current="page">Slack Alternatives</li>
          </ol>
        </nav>

        <header className="mb-8">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-text leading-tight">
            Best Slack Alternatives in 2026: 8 Team Chat Apps That Are Actually Good
          </h1>
          <p className="mt-3 text-sm text-text-secondary italic">
            Updated May 2026 · Pricing verified against provider pages.
          </p>
        </header>

        <section aria-labelledby="slack-why-look-for-a" className="prose-section">
          <h2 id="slack-why-look-for-a" className="text-2xl font-bold text-text mt-10 mb-4">
            Why look for a Slack alternative?
          </h2>
          <p className="text-text leading-relaxed mb-4">
            Slack is still the default team chat app for many teams, and for good reason —
            the search, integrations, and channel UX set the bar. But &ldquo;default&rdquo;
            doesn&rsquo;t mean &ldquo;best fit,&rdquo; and 2026 is the clearest year yet
            where credible alternatives have caught up or pulled ahead on the dimensions
            teams actually care about: price, ecosystem fit, video, self-hosting, and the
            90-day message retention cliff on Slack&rsquo;s free plan.
          </p>
          <p className="text-text leading-relaxed mb-4">
            If you&rsquo;ve hit Slack&rsquo;s free-tier history limit, your org is
            standardizing on Microsoft 365 or Google Workspace, you need self-hosted/EU
            data residency, or you&rsquo;re tired of paying $7.25 per seat per month for
            what is essentially a chat tool — there&rsquo;s now a better option for almost
            every team shape. This page is for buyers comparing Slack to its closest
            competitors, organized by use case so you can skip to your situation.
          </p>
        </section>

        {/* The comparison table — responsive: scrollable wrapper on small screens,
            and stacked card-style rows on the smallest viewports so the table never
            horizontal-scrolls the whole page (DAN-872 acceptance). */}
        <section aria-labelledby="slack-the-8-best-slack" className="mt-10">
          <h2 id="slack-the-8-best-slack" className="text-2xl font-bold text-text mb-4">
            The 8 best Slack alternatives at a glance
          </h2>

          {/* Desktop / tablet: real table inside an overflow wrapper */}
          <div className="hidden sm:block overflow-x-auto rounded-xl border border-border bg-white" tabIndex={0} role="region" aria-label="Scrollable table">
            <table className="min-w-full text-sm" aria-label="Best Slack alternatives at a glance">
              <thead className="bg-surface-alt text-text-secondary">
                <tr>
                  <th scope="col" className="text-left px-3 py-3 font-semibold">#</th>
                  <th scope="col" className="text-left px-3 py-3 font-semibold">Alternative</th>
                  <th scope="col" className="text-left px-3 py-3 font-semibold">Best for</th>
                  <th scope="col" className="text-left px-3 py-3 font-semibold">Free tier</th>
                  <th scope="col" className="text-left px-3 py-3 font-semibold">Paid (entry)</th>
                  <th scope="col" className="text-left px-3 py-3 font-semibold">
                    Key advantage over Slack
                  </th>
                </tr>
              </thead>
              <tbody>
                {TABLE_ROWS.map((row) => (
                  <tr key={row.rank} className="border-t border-border align-top">
                    <td className="px-3 py-3 font-semibold text-text">{row.rank}</td>
                    <td className="px-3 py-3 font-bold text-text">
                      {row.name}
                      <AlternativeCompareLink link={compareLinks[row.name]} />
                    </td>
                    <td className="px-3 py-3 text-text">{row.bestFor}</td>
                    <td className="px-3 py-3 text-text">{row.freeTier}</td>
                    <td className="px-3 py-3 text-text">{row.paidEntry}</td>
                    <td className="px-3 py-3 text-text">{row.advantage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile: stacked cards (no horizontal scroll of the viewport) */}
          <div className="sm:hidden flex flex-col gap-3">
            {TABLE_ROWS.map((row) => (
              <div
                key={row.rank}
                className="rounded-xl border border-border bg-white p-4"
              >
                <div className="flex items-baseline gap-2">
                  <span className="text-xs font-semibold text-text-secondary">
                    #{row.rank}
                  </span>
                  <h3 className="text-base font-bold text-text">{row.name}</h3>
                </div>
                <AlternativeCompareLink link={compareLinks[row.name]} size="card" />
                <dl className="mt-3 grid grid-cols-1 gap-2 text-sm">
                  <div>
                    <dt className="text-text-secondary text-xs uppercase tracking-wide">
                      Best for
                    </dt>
                    <dd className="text-text">{row.bestFor}</dd>
                  </div>
                  <div>
                    <dt className="text-text-secondary text-xs uppercase tracking-wide">
                      Free tier
                    </dt>
                    <dd className="text-text">{row.freeTier}</dd>
                  </div>
                  <div>
                    <dt className="text-text-secondary text-xs uppercase tracking-wide">
                      Paid (entry)
                    </dt>
                    <dd className="text-text">{row.paidEntry}</dd>
                  </div>
                  <div>
                    <dt className="text-text-secondary text-xs uppercase tracking-wide">
                      Key advantage over Slack
                    </dt>
                    <dd className="text-text">{row.advantage}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </section>

        {/* 1. Microsoft Teams */}
        <section aria-labelledby="slack-1-microsoft-teams-best" className="mt-12">
          <h2 id="slack-1-microsoft-teams-best" className="text-2xl font-bold text-text mb-3">
            1. Microsoft Teams — best alternative for Microsoft 365 orgs
          </h2>
          <p className="text-text leading-relaxed mb-4">
            <strong>Why it beats Slack:</strong> If your organization already pays for
            Microsoft 365 Business Basic ($6/user/mo) or above, Teams is included at zero
            incremental cost. That single fact moves Teams ahead of Slack for the majority
            of mid-market and enterprise buyers — you don&rsquo;t pay twice for chat.
            Beyond price, Teams bundles HD video meetings, screen sharing, and meeting
            recordings directly into the same client, where Slack requires Huddles +
            Zoom/Meet add-ons to match. Co-authoring lives natively inside
            Word/Excel/PowerPoint windows opened from a chat. For teams that live in
            Office, this in-flow integration is structurally tighter than anything
            Slack&rsquo;s app directory can stitch together.
          </p>
          <h3 className="font-semibold text-text mt-4 mb-2">
            When to choose Teams over Slack:
          </h3>
          <ul className="list-disc pl-6 text-text leading-relaxed space-y-1 mb-4">
            <li>Your org is on Microsoft 365 (Outlook, Word, Excel, SharePoint)</li>
            <li>You need built-in video conferencing without bolting on Zoom/Meet</li>
            <li>You want SSO, DLP, eDiscovery, and compliance in one bundled SKU</li>
            <li>Cost matters and you don&rsquo;t want a separate chat invoice</li>
          </ul>
          <h3 className="font-semibold text-text mt-4 mb-2">When to stick with Slack:</h3>
          <ul className="list-disc pl-6 text-text leading-relaxed space-y-1 mb-4">
            <li>Your tooling stack is Google Workspace, not Microsoft</li>
            <li>App ecosystem depth matters (Slack still leads on third-party integrations)</li>
            <li>You want a snappier, less &ldquo;enterprise heavy&rdquo; UI</li>
          </ul>
          <p className="text-text leading-relaxed mb-3">
            <strong>Pricing:</strong> Free (basic) · Bundled in M365 Business Basic $6/u/mo
            · M365 Business Standard $12.50/u/mo · Teams Essentials standalone $4/u/mo ·
            Enterprise E3/E5 tiers
          </p>
          <p className="text-text">
            Compare:{" "}
            <CompareLink
              href="/compare/slack-vs-microsoft-teams"
              className="text-primary-600 font-semibold hover:underline"
            >
              Slack vs Microsoft Teams
            </CompareLink>
          </p>
        </section>

        {/* 2. Google Chat */}
        <section aria-labelledby="slack-2-google-chat-best" className="mt-12">
          <h2 id="slack-2-google-chat-best" className="text-2xl font-bold text-text mb-3">
            2. Google Chat — best alternative for Google Workspace orgs
          </h2>
          <p className="text-text leading-relaxed mb-4">
            <strong>Why it beats Slack:</strong> Same logic as Teams, applied to the Google
            ecosystem. If you pay for Google Workspace, Chat is included — no separate Slack
            invoice required. The integration is the differentiator: a calendar event
            auto-creates a Space, a Doc paste auto-expands to inline preview, and Meet
            starts in one click from any thread. Spaces (Google&rsquo;s threaded channels)
            closed most of the historical UX gap with Slack in 2024–2025, and Gemini-in-Chat
            now summarizes long threads, drafts replies, and answers questions about thread
            history natively. For teams in Workspace, paying Slack on top is rarely
            defensible at renewal.
          </p>
          <h3 className="font-semibold text-text mt-4 mb-2">
            When to choose Google Chat over Slack:
          </h3>
          <ul className="list-disc pl-6 text-text leading-relaxed space-y-1 mb-4">
            <li>Your org is on Google Workspace (Gmail, Docs, Meet, Drive)</li>
            <li>You want Gemini-powered thread summaries and reply drafting included</li>
            <li>You&rsquo;re consolidating SaaS bills and chat is the easiest cut</li>
          </ul>
          <h3 className="font-semibold text-text mt-4 mb-2">When to stick with Slack:</h3>
          <ul className="list-disc pl-6 text-text leading-relaxed space-y-1 mb-4">
            <li>Your team prefers Slack&rsquo;s channel UX and search (still ahead of Chat)</li>
            <li>You need the deepest third-party app ecosystem</li>
            <li>You rely on Slack Workflow Builder automations</li>
          </ul>
          <p className="text-text leading-relaxed mb-3">
            <strong>Pricing:</strong> Free (with personal Gmail) · Bundled in Workspace
            Starter $7/u/mo · Standard $14/u/mo · Plus $22/u/mo · Enterprise custom
          </p>
          <p className="text-text">
            Compare:{" "}
            <CompareLink
              href="/compare/slack-vs-google-chat"
              className="text-primary-600 font-semibold hover:underline"
            >
              Slack vs Google Chat
            </CompareLink>
          </p>
        </section>

        {/* 3. Discord */}
        <section aria-labelledby="slack-3-discord-best-free" className="mt-12">
          <h2 id="slack-3-discord-best-free" className="text-2xl font-bold text-text mb-3">
            3. Discord — best free Slack alternative for communities and small teams
          </h2>
          <p className="text-text leading-relaxed mb-4">
            <strong>Why it beats Slack:</strong> Discord&rsquo;s free tier has no message
            history limit — the single biggest pain point of Slack&rsquo;s free plan, which
            caps history at 90 days. For communities, open-source projects, gaming guilds,
            study groups, creator audiences, and small startups that just need a working
            chat without a per-seat bill, Discord is structurally the better free option.
            Voice channels are best-in-class (always-on, drop-in/drop-out, low-latency), and
            screen sharing + Stage Channels (for talks/AMAs) outclass Slack Huddles. The
            trade-off is positioning: Discord is not built for B2B workflows — no SSO on
            free, fewer compliance certifications, and an app ecosystem skewed to
            community/gaming rather than business tooling.
          </p>
          <h3 className="font-semibold text-text mt-4 mb-2">
            When to choose Discord over Slack:
          </h3>
          <ul className="list-disc pl-6 text-text leading-relaxed space-y-1 mb-4">
            <li>You&rsquo;re running a community, open-source project, or creator audience</li>
            <li>You want a free chat with unlimited history and no seat cap</li>
            <li>Voice/audio rooms are central to how your team operates</li>
          </ul>
          <h3 className="font-semibold text-text mt-4 mb-2">When to stick with Slack:</h3>
          <ul className="list-disc pl-6 text-text leading-relaxed space-y-1 mb-4">
            <li>You need SSO, audit logs, DLP, or SOC 2 reports (Slack &gt; Discord here)</li>
            <li>Your workflows depend on business-tool integrations (Jira, Salesforce, etc.)</li>
            <li>You need formal IT/security buy-in</li>
          </ul>
          <p className="text-text leading-relaxed mb-3">
            <strong>Pricing:</strong> Free (unlimited history, no seat cap) · Nitro $9.99/mo
            (per-user, cosmetic upgrades) · Server Boosts optional
          </p>
          <p className="text-text">
            Compare:{" "}
            <CompareLink
              href="/compare/slack-vs-discord"
              className="text-primary-600 font-semibold hover:underline"
            >
              Slack vs Discord
            </CompareLink>
          </p>
        </section>

        {/* 4. Mattermost */}
        <section aria-labelledby="slack-4-mattermost-best-alternative" className="mt-12">
          <h2 id="slack-4-mattermost-best-alternative" className="text-2xl font-bold text-text mb-3">
            4. Mattermost — best alternative for self-hosted and regulated industries
          </h2>
          <p className="text-text leading-relaxed mb-4">
            <strong>Why it beats Slack:</strong> Mattermost is open-source and runs on your
            own infrastructure — on-prem, private cloud, or air-gapped. For defense,
            government, healthcare, finance, and any regulated industry where data residency,
            sovereignty, ITAR, FedRAMP, or DoD IL5 are hard requirements, Mattermost is one
            of the very few credible chat options. You own your data, your encryption keys,
            and your upgrade cadence. Slack offers Enterprise Grid + EKM but you&rsquo;re
            still SaaS-bound, and EKM is a $$$ Enterprise-tier add-on. Mattermost&rsquo;s UX
            is recognizably Slack-shaped (channels, threads, search) so onboarding is fast.
          </p>
          <h3 className="font-semibold text-text mt-4 mb-2">
            When to choose Mattermost over Slack:
          </h3>
          <ul className="list-disc pl-6 text-text leading-relaxed space-y-1 mb-4">
            <li>You need self-hosted or air-gapped chat for compliance reasons</li>
            <li>You&rsquo;re in defense, government, healthcare, finance, or critical infrastructure</li>
            <li>You want to own your data and avoid SaaS vendor lock-in</li>
            <li>ITAR / FedRAMP / DoD IL5 / IL6 are on your requirements list</li>
          </ul>
          <h3 className="font-semibold text-text mt-4 mb-2">When to stick with Slack:</h3>
          <ul className="list-disc pl-6 text-text leading-relaxed space-y-1 mb-4">
            <li>You don&rsquo;t have ops capacity to host and upgrade an on-prem app</li>
            <li>App ecosystem depth matters more than data sovereignty</li>
            <li>Your team is small enough that Slack&rsquo;s free/paid tiers cover you</li>
          </ul>
          <p className="text-text leading-relaxed mb-3">
            <strong>Pricing:</strong> Free (Team Edition, self-host) · Professional $10/u/mo
            · Enterprise custom (ITAR, FedRAMP, DoD)
          </p>
          <p className="text-text">
            Compare:{" "}
            <CompareLink
              href="/compare/slack-vs-mattermost"
              className="text-primary-600 font-semibold hover:underline"
            >
              Slack vs Mattermost
            </CompareLink>
          </p>
        </section>

        {/* 5. Rocket.Chat */}
        <section aria-labelledby="slack-5-rocketchat-best-alternative" className="mt-12">
          <h2 id="slack-5-rocketchat-best-alternative" className="text-2xl font-bold text-text mb-3">
            5. Rocket.Chat — best alternative for customer-facing chat plus self-host
          </h2>
          <p className="text-text leading-relaxed mb-4">
            <strong>Why it beats Slack:</strong> Rocket.Chat is the open-source option that
            pairs internal team chat with omnichannel customer messaging — one client
            handles your team&rsquo;s internal channels and inbound conversations from
            website live chat, WhatsApp, Twitter/X DMs, Telegram, Messenger, and email. For
            SMBs and SaaS teams who&rsquo;d otherwise pay for Slack plus a separate
            Intercom-style customer messaging tool, Rocket.Chat collapses the stack. Like
            Mattermost, it can be self-hosted for data sovereignty, and the Starter cloud
            plan is $4/user/mo — well below Slack Pro at $7.25.
          </p>
          <h3 className="font-semibold text-text mt-4 mb-2">
            When to choose Rocket.Chat over Slack:
          </h3>
          <ul className="list-disc pl-6 text-text leading-relaxed space-y-1 mb-4">
            <li>You want one tool for both internal team chat and customer messaging</li>
            <li>You need self-hosted or on-prem for data residency</li>
            <li>You&rsquo;re cost-sensitive and Slack&rsquo;s price-per-seat doesn&rsquo;t pencil</li>
          </ul>
          <h3 className="font-semibold text-text mt-4 mb-2">When to stick with Slack:</h3>
          <ul className="list-disc pl-6 text-text leading-relaxed space-y-1 mb-4">
            <li>You don&rsquo;t need customer-facing chat (separate, cleaner stack works fine)</li>
            <li>You want the polished, enterprise-grade UX Slack offers out of the box</li>
            <li>App integration depth matters more than omnichannel</li>
          </ul>
          <p className="text-text leading-relaxed mb-3">
            <strong>Pricing:</strong> Free (Community, self-host) · Starter $4/u/mo · Pro
            $7/u/mo · Enterprise custom
          </p>
          <p className="text-text">
            Compare:{" "}
            <CompareLink
              href="/compare/slack-vs-rocketchat"
              className="text-primary-600 font-semibold hover:underline"
            >
              Slack vs Rocket.Chat
            </CompareLink>
          </p>
        </section>

        {/* 6. Zoom Team Chat */}
        <section aria-labelledby="slack-6-zoom-team-chat" className="mt-12">
          <h2 id="slack-6-zoom-team-chat" className="text-2xl font-bold text-text mb-3">
            6. Zoom Team Chat — best alternative for Zoom-first orgs
          </h2>
          <p className="text-text leading-relaxed mb-4">
            <strong>Why it beats Slack:</strong> If your team already runs every meeting on
            Zoom and pays for Zoom Pro/Business, Zoom Team Chat is included at zero
            additional cost. The handoff from chat to video is the tightest in the category
            — start a meeting from any DM or channel in one click, transcribe + summarize
            with Zoom AI Companion (bundled), and continue the chat thread post-meeting in
            the same client. For teams whose center of gravity is video calls, not channels,
            Zoom Team Chat removes the cognitive tax of bouncing between Slack and Zoom every
            hour. Zoom Mail/Calendar (rolled out 2023–2024) closed the productivity-suite
            gap further.
          </p>
          <h3 className="font-semibold text-text mt-4 mb-2">
            When to choose Zoom over Slack:
          </h3>
          <ul className="list-disc pl-6 text-text leading-relaxed space-y-1 mb-4">
            <li>Your team&rsquo;s primary collaboration mode is video calls, not async chat</li>
            <li>You&rsquo;re already paying for Zoom and want to drop a separate Slack bill</li>
            <li>AI Companion meeting summaries are a workflow you rely on</li>
          </ul>
          <h3 className="font-semibold text-text mt-4 mb-2">When to stick with Slack:</h3>
          <ul className="list-disc pl-6 text-text leading-relaxed space-y-1 mb-4">
            <li>Async-first communication is core to how your team works</li>
            <li>You need the depth of Slack&rsquo;s third-party app ecosystem</li>
            <li>Your stack is Microsoft 365 or Google Workspace (Teams/Chat dominate there)</li>
          </ul>
          <p className="text-text leading-relaxed mb-3">
            <strong>Pricing:</strong> Free (Basic Zoom) · Bundled in Zoom Pro $13.32/u/mo ·
            Business $21.99/u/mo · Enterprise custom · Zoom One $19.99–35/u/mo bundles
          </p>
          <p className="text-text">
            Compare:{" "}
            <CompareLink
              href="/compare/slack-vs-zoom"
              className="text-primary-600 font-semibold hover:underline"
            >
              Slack vs Zoom Team Chat
            </CompareLink>
          </p>
        </section>

        {/* 7. Element (Matrix) */}
        <section aria-labelledby="slack-7-element-matrix-best" className="mt-12">
          <h2 id="slack-7-element-matrix-best" className="text-2xl font-bold text-text mb-3">
            7. Element (Matrix) — best alternative for privacy, federation, and EU
            sovereignty
          </h2>
          <p className="text-text leading-relaxed mb-4">
            <strong>Why it beats Slack:</strong> Element is the flagship client for the
            Matrix protocol — an open, federated standard with end-to-end encryption on by
            default. Federation means your team&rsquo;s server can interoperate with other
            Matrix servers (like email does), without any single vendor owning the network.
            The French government, German Bundeswehr, and the UK Ministry of Defence have
            all standardized on Matrix-based chat — that&rsquo;s the strongest sovereignty
            signal in the category. For European public-sector orgs, regulated industries,
            and privacy-first teams, Element + Matrix is the most credible &ldquo;Slack but
            you actually own your data&rdquo; stack on the market.
          </p>
          <h3 className="font-semibold text-text mt-4 mb-2">
            When to choose Element over Slack:
          </h3>
          <ul className="list-disc pl-6 text-text leading-relaxed space-y-1 mb-4">
            <li>E2E encryption by default is a hard requirement</li>
            <li>You need federation across orgs or government departments</li>
            <li>EU data residency / digital sovereignty matters</li>
            <li>You want to avoid US-hosted SaaS for your team comms entirely</li>
          </ul>
          <h3 className="font-semibold text-text mt-4 mb-2">When to stick with Slack:</h3>
          <ul className="list-disc pl-6 text-text leading-relaxed space-y-1 mb-4">
            <li>E2E isn&rsquo;t a hard requirement (Slack EKM may be enough)</li>
            <li>You want a polished consumer-grade UX with zero protocol-level concepts</li>
            <li>Your team is unfamiliar with federation and you don&rsquo;t want to explain it</li>
          </ul>
          <p className="text-text leading-relaxed mb-3">
            <strong>Pricing:</strong> Free (matrix.org or self-host) · Element Server Suite
            (EMS) cloud €5/u/mo · Enterprise custom · Self-host free (Synapse/Dendrite)
          </p>
          <p className="text-text">
            Compare:{" "}
            <CompareLink
              href="/compare/slack-vs-element"
              className="text-primary-600 font-semibold hover:underline"
            >
              Slack vs Element Matrix
            </CompareLink>
          </p>
        </section>

        {/* 8. Zulip */}
        <section aria-labelledby="slack-8-zulip-best-alternative" className="mt-12">
          <h2 id="slack-8-zulip-best-alternative" className="text-2xl font-bold text-text mb-3">
            8. Zulip — best alternative for engineering teams and async-heavy work
          </h2>
          <p className="text-text leading-relaxed mb-4">
            <strong>Why it stands apart:</strong> Zulip is the one Slack alternative that
            engineering and research teams routinely prefer over Slack itself — because of
            its topic-based threading model. Every message in a stream belongs to a named
            topic, so a channel with 12 parallel conversations stays readable instead of
            melting into Slack&rsquo;s chronological soup. For async-first teams, distributed
            teams across time zones, open-source projects, and academic groups,
            Zulip&rsquo;s threading is the single biggest workflow upgrade over Slack on the
            list. It&rsquo;s also open-source, self-hostable, and offers a free tier
            that&rsquo;s more generous than Slack&rsquo;s (no 90-day history cliff).
          </p>
          <h3 className="font-semibold text-text mt-4 mb-2">
            When to choose Zulip over Slack:
          </h3>
          <ul className="list-disc pl-6 text-text leading-relaxed space-y-1 mb-4">
            <li>Your team is async-heavy or distributed across multiple time zones</li>
            <li>You&rsquo;re running an engineering, research, or open-source group</li>
            <li>You&rsquo;re tired of high-traffic channels becoming unreadable in Slack</li>
            <li>You want self-host or open-source as a fallback</li>
          </ul>
          <h3 className="font-semibold text-text mt-4 mb-2">When to stick with Slack:</h3>
          <ul className="list-disc pl-6 text-text leading-relaxed space-y-1 mb-4">
            <li>Your team is small and lives in real-time chat anyway</li>
            <li>You&rsquo;d rather not retrain your team on topic-based threading</li>
            <li>App ecosystem breadth matters more than threading UX</li>
          </ul>
          <p className="text-text leading-relaxed mb-3">
            <strong>Pricing:</strong> Free (Cloud Free, self-host) · Standard $6.67/u/mo ·
            Plus $11.50/u/mo · Enterprise custom
          </p>
          <p className="text-text">
            Compare:{" "}
            <CompareLink
              href="/compare/slack-vs-zulip"
              className="text-primary-600 font-semibold hover:underline"
            >
              Slack vs Zulip
            </CompareLink>
          </p>
        </section>

        {/* How to choose */}
        <section aria-labelledby="slack-how-to-choose-the" className="mt-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center shadow-sm flex-shrink-0">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 id="slack-how-to-choose-the" className="text-2xl font-bold text-text">How to choose the right Slack alternative</h2>
          </div>
          <p className="text-text font-semibold mb-2">By ecosystem fit:</p>
          <ul className="list-disc pl-6 text-text leading-relaxed space-y-1 mb-4">
            <li>
              Microsoft 365 org<span aria-hidden="true"> →</span> <strong>Microsoft Teams</strong> (already paid for)
            </li>
            <li>
              Google Workspace org<span aria-hidden="true"> →</span> <strong>Google Chat</strong> (already paid for)
            </li>
            <li>
              Zoom-heavy org<span aria-hidden="true"> →</span> <strong>Zoom Team Chat</strong> (already paid for)
            </li>
          </ul>
          <p className="text-text font-semibold mb-2">By use case:</p>
          <ul className="list-disc pl-6 text-text leading-relaxed space-y-1 mb-4">
            <li>
              Free chat with unlimited history<span aria-hidden="true"> →</span> <strong>Discord</strong> (or Zulip Cloud
              Free)
            </li>
            <li>
              Self-hosted / on-prem for compliance<span aria-hidden="true"> →</span> <strong>Mattermost</strong> or{" "}
              <strong>Element</strong>
            </li>
            <li>
              Customer messaging + internal chat<span aria-hidden="true"> →</span> <strong>Rocket.Chat</strong>
            </li>
            <li>
              E2E encryption / federation / EU sovereignty<span aria-hidden="true"> →</span> <strong>Element (Matrix)</strong>
            </li>
            <li>
              Topic-based threading for async / engineering<span aria-hidden="true"> →</span> <strong>Zulip</strong>
            </li>
            <li>
              Regulated industries (defense, healthcare, finance)<span aria-hidden="true"> →</span>{" "}
              <strong>Mattermost</strong> or <strong>Element</strong>
            </li>
          </ul>
          <p className="text-text font-semibold mb-2">By budget:</p>
          <ul className="list-disc pl-6 text-text leading-relaxed space-y-1">
            <li>
              $0 budget<span aria-hidden="true"> →</span> <strong>Discord</strong>, <strong>Element matrix.org</strong>,{" "}
              <strong>Mattermost Team Edition (self-host)</strong>,{" "}
              <strong>Zulip Cloud Free</strong>
            </li>
            <li>
              Under $5/user<span aria-hidden="true"> →</span> <strong>Rocket.Chat Starter</strong> ($4),{" "}
              <strong>Element EMS</strong> (~€5), <strong>Teams Essentials</strong> ($4)
            </li>
            <li>
              Bundled with existing SaaS<span aria-hidden="true"> →</span> <strong>Teams</strong> (M365),{" "}
              <strong>Google Chat</strong> (Workspace), <strong>Zoom Team Chat</strong>{" "}
              (Zoom)
            </li>
          </ul>
        </section>

        {/* FAQ */}
        <section aria-labelledby="slack-frequently-asked-questions" className="mt-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-sm flex-shrink-0">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 id="slack-frequently-asked-questions" className="text-2xl font-bold text-text">Frequently asked questions</h2>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="font-bold text-text mb-2">
                What is the best free Slack alternative?
              </h3>
              <p className="text-text leading-relaxed">
                Discord is the best free Slack alternative for most teams — full features,
                unlimited message history, no seat cap. For engineering and async teams,
                Zulip Cloud Free offers a similar value with topic-based threading. For
                self-hosted free, Mattermost Team Edition and Element + Synapse both work.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-text mb-2">
                Is Microsoft Teams a good replacement for Slack?
              </h3>
              <p className="text-text leading-relaxed">
                Yes, especially if your organization already pays for Microsoft 365. Teams
                is bundled with M365 Business Basic ($6/user/mo) and above, so chat becomes
                &lsquo;free&rsquo; relative to Slack&rsquo;s $7.25/user/mo Pro tier. Teams
                also includes built-in HD video meetings where Slack requires bolting on
                Huddles or Zoom/Meet. See{" "}
                <CompareLink
                  href="/compare/slack-vs-microsoft-teams"
                  className="text-primary-600 font-semibold hover:underline"
                >
                  Slack vs Microsoft Teams
                </CompareLink>
                .
              </p>
            </div>

            <div>
              <h3 className="font-bold text-text mb-2">
                Which Slack alternative can be self-hosted?
              </h3>
              <p className="text-text leading-relaxed">
                Mattermost, Rocket.Chat, Element (Matrix), and Zulip all offer self-hosted
                editions with open-source licenses. Mattermost is the most polished for
                enterprise/regulated on-prem deployments. Rocket.Chat is strongest for SMBs
                that want omnichannel customer messaging plus internal chat. Element +
                Synapse is the choice for E2E encryption and federation. Zulip is the choice
                for topic-based threading on-prem.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-text mb-2">
                Is there a Slack alternative that&rsquo;s actually cheaper?
              </h3>
              <p className="text-text leading-relaxed">
                Yes — Rocket.Chat Starter is $4/user/mo (vs Slack Pro $7.25). Zulip Standard
                is $6.67/user/mo. Element EMS is ~€5/user/mo. If you&rsquo;re on Microsoft
                365 or Google Workspace, Teams and Google Chat are effectively $0
                incremental. Self-hosted Mattermost, Rocket.Chat, Element, and Zulip are
                free at the community level.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-text mb-2">
                Why are people leaving Slack in 2026?
              </h3>
              <p className="text-text leading-relaxed">
                Three big drivers: (1) Salesforce&rsquo;s 2024 price increases pushed Slack
                Pro to $7.25/user/mo; (2) the 90-day message-history cap on the free plan
                hits small teams hard; and (3) orgs already paying for Microsoft 365 or
                Google Workspace increasingly view a separate Slack bill as a cuttable
                budget line. For engineering teams specifically, Zulip&rsquo;s threading
                model has become a documented productivity win.
              </p>
            </div>
          </div>
        </section>

        {/* Related comparisons */}
        <section aria-labelledby="slack-related-comparisons" className="mt-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-indigo-600 flex items-center justify-center shadow-sm flex-shrink-0">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
            </div>
            <h2 id="slack-related-comparisons" className="text-2xl font-bold text-text">Related comparisons</h2>
          </div>
          <ul className="space-y-2 text-text">
            <li>
              <CompareLink
                href="/compare/slack-vs-microsoft-teams"
                className="text-primary-600 font-semibold hover:underline"
              >
                Slack vs Microsoft Teams
              </CompareLink>{" "}
              — the most-asked 2-way
            </li>
            <li>
              <CompareLink
                href="/compare/slack-vs-discord"
                className="text-primary-600 font-semibold hover:underline"
              >
                Slack vs Discord
              </CompareLink>{" "}
              — paid B2B vs free community
            </li>
            <li>
              <CompareLink
                href="/compare/slack-vs-google-chat"
                className="text-primary-600 font-semibold hover:underline"
              >
                Slack vs Google Chat
              </CompareLink>{" "}
              — ecosystem-bundle play
            </li>
            <li>
              <CompareLink
                href="/compare/slack-vs-mattermost"
                className="text-primary-600 font-semibold hover:underline"
              >
                Slack vs Mattermost
              </CompareLink>{" "}
              — SaaS vs self-hosted
            </li>
            <li>
              <CompareLink
                href="/compare/slack-vs-zoom"
                className="text-primary-600 font-semibold hover:underline"
              >
                Slack vs Zoom Team Chat
              </CompareLink>{" "}
              — chat-first vs video-first
            </li>
            <li>
              <Link
                href="/blog/best-team-chat-apps-2026"
                className="text-primary-600 font-semibold hover:underline"
              >
                Best Team Chat Apps 2026
              </Link>{" "}
              — full ranked hub
            </li>
          </ul>
        </section>

        <div className="mt-12">
          <NewsletterSignup source="alternatives" referrerSlug="slack" />
        </div>
      </div>
    </>
  );
}
