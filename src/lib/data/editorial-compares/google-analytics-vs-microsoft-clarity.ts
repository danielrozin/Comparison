import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * ROO-224: Google Analytics vs Microsoft Clarity.
 * Google Analytics Help (GA4 introduction, data retention); Microsoft Clarity home and FAQ.
 * Facts read 16 October 2026 from official sources only. No winner.
 */

const PUBLISHED = "2026-10-16T00:00:00Z";
const SHORT_ANSWER = "Google Analytics measures traffic, events and conversions across websites and apps, with audiences and Google Ads integrations, and keeps user-level data for 2 or 14 months on standard properties. Microsoft Clarity is free behaviour analytics with session recordings, heatmaps and AI summaries at any traffic level, without sampling, for up to 100,000 recorded sessions a day. It keeps recordings for 30 days, and favorite recordings and heatmaps for up to 9 months. They answer different questions: Google Analytics shows where visitors come from and what converts; Clarity shows how they use each page. Many sites run both.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

## Key takeaways

- Google Analytics measures traffic sources, events and conversions; Clarity shows recordings and heatmaps.
- Clarity is free forever at any traffic level, with no sampling and up to 100,000 recorded sessions a day.
- Clarity keeps recordings for 30 days, and favorite recordings and heatmaps for up to 9 months.
- Google Analytics standard properties retain user-level data for 2 or 14 months.
- Clarity has a Google Analytics integration, so the tools can be used together.

## What each measures

Google Analytics collects event-based data from websites and apps, models behaviour and key events, offers predictive capabilities and integrates directly with Google's media platforms. Clarity records sessions, builds heatmaps of clicks, scrolls and drop-off, and uses AI to summarise behaviour trends.

## Limits and retention

Clarity is free at any traffic level and has no limit on sites per account, but records at most 100,000 sessions a day for each project. It does not sample. Recordings are kept for 30 days. Recordings you mark as favorites or label, a random sample of the rest, and heatmaps are kept for up to 9 months. Google Analytics lets standard properties keep user-level and key event data for 2 or 14 months, and other event data for longer on Analytics 360. The setting affects explorations and funnel reports, not the standard reports, and large properties are limited to 2 months.

## Using both

1. Use Google Analytics to find which pages and campaigns underperform.
2. Use Clarity recordings and heatmaps to see why visitors drop off on those pages.
3. Check consent requirements for both tools where your visitors live; Clarity supports consent management platforms.

## Who should pick which

Pick Google Analytics for traffic and conversion reporting. Pick Clarity for free behaviour insight. [GA4 vs Plausible](/compare/ga4-vs-plausible-analytics) covers a privacy-first alternative.`;

const BUILT = buildEditorialComparison({
  slug: "google-analytics-vs-microsoft-clarity",
  title: "Google Analytics vs Microsoft Clarity",
  shortAnswer: SHORT_ANSWER,
  verdict: "Google Analytics: traffic, events and conversions across web and apps.\n\nMicrosoft Clarity: free session recordings, kept for 30 days, and heatmaps, kept for up to 9 months.\n\nThey complement each other.",
  category: "software",
  publishedAt: PUBLISHED,
  updatedAt: "2026-12-31T00:00:00Z",
  entities: [
    {"id": "google-analytics", "slug": "google-analytics", "name": "Google Analytics", "shortDesc": "Google's event-based traffic and conversion analytics for websites and apps.", "imageUrl": null, "entityType": "software", "position": 0, "pros": ["Website and app data in one property", "Key events, audiences and Google Ads integrations", "Standard reports aren't affected by the data retention setting"], "cons": ["No session recordings or heatmaps", "Analytics 360 needed for longer retention options"], "bestFor": "Measuring traffic sources, conversions and campaigns"},
    {"id": "microsoft-clarity", "slug": "microsoft-clarity", "name": "Microsoft Clarity", "shortDesc": "Microsoft's free behaviour analytics: session recordings, heatmaps and AI summaries.", "imageUrl": null, "entityType": "software", "position": 1, "pros": ["Free forever, at any traffic level", "Session recordings, heatmaps and AI summaries", "No sampling; unlimited sites per account"], "cons": ["Most recordings are deleted after 30 days, unless you label them or mark them as favorites", "Not a full traffic and conversion analytics tool"], "bestFor": "Seeing how visitors click, scroll and drop off"},
  ],
  keyDifferences: [{"label": "Main purpose", "entityAValue": "Traffic and conversion analytics", "entityBValue": "Session recordings and heatmaps", "winner": "tie"}, {"label": "Price", "entityAValue": "Free standard; paid Analytics 360", "entityBValue": "Free forever", "winner": "tie"}, {"label": "Data retention", "entityAValue": "2 or 14 months user-level (standard)", "entityBValue": "Recordings 30 days; favorites and heatmaps up to 9 months", "winner": "tie"}],
  attributes: [
    textAttr("a0", "Session recordings", "Web analytics", "google-analytics", "microsoft-clarity", "No", "Yes"),
    textAttr("a1", "Heatmaps", "Web analytics", "google-analytics", "microsoft-clarity", "No", "Yes"),
    textAttr("a2", "Apps", "Web analytics", "google-analytics", "microsoft-clarity", "Website and app data", "Websites and apps"),
    textAttr("a4", "AI features", "Web analytics", "google-analytics", "microsoft-clarity", "Predictive capabilities", "AI summaries and chat"),
    textAttr("a5", "Integrations", "Web analytics", "google-analytics", "microsoft-clarity", "Google media platforms", "Google Analytics integration; consent platforms"),
  ],
  faqs: [{"question": "Can I use Microsoft Clarity with Google Analytics?", "answer": "Yes. Clarity offers a Google Analytics integration, and the tools measure different things, so many sites run both."}, {"question": "Is Microsoft Clarity free?", "answer": "Yes. Clarity is a free service at any traffic level, with no paid tier to upgrade to."}, {"question": "How long does Clarity keep data?", "answer": "Clarity keeps recordings for 30 days from the time of recording. Favorite and labeled recordings, a random sample of the rest, and heatmaps are kept for up to 9 months."}, {"question": "Does Google Analytics have heatmaps?", "answer": "No. Google Analytics focuses on events, traffic and conversions. Clarity has session recordings and heatmaps."}, {"question": "How long does Google Analytics keep data?", "answer": "Standard properties can retain user-level and key event data for 2 or 14 months; Analytics 360 offers longer options for other event data. The setting affects explorations and funnel reports, not the standard reports."}, {"question": "Does Clarity sample data?", "answer": "No. Clarity does not sample traffic and has no limit on the number of sites per account. It records up to 100,000 sessions a day for each project."}],
  relatedComparisons: [
    { slug: "ga4-vs-plausible-analytics", title: "GA4 vs Plausible Analytics", category: "software" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: { tldr: SHORT_ANSWER, winnerName: null, winnerReason: "Google Analytics for traffic and conversions; Clarity for free recordings and heatmaps. They work together.", keyFact: "Clarity is free at any traffic level and keeps recordings for 30 days and heatmaps for up to 9 months; Google Analytics keeps user-level data 2 or 14 months." },
  citationStats: {"sourceCount": 5, "dataPointCount": 12, "reviewsAnalyzed": null, "preferencePercent": null, "preferenceEntity": null, "lastResearched": "2026-12-31", "sources": [{"name": "Google Analytics Help: Introducing the next generation of Google Analytics", "url": "https://support.google.com/analytics/answer/10089681"}, {"name": "Google Analytics Help: Data retention", "url": "https://support.google.com/analytics/answer/7667196"}, {"name": "Microsoft Clarity", "url": "https://clarity.microsoft.com/"}, {"name": "Microsoft Learn: Clarity FAQ", "url": "https://learn.microsoft.com/en-us/clarity/faq"}, {"name": "Microsoft Learn: Clarity data retention", "url": "https://learn.microsoft.com/en-us/clarity/setup-and-installation/data-retention"}]},
  resources: [{"type": "external", "label": "Google Analytics Help: Introducing the next generation of Google Analytics", "url": "https://support.google.com/analytics/answer/10089681", "description": "Event-based web and app data, modelling, predictive capabilities, media integrations."}, {"type": "external", "label": "Google Analytics Help: Data retention", "url": "https://support.google.com/analytics/answer/7667196", "description": "User-level retention 2 or 14 months on standard properties."}, {"type": "external", "label": "Microsoft Clarity", "url": "https://clarity.microsoft.com/", "description": "Free forever; session recordings, heatmaps, AI summaries; Google Analytics integration."}, {"type": "external", "label": "Microsoft Learn: Clarity FAQ", "url": "https://learn.microsoft.com/en-us/clarity/faq", "description": "Free at any traffic level; no sampling; unlimited sites; up to 100,000 sessions recorded a day per project."}, {"type": "external", "label": "Microsoft Learn: Clarity data retention", "url": "https://learn.microsoft.com/en-us/clarity/setup-and-installation/data-retention", "description": "Recordings 30 days; favorite or labeled recordings and heatmaps 9 months."}],
  metaTitle: "Google Analytics vs Microsoft Clarity | A Versus B",
});

BUILT.metadata.metaDescription = "Google Analytics vs Microsoft Clarity: traffic and conversion analytics vs free session recordings and heatmaps. Retention, limits, price and using both.";

export const GOOGLE_ANALYTICS_VS_MICROSOFT_CLARITY: EditorialComparison = BUILT;
