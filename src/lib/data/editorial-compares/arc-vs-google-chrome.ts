import {
  ARC_DATA,
  ARC_FAQ_DATA,
  ARC_FAQ_STILL_WORKS,
  ARC_GONE,
  ARC_MOBILE,
  ARC_TO_DIA,
  CHROME_HOME,
  CHROME_VERTICAL_TABS,
  VIVALDI_WORKSPACES,
  ZEN_HOME,
  buildArcRivalPage,
} from "./arc-shared";
import type { EditorialComparison } from "./types";

/**
 * Arc vs Google Chrome, rebuilt 27 December 2026 after Arc's shutdown (daily build 8).
 * The database page still recommended Arc for privacy, credited it with "zero data
 * collection" and gave market-share and satisfaction figures with no source. Publish
 * date kept from the live page. Sources: see arc-shared.ts (Chrome's own page is
 * the copy of 22 October 2026).
 */

const CHROME_AI = "https://support.google.com/chrome/answer/16821166";
const SHORT_ANSWER = `Chrome is the easy landing spot if you just want things to keep working. ${ARC_GONE} Chrome now has vertical tabs down the side, tab groups and split view, plus Gemini built in, on Windows, Mac, Linux, Chromebook, Android and iPhone. If you want Arc's Spaces and pinned tabs moved over as they were, use Dia from Arc's own team instead.`;

const ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Arc stopped working on Mac and Windows on December 22, 2026, and gets no security updates.
- Chrome can show tabs vertically: right-click the window and pick Show Tabs Vertically.
- Chrome has tab groups and split view for two tabs at once.
- Gemini in Chrome works on desktop and mobile in some countries; auto browse is for Google AI Plus, Pro and Ultra subscribers in the US and India.
- Dia, from The Browser Company, can import Arc's Spaces, Favorites and pinned tabs.

## What happened to Arc

${ARC_GONE} ${ARC_DATA}

${ARC_MOBILE}

## What Chrome gives an Arc user

- **Vertical tabs**: tabs stack down the side of the window, close to Arc's sidebar.
- **Tab groups and split view**: name and color groups, and view two tabs side by side.
- **Gemini built in**: Gemini in Chrome works on desktop and mobile.
- **Extensions**: the Chrome Web Store.

## What it doesn't

Chrome has no Spaces that keep separate sets of tabs and pinned sites. If that was why you used Arc, look at Dia, Vivaldi's Workspaces or Zen. ${ARC_TO_DIA} The [Arc alternatives guide](/blog/arc-browser-alternatives) compares them.`;

export const ARC_VS_GOOGLE_CHROME: EditorialComparison = buildArcRivalPage({
  slug: "arc-vs-google-chrome",
  title: "Arc vs Google Chrome",
  arcFirst: true,
  publishedAt: "2026-11-14T23:00:24.435Z",
  updatedAt: "2026-12-31T00:00:00Z",
  rival: {
    slug: "chrome",
    name: "Google Chrome",
    shortDesc: "Google's browser, with vertical tabs, tab groups, split view and Gemini built in.",
    pros: [
      "Vertical tabs, tab groups and split view",
      "Gemini built in on desktop and mobile",
      "Chrome Web Store extensions",
    ],
    cons: [
      "No Spaces like Arc's",
      "Auto browse needs a paid Google AI plan, and works only in the US and India",
    ],
    bestFor: "Arc users who want the most common browser with vertical tabs",
    platforms: "Windows, Mac, Linux, ChromeOS, Android, iOS",
    price: "Free",
    ai: "Gemini in Chrome",
    tabs: "Vertical tabs, tab groups, split view",
    blocking: "Blocks ads only on sites with intrusive ads",
  },
  shortAnswer: SHORT_ANSWER,
  verdict:
    "Arc stopped working on December 22, 2026, so the real choice is where to go next. Chrome is the simplest move, now with vertical tabs, split view and Gemini. If you relied on Arc's Spaces, Dia keeps them and can import them, so pick Dia over Chrome.",
  analysis: ANALYSIS,
  faqs: [
    ARC_FAQ_STILL_WORKS,
    ARC_FAQ_DATA,
    {
      question: "Does Chrome have vertical tabs like Arc?",
      answer:
        "Yes. Right-click a Chrome window and choose Show Tabs Vertically, and the tabs stack down the side. Chrome also has tab groups and split view, but no Spaces.",
    },
    {
      question: "Does Chrome have AI built in?",
      answer:
        "Yes. Gemini in Chrome works on desktop and mobile, in the countries where Google offers it. Auto browse, which acts on pages for you, is only for Google AI Plus, Pro and Ultra subscribers in the US and India.",
    },
    {
      question: "Is Chrome or Dia closer to Arc?",
      answer:
        "Dia. It comes from The Browser Company, the team that built Arc, and its setup can import Arc's Spaces, Favorites, pinned tabs and folders while Arc is still installed.",
    },
  ],
  related: [
    { slug: "arc-vs-dia", title: "Arc vs Dia", category: "software" },
    { slug: "brave-vs-chrome", title: "Brave vs Chrome", category: "technology" },
    { slug: "chrome-vs-firefox", title: "Chrome vs Firefox", category: "software" },
  ],
  sources: [
    { name: "Google Chrome", url: CHROME_HOME },
    { name: "Chrome Help: Show tabs vertically", url: CHROME_VERTICAL_TABS },
    { name: "Vivaldi: Workspaces", url: VIVALDI_WORKSPACES },
    { name: "Zen Browser", url: ZEN_HOME },
    { name: "Chrome Help: Auto browse in Chrome", url: CHROME_AI },
  ],
  resources: [
    {
      type: "external",
      label: "Google Chrome",
      url: CHROME_HOME,
      description: "Vertical tabs, tab groups, split view and Gemini in Chrome.",
    },
    {
      type: "external",
      label: "Chrome Help: Show tabs vertically",
      url: CHROME_VERTICAL_TABS,
      description: "Turn on vertical tabs with Show Tabs Vertically.",
    },
    {
      type: "external",
      label: "Vivaldi: Workspaces",
      url: VIVALDI_WORKSPACES,
      description: "Organize tabs and tab stacks into Workspaces and switch between them.",
    },
    {
      type: "external",
      label: "Zen Browser",
      url: ZEN_HOME,
      description: "Free and open source, with Workspaces and Split View; macOS, Windows and Linux.",
    },
    { type: "external", label: "Chrome Help: Auto browse in Chrome", url: CHROME_AI, description: "Gemini in Chrome; auto browse for Google AI Plus, Pro and Ultra subscribers in the US and India." },
  ],
  keyFact: "Arc shut down on December 22, 2026; Chrome now has vertical tabs, split view and Gemini, but no Spaces.",
  winnerReason: "Arc no longer works. Chrome for the simplest switch; Dia to keep Arc's Spaces.",
  metaTitle: "Arc vs Chrome: Arc Shut Down, Use Chrome?",
  metaDescription:
    "Arc stopped working on December 22, 2026. Chrome now has vertical tabs, split view and Gemini, but no Spaces. When Chrome is enough and when Dia is better.",
});
