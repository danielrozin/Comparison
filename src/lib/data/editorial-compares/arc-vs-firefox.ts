import {
  ARC_DATA,
  ARC_FAQ_DATA,
  ARC_FAQ_STILL_WORKS,
  ARC_GONE,
  ARC_MOBILE,
  ARC_TO_DIA,
  FIREFOX_FEATURES,
  FIREFOX_HOME,
  ZEN_HOME,
  buildArcRivalPage,
} from "./arc-shared";
import type { EditorialComparison } from "./types";

/**
 * Arc vs Firefox, rebuilt 27 December 2026 after Arc's shutdown (daily build 8).
 * The database page called Arc "freemium ($0-$15/month)" with a subscription
 * privacy model; Arc was free and has now shut down. Publish date kept from the
 * live page. Sources: see arc-shared.ts.
 */

const FIREFOX_162 = "https://www.firefox.com/en-US/firefox/162.0/releasenotes/";
const FIREFOX_SIDEBAR = "https://www.firefox.com/en-US/features/sidebar-browser/";
const SHORT_ANSWER = `Use Firefox. ${ARC_GONE} Firefox is free, made by a company that the nonprofit Mozilla Foundation owns, runs on Windows, Mac, Linux, Android and iPhone, and blocks ad trackers and fingerprinting. If you want something like Arc's Spaces on Firefox's engine, Zen is a free, open-source browser with Workspaces and Split View.`;

const ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Arc stopped working on Mac and Windows on December 22, 2026, and gets no security updates.
- Firefox is free and runs on Windows, macOS, Linux, Android and iOS.
- Firefox lists ad tracker blocking and fingerprint blocking among its main features.
- Zen is free and open source, with Workspaces and Split View, on macOS, Windows and Linux.
- Dia, from Arc's own team, can import Arc's Spaces, Favorites and pinned tabs.

## What happened to Arc

${ARC_GONE} ${ARC_DATA}

${ARC_MOBILE}

## Why Firefox

- **Free, with a nonprofit behind it**: the Mozilla Foundation owns the company that makes Firefox.
- **Every platform**: Windows, macOS, Linux, Android and iOS.
- **Import from Arc**: Mozilla says that since version 162, Firefox can bring over Arc's Spaces and Favorites as bookmarks, if Arc is still installed.
- **Vertical tabs**: right-click the toolbar and turn on vertical tabs to list your tabs down the side, as Arc did.
- **Tracking protection**: ad tracker blocking, fingerprint blocking, private browsing and a free password manager.

## If you miss Arc's layout

Zen keeps Firefox's privacy base and adds Workspaces and Split View. ${ARC_TO_DIA} The [Arc alternatives guide](/blog/arc-browser-alternatives) compares all of them.`;

export const ARC_VS_FIREFOX: EditorialComparison = buildArcRivalPage({
  slug: "arc-vs-firefox",
  title: "Arc vs Firefox",
  arcFirst: true,
  publishedAt: "2026-06-23T04:04:20.029Z",
  updatedAt: "2026-12-31T00:00:00Z",
  rival: {
    slug: "firefox",
    name: "Firefox",
    shortDesc: "Free browser from Mozilla, which a nonprofit foundation owns, on Windows, macOS, Linux, Android and iOS.",
    pros: [
      "Free, with a nonprofit behind it",
      "Windows, macOS, Linux, Android and iOS",
      "Ad tracker blocking and fingerprint blocking",
    ],
    cons: [
      "Tabs can go down the side, but there are no Spaces like Arc's",
      "Dropped support for Windows 8.1 and macOS 10.14 and older",
    ],
    bestFor: "Arc users who want a free, private browser on every device",
    platforms: "Windows, macOS, Linux, Android, iOS",
    price: "Free",
    ai: "Optional: a sidebar panel for a chatbot such as ChatGPT or Gemini",
    tabs: "Tab bar, or vertical tabs in the sidebar",
    blocking: "Ad tracker and fingerprint blocking",
  },
  shortAnswer: SHORT_ANSWER,
  verdict:
    "Use Firefox. Arc stopped working on Mac and Windows on December 22, 2026. Firefox is free, private and on every platform. If you want something like Arc's Spaces on Firefox's engine, try Zen; if you want your Arc Spaces moved over, try Dia.",
  analysis: ANALYSIS,
  faqs: [
    ARC_FAQ_STILL_WORKS,
    ARC_FAQ_DATA,
    {
      question: "Did Arc cost money?",
      answer:
        "No. The Browser Company said Arc for desktop and Arc Search for mobile were free. Arc has now shut down for Mac and Windows. Firefox is also free.",
    },
    {
      question: "Is there a Firefox-based browser that works like Arc?",
      answer:
        "Zen is the closest. It's free and open source, organizes tabs into Workspaces, has Split View, and runs on macOS, Windows and Linux.",
    },
    {
      question: "Which devices does Firefox run on?",
      answer:
        "Windows, macOS, Linux, Android and iOS. Mozilla no longer supports Windows 8.1 and older or macOS 10.14 and older, and points those users to Firefox ESR.",
    },
  ],
  related: [
    { slug: "arc-vs-dia", title: "Arc vs Dia", category: "software" },
    { slug: "chrome-vs-firefox", title: "Chrome vs Firefox", category: "software" },
    { slug: "brave-vs-arc", title: "Brave vs Arc", category: "software" },
  ],
  sources: [
    { name: "Firefox", url: FIREFOX_HOME },
    { name: "Firefox features", url: FIREFOX_FEATURES },
    { name: "Zen Browser", url: ZEN_HOME },
    { name: "Firefox: Sidebar browser", url: FIREFOX_SIDEBAR },
    { name: "Firefox 162 release notes", url: FIREFOX_162 },
  ],
  resources: [
    {
      type: "external",
      label: "Firefox",
      url: FIREFOX_HOME,
      description: "Free, backed by Mozilla; Windows, macOS, Linux, Android, iOS; no longer supports Windows 8.1 or macOS 10.14 and older.",
    },
    {
      type: "external",
      label: "Firefox features",
      url: FIREFOX_FEATURES,
      description: "Ad tracker blocking, fingerprint blocking, private browsing and a free password manager.",
    },
    {
      type: "external",
      label: "Zen Browser",
      url: ZEN_HOME,
      description: "Free and open source, with Workspaces and Split View; macOS, Windows and Linux.",
    },
    { type: "external", label: "Firefox: Sidebar browser", url: FIREFOX_SIDEBAR, description: "Vertical tabs and an AI chatbot panel in the sidebar." },
    { type: "external", label: "Firefox 162 release notes", url: FIREFOX_162, description: "Imports Arc's Spaces and Favorites as bookmarks." },
  ],
  keyFact: "Arc shut down on December 22, 2026; Firefox is free on Windows, macOS, Linux, Android and iOS.",
  winnerReason: "Arc no longer works. Firefox for a free, private browser; Zen for Arc-style Workspaces.",
  metaTitle: "Arc vs Firefox: Arc Shut Down, What Now?",
  metaDescription:
    "Arc stopped working on December 22, 2026. Firefox is free and private on every platform, and Zen adds Arc-style Workspaces. Which to switch to.",
});
