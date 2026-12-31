import {
  ARC_DATA,
  ARC_FAQ_DATA,
  ARC_FAQ_STILL_WORKS,
  ARC_GONE,
  ARC_MOBILE,
  ARC_TO_DIA,
  BRAVE_HOME,
  BRAVE_LEO,
  buildArcRivalPage,
} from "./arc-shared";
import type { EditorialComparison } from "./types";

/**
 * Brave vs Arc, rebuilt 27 December 2026 after Arc's shutdown (daily build 8).
 * The database page recommended Arc, called it Mac-only and gave it Brave's own
 * assistant, Leo. Arc ran on Mac and Windows and never had Leo. Publish date kept
 * from the live page. Sources: see arc-shared.ts.
 */

const BRAVE_VERTICAL_TABS = "https://brave.com/blog/vertical-tabs/";
const SHORT_ANSWER = `Use Brave. ${ARC_GONE} Brave is free, blocks third-party ads and trackers by default, runs on Windows, Mac, Linux, Android and iPhone, and has its own AI assistant, Leo, built in. If you mainly miss Arc's sidebar and Spaces, Dia from Arc's own team is the closer match.`;

const ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Arc stopped working on Mac and Windows on December 22, 2026, and gets no security updates.
- Brave is free and is updated, on Windows, macOS, Linux, Android and iOS.
- Brave's Shields block third-party ads and tracking by default.
- Leo is Brave's assistant, built into Brave and free to use. Arc never had Leo.
- Dia, from The Browser Company, can import Arc's Spaces, Favorites and pinned tabs.

## What happened to Arc

${ARC_GONE} ${ARC_DATA}

${ARC_MOBILE}

## Why Brave is a good place to land

- **Privacy by default**: Shields block third-party ads on every site and block tracking before you change a setting.
- **Every platform**: Brave runs on Windows, macOS and Linux, and on Android and iOS.
- **Vertical tabs**: right-click a tab and choose vertical tabs to list your tabs down the side on Windows, Mac and Linux.
- **AI built in**: Leo is free inside Brave, with an optional Premium upgrade.
- **Chromium underneath**: Brave says it is built on the open-source Chromium core.

## If you want Arc's layout back

${ARC_TO_DIA} See [Arc vs Dia](/compare/arc-vs-dia) and the [Arc alternatives guide](/blog/arc-browser-alternatives) for Zen, Vivaldi and the rest.`;

export const BRAVE_VS_ARC: EditorialComparison = buildArcRivalPage({
  slug: "brave-vs-arc",
  title: "Brave vs Arc Browser",
  arcFirst: false,
  publishedAt: "2026-05-07T15:28:35.471Z",
  updatedAt: "2026-12-31T00:00:00Z",
  rival: {
    slug: "brave",
    name: "Brave",
    shortDesc: "Free Chromium browser from Brave Software that blocks third-party ads and trackers by default.",
    pros: [
      "Blocks third-party ads and trackers by default",
      "Windows, macOS, Linux, Android and iOS",
      "Leo AI assistant built in and free to use",
    ],
    cons: [
      "Tabs can go down the side, but there are no Spaces like Arc's",
      "Leo Premium is a paid upgrade",
    ],
    bestFor: "Arc users who want a free, private browser on every device",
    platforms: "Windows, macOS, Linux, Android, iOS",
    price: "Free",
    ai: "Leo, built in and free",
    tabs: "Tab bar or vertical tabs, with tab groups",
    blocking: "Shields, on by default",
  },
  shortAnswer: SHORT_ANSWER,
  verdict:
    "Use Brave. Arc stopped working on Mac and Windows on December 22, 2026, so it can't be the pick any more. Brave is free, private by default and runs everywhere. If the sidebar and Spaces were the reason you used Arc, try Dia, which can import them.",
  analysis: ANALYSIS,
  faqs: [
    ARC_FAQ_STILL_WORKS,
    ARC_FAQ_DATA,
    {
      question: "Did Arc have Brave's Leo AI?",
      answer:
        "No. Leo is Brave's own assistant and only runs inside Brave. Brave says Leo is free to use, with an optional Premium upgrade, on desktop and mobile.",
    },
    {
      question: "Was Arc only on Mac?",
      answer:
        "No. Arc ran on macOS and Windows until December 22, 2026, when The Browser Company shut down both versions. Brave runs on Windows, macOS, Linux, Android and iOS.",
    },
    {
      question: "Is Brave free?",
      answer:
        "Yes. Brave says the browser is completely free to use, and its Shields block third-party ads and tracking by default.",
    },
  ],
  related: [
    { slug: "arc-vs-dia", title: "Arc vs Dia", category: "software" },
    { slug: "brave-vs-chrome", title: "Brave vs Chrome", category: "technology" },
    { slug: "arc-vs-firefox", title: "Arc vs Firefox", category: "software" },
  ],
  sources: [
    { name: "Brave", url: BRAVE_HOME },
    { name: "Brave: Leo AI", url: BRAVE_LEO },
    { name: "Brave: Vertical tabs", url: BRAVE_VERTICAL_TABS },
  ],
  resources: [
    {
      type: "external",
      label: "Brave",
      url: BRAVE_HOME,
      description: "Free; Shields block third-party ads and tracking by default; Windows, macOS, Linux, Android, iOS; built on Chromium.",
    },
    {
      type: "external",
      label: "Brave: Leo AI",
      url: BRAVE_LEO,
      description: "Leo is built into Brave and free to use, with an optional Premium upgrade.",
    },
    { type: "external", label: "Brave: Vertical tabs", url: BRAVE_VERTICAL_TABS, description: "Tabs down the side on Windows, macOS and Linux, with tab groups." },
  ],
  keyFact: "Arc shut down on December 22, 2026; Brave is free on Windows, macOS, Linux, Android and iOS with Leo built in.",
  winnerReason: "Arc no longer works. Brave for privacy on every device; Dia to keep Arc's layout.",
  metaTitle: "Brave vs Arc: Arc Shut Down, Use Brave?",
  metaDescription:
    "Arc stopped working on December 22, 2026. Brave is free, blocks ads by default, runs on every platform and has Leo AI. What to use now instead.",
});
