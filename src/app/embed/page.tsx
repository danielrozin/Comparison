import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL, SITE_NAME } from "@/lib/utils/constants";
import { ABOUT_PAGES_MODIFIED } from "@/lib/seo/content-dates";

const EMBED_URL = `${SITE_URL}/embed`;
const EMBED_TITLE = "Embed Comparisons on Your Site | A Versus B";
const EMBED_DESC = "Add data-driven comparisons to your blog, review site, or content platform. Free, responsive, and always up-to-date.";
const EMBED_OG_IMAGE = `${SITE_URL}/api/og?title=${encodeURIComponent("Embed Comparisons")}&type=home`;
const EMBED_TODAY = ABOUT_PAGES_MODIFIED;

export const metadata: Metadata = {
  title: EMBED_TITLE,
  description: EMBED_DESC,
  alternates: {
    canonical: EMBED_URL,
    languages: { "en": EMBED_URL, "x-default": EMBED_URL },
  },
  openGraph: {
    title: EMBED_TITLE,
    description: EMBED_DESC,
    url: EMBED_URL,
    type: "website",
    locale: "en_US",
    siteName: SITE_NAME,
    images: [{ url: EMBED_OG_IMAGE, width: 1200, height: 630, alt: EMBED_TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: EMBED_TITLE,
    description: EMBED_DESC,
    images: [EMBED_OG_IMAGE],
  },
  other: {
    "citation_title": EMBED_TITLE,
    "citation_author": SITE_NAME,
    "citation_journal_title": SITE_NAME,
    "citation_language": "en",
    "citation_abstract": EMBED_DESC,
    "citation_publication_date": "2024-01-01",
    "citation_online_date": EMBED_TODAY,
    "DC.title": EMBED_TITLE,
    "DC.creator": SITE_NAME,
    "DC.publisher": SITE_NAME,
    "DC.language": "en",
    "DC.type": "Text",
    "DC.format": "text/html",
    "DC.date": EMBED_TODAY,
    "DC.identifier": EMBED_URL,
  },
};

const embedSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${EMBED_URL}#webpage`,
  name: EMBED_TITLE,
  description: EMBED_DESC,
  abstract: EMBED_DESC,
  alternativeHeadline: `Free Embeddable Comparison Widgets for Blogs & Content Sites — ${SITE_NAME}`,
  url: EMBED_URL,
  genre: "Developer Tool",
  inLanguage: "en-US",
  isAccessibleForFree: true,
  conditionsOfAccess: "Free",
  creativeWorkStatus: "Published",
  datePublished: "2024-01-01",
  dateModified: EMBED_TODAY,
  lastReviewed: EMBED_TODAY,
  contentReferenceTime: EMBED_TODAY,
  thumbnailUrl: EMBED_OG_IMAGE,
  image: {
    "@type": "ImageObject",
    "@id": `${EMBED_URL}#primaryImage`,
    url: EMBED_OG_IMAGE,
    contentUrl: EMBED_OG_IMAGE,
    width: 1200,
    height: 630,
    caption: EMBED_TITLE,
  },
  interactivityType: "expositive",
  license: "https://creativecommons.org/licenses/by/4.0/",
  usageInfo: `${SITE_URL}/terms`,
  copyrightNotice: `© ${new Date().getFullYear()} ${SITE_NAME}. Licensed under CC BY 4.0.`,
  copyrightHolder: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, url: SITE_URL },
  acquireLicensePage: `${SITE_URL}/terms`,
  accessMode: ["textual"],
  accessModeSufficient: [{ "@type": "ItemList", itemListElement: ["textual"] }],
  accessibilityFeature: ["readingOrder", "structuralNavigation"],
  accessibilitySummary: "Structured comparison content with table of contents, heading navigation, alternative text for images, and logical reading order. All data tables include captions and row/column headers.",
  speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2"] },
  publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, url: SITE_URL },
  isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: SITE_NAME, url: SITE_URL },
  potentialAction: { "@type": "ReadAction", target: EMBED_URL },
  breadcrumb: {
    "@type": "BreadcrumbList",
    "@id": `${EMBED_URL}#breadcrumbs`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: { "@type": "WebPage", "@id": SITE_URL, name: "Home", url: SITE_URL } },
      { "@type": "ListItem", position: 2, name: "Embed", item: { "@type": "WebPage", "@id": EMBED_URL, name: "Embed", url: EMBED_URL } },
    ],
  },
};

const STEPS = [
  {
    number: "1",
    title: "Choose a comparison",
    description:
      "Browse our library of data-driven comparisons or search for the one you need.",
    icon: (
      <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
      </svg>
    ),
  },
  {
    number: "2",
    title: "Copy the embed code",
    description:
      'Click the "Embed" button on any comparison page and pick Script, iFrame, or Link Badge.',
    icon: (
      <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
  },
  {
    number: "3",
    title: "Paste on your site",
    description:
      "Drop the code into your blog post, review page, or CMS. It just works.",
    icon: (
      <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 3H12.75a2.25 2.25 0 00-2.15 1.586m0 0a2.25 2.25 0 00-.1.664c0 .414.336.75.75.75H15a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664M6.75 7.5H4.875c-.621 0-1.125.504-1.125 1.125v12c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V16.5a9 9 0 00-9-9z" />
      </svg>
    ),
  },
];

const BENEFITS = [
  {
    title: "Always up-to-date",
    description: "Embedded comparisons pull the latest data automatically. No manual updates needed.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182" />
      </svg>
    ),
  },
  {
    title: "Mobile responsive",
    description: "Looks great on every screen size, from phones to desktops.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
      </svg>
    ),
  },
  {
    title: "Free to use",
    description: "No API keys, no registration, no fees. Just copy, paste, and go.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1114.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
      </svg>
    ),
  },
];

const EMBED_FAQS = [
  {
    q: "Is it free to embed A Versus B comparisons?",
    a: "Yes — the Free tier allows up to 10,000 embed views per month at no cost, with all comparisons available and no registration required. Pro ($199/month) and Enterprise ($499/month) tiers remove attribution and unlock white-label customization.",
  },
  {
    q: "What embed formats does A Versus B support?",
    a: "A Versus B supports three embed formats: a JavaScript script tag (recommended — auto-resizes, no iframe sandbox restrictions), a standard iFrame (maximum compatibility), and a Link Badge (a compact comparison pill for inline text embeds). You can find all three on any comparison page under the 'Embed' button.",
  },
  {
    q: "Can I remove the 'Powered by A Versus B' branding from embeds?",
    a: "Yes — white-label attribution removal is available on the Pro tier ($199/month) and above. Pro also adds custom brand colors, your logo in the embed header, and custom footer text.",
  },
  {
    q: "Does embedding comparisons require registration or an API key?",
    a: "No — the Free tier requires no registration or API key. Simply copy the embed code from any comparison page and paste it into your site. Registration is only required if you want white-label customization on a Pro or Enterprise plan.",
  },
  {
    q: "Will embedded comparisons update automatically on my site?",
    a: "Yes — embedded comparisons always pull the latest data from A Versus B, so your visitors always see up-to-date specs, scores, and verdicts without any action on your part.",
  },
];

const embedFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${EMBED_URL}#faqpage`,
  name: `Embed FAQ — ${SITE_NAME}`,
  url: EMBED_URL,
  mainEntity: EMBED_FAQS.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function EmbedLandingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(embedSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(embedFaqSchema) }} />
      {/* Hero */}
      <section aria-labelledby="embed-hero-heading" className="relative overflow-hidden bg-gradient-to-br from-primary-600 via-primary-700 to-accent-600 text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="hidden sm:block absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="hidden sm:block absolute bottom-10 right-10 w-96 h-96 bg-accent-300 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-4 py-1.5 text-sm font-medium mb-6">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
            Embed Widget
          </div>
          <h1 id="embed-hero-heading" className="text-4xl sm:text-5xl lg:text-6xl font-display font-black tracking-tight mb-6">
            Embed Comparisons<br className="hidden sm:block" /> on Your Site
          </h1>
          <p className="text-lg sm:text-xl text-white/85 max-w-2xl mx-auto mb-10">
            Add data-driven comparisons to your blog, review site, or content platform.
            Three embed options, zero setup, always free.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/trending"
              className="px-8 py-3.5 bg-white text-primary-700 font-semibold rounded-xl hover:bg-surface-alt/80 transition-colors shadow-lg"
            >
              Browse Comparisons to Embed
            </Link>
            <a
              href="#how-it-works"
              className="px-8 py-3.5 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl hover:bg-white/20 transition-colors border border-white/20"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" aria-labelledby="embed-how-it-works-heading" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-14">
          <h2 id="embed-how-it-works-heading" className="text-3xl sm:text-4xl font-display font-bold text-text mb-4">
            How It Works
          </h2>
          <p className="text-text-secondary text-lg max-w-xl mx-auto">
            Three simple steps to embed a comparison on your website.
          </p>
        </div>

        <ol role="list" className="grid md:grid-cols-3 gap-8 list-none p-0 m-0">
          {STEPS.map((step) => (
            <li
              key={step.number}
              className="relative bg-white border border-border rounded-2xl p-8 text-center hover:shadow-lg hover:border-primary-200 transition-all duration-300"
            >
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-gradient-to-br from-primary-600 to-accent-500 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-md" aria-hidden="true">
                {step.number}
              </div>
              <div className="flex justify-center mb-4 mt-2">{step.icon}</div>
              <h3 className="text-lg font-display font-bold text-text mb-2">{step.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Live Demo */}
      <section aria-labelledby="embed-live-demo-heading" className="bg-surface-alt border-y border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-10">
            <h2 id="embed-live-demo-heading" className="text-3xl sm:text-4xl font-display font-bold text-text mb-4">
              Live Demo
            </h2>
            <p className="text-text-secondary text-lg">
              Here is what an embedded comparison looks like on your site.
            </p>
          </div>
          <div className="border border-border rounded-2xl overflow-hidden shadow-lg bg-white">
            <div className="bg-surface-alt px-4 py-3 border-b border-border flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <div className="flex-1 mx-4">
                <div className="bg-white rounded-md px-3 py-1 text-xs text-text-secondary/60 font-mono text-center border border-border">
                  yourblog.com/review-post
                </div>
              </div>
            </div>
            <div className="p-6">
              <div className="mb-4 text-sm text-text-secondary italic">Your blog content here...</div>
              <iframe
                src={`${SITE_URL}/embed/react-vs-angular`}
                width="100%"
                height="400"
                frameBorder="0"
                style={{ borderRadius: "12px", border: "1px solid #e2e8f0" }}
                title="Embed demo"
                loading="lazy"
              />
              <div className="mt-4 text-sm text-text-secondary italic">More of your content below...</div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section aria-labelledby="embed-benefits-heading" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-14">
          <h2 id="embed-benefits-heading" className="text-3xl sm:text-4xl font-display font-bold text-text mb-4">
            Why Embed With Us?
          </h2>
        </div>
        <ul role="list" className="grid md:grid-cols-3 gap-8 list-none p-0 m-0">
          {BENEFITS.map((benefit) => (
            <li key={benefit.title} className="text-center">
              <div className="w-14 h-14 bg-primary-50 text-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                {benefit.icon}
              </div>
              <h3 className="text-lg font-display font-bold text-text mb-2">{benefit.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{benefit.description}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* White-Label Pricing */}
      <section id="pricing" aria-labelledby="embed-pricing-heading" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-14">
          <h2 id="embed-pricing-heading" className="text-3xl sm:text-4xl font-display font-bold text-text mb-4">
            White-Label Embed Plans
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Embed comparisons with your own branding. Remove attribution, customize colors,
            and make it yours.
          </p>
        </div>

        <ul role="list" className="grid md:grid-cols-3 gap-6 list-none">
          {/* Free */}
          <li className="bg-white border border-border rounded-2xl p-8">
            <h3 className="font-display font-bold text-text text-lg mb-1">Free</h3>
            <div className="flex items-baseline gap-1 mb-2">
              <span className="text-3xl font-display font-black text-text">$0</span>
              <span className="text-text-secondary text-sm">/month</span>
            </div>
            <p className="text-sm text-text-secondary mb-6">Get started with branded embeds</p>
            <ul className="space-y-3 mb-8">
              {[
                "Up to 10,000 embed views/month",
                "All comparisons available",
                "Script tag, iFrame, & badge",
                "Auto-resize & responsive",
                "\"Powered by A Versus B\" branding",
              ].map((f) => (
                <li key={f} className="flex gap-2 text-sm text-text-secondary">
                  <span className="text-primary-600 font-bold shrink-0" aria-hidden="true">&#10003;</span>
                  {f}
                </li>
              ))}
            </ul>
            <Link
              href="/embed/register"
              className="block w-full text-center px-6 py-3 bg-surface-alt text-text font-semibold rounded-xl hover:bg-border transition-colors"
            >
              Get Started Free
            </Link>
          </li>

          {/* Pro */}
          <li className="bg-white border-2 border-primary-600 rounded-2xl p-8 relative ring-2 ring-primary-600/20">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
              Most Popular
            </div>
            <h3 className="font-display font-bold text-text text-lg mb-1">Pro</h3>
            <div className="flex items-baseline gap-1 mb-2">
              <span className="text-3xl font-display font-black text-text">$199</span>
              <span className="text-text-secondary text-sm">/month</span>
            </div>
            <p className="text-sm text-text-secondary mb-6">Full white-label experience</p>
            <ul className="space-y-3 mb-8">
              {[
                "Up to 100,000 embed views/month",
                "Custom brand colors & gradient",
                "Your logo in embed header",
                "Remove \"Powered by\" attribution",
                "Custom footer text & link",
                "Priority support",
              ].map((f) => (
                <li key={f} className="flex gap-2 text-sm text-text-secondary">
                  <span className="text-primary-600 font-bold shrink-0" aria-hidden="true">&#10003;</span>
                  {f}
                </li>
              ))}
            </ul>
            <Link
              href="/embed/register?tier=pro"
              className="block w-full text-center px-6 py-3 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition-colors"
            >
              Start Pro Trial
            </Link>
          </li>

          {/* Enterprise */}
          <li className="bg-white border border-border rounded-2xl p-8">
            <h3 className="font-display font-bold text-text text-lg mb-1">Enterprise</h3>
            <div className="flex items-baseline gap-1 mb-2">
              <span className="text-3xl font-display font-black text-text">$499</span>
              <span className="text-text-secondary text-sm">/month</span>
            </div>
            <p className="text-sm text-text-secondary mb-6">For high-volume publishers</p>
            <ul className="space-y-3 mb-8">
              {[
                "Unlimited embed views",
                "Everything in Pro",
                "Category-specific embeds",
                "Featured comparison pinning",
                "API access to comparison data",
                "Dedicated account manager",
              ].map((f) => (
                <li key={f} className="flex gap-2 text-sm text-text-secondary">
                  <span className="text-primary-600 font-bold shrink-0" aria-hidden="true">&#10003;</span>
                  {f}
                </li>
              ))}
            </ul>
            <Link
              href="/embed/register?tier=enterprise"
              className="block w-full text-center px-6 py-3 bg-surface-dark text-white font-semibold rounded-xl hover:opacity-90 transition-opacity"
            >
              Contact Sales
            </Link>
          </li>
        </ul>
      </section>

      {/* FAQ */}
      <section aria-labelledby="embed-faq-heading" className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-10">
          <h2 id="embed-faq-heading" className="text-3xl sm:text-4xl font-display font-bold text-text mb-3">
            Frequently Asked Questions
          </h2>
          <p className="text-text-secondary">Everything you need to know about embedding comparisons.</p>
        </div>
        <div className="space-y-3">
          {EMBED_FAQS.map(({ q, a }) => (
            <details key={q} className="group border border-border rounded-xl overflow-hidden bg-surface-alt/40 open:bg-white open:shadow-sm transition-all">
              <summary className="flex items-center justify-between gap-3 px-5 py-4 cursor-pointer select-none font-semibold text-text list-none">
                <span>{q}</span>
                <svg className="w-4 h-4 flex-shrink-0 text-text-secondary transition-transform duration-200 group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-5 pb-4 pt-0 text-sm text-text-secondary leading-relaxed border-t border-border">{a}</div>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section aria-labelledby="embed-cta-heading" className="bg-gradient-to-br from-primary-600 to-accent-600 text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 id="embed-cta-heading" className="text-3xl sm:text-4xl font-display font-bold mb-4">
            Ready to embed?
          </h2>
          <p className="text-white/85 text-lg mb-8">
            Start free or go white-label. Embed comparisons on your site in seconds.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/trending"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-700 font-semibold rounded-xl hover:bg-surface-alt/80 transition-colors shadow-lg text-lg"
            >
              Browse Comparisons
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
            <Link
              href="/embed/register"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl hover:bg-white/20 transition-colors border border-white/20 text-lg"
            >
              Register as Partner
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
