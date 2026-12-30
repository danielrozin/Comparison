import {
  ARC_DATA,
  ARC_FAQ_DATA,
  ARC_FAQ_STILL_WORKS,
  ARC_GONE,
  ARC_MOBILE,
  ARC_TO_DIA,
  DIA_HOME,
  DIA_RELEASE_NOTES,
  VIVALDI_AI_STANCE,
  ZEN_HOME,
  buildArcRivalPage,
} from "./arc-shared";
import type { EditorialComparison } from "./types";

/**
 * Arc vs Dia, opened 27 December 2026 (daily build 8), five days after Arc shut down.
 * Dia is The Browser Company's own replacement for Arc. No Semrush units were left
 * on 27 December, so demand is not measured yet. Sources: see arc-shared.ts.
 */

const PUBLISHED = "2026-12-27T00:00:00Z";

const SHORT_ANSWER = `Move to Dia if you liked Arc. ${ARC_GONE} Dia is the new browser from the same team, free to download for Mac and Windows, and its setup can import your Arc Spaces, Favorites, pinned tabs and folders while Arc is still on your computer. Dia is built around AI; if you don't want that, Vivaldi or Zen keep the tab organizing without it.`;

const ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Arc stopped working on Mac and Windows on December 22, 2026.
- The Browser Company says Dia replaces Arc.
- Dia is a free download for macOS and Windows.
- Dia can import Arc's Spaces, Favorites, pinned tabs and folders, but only while Arc is still installed.
- Dia's December 15, 2026 release added custom Splits, Autopilot and scheduled routines.

## What happened to Arc

${ARC_GONE} ${ARC_DATA}

${ARC_MOBILE}

## Moving from Arc to Dia

${ARC_TO_DIA} So keep Arc installed until you've run Dia's setup and seen that your Spaces came across.

## What Dia adds

- **Chat that reads your tabs**: Dia gathers the documents, threads and transcripts you have open so its answers fit what you're working on.
- **Splits**: put pages, chats and notes side by side, name them and give them themes.
- **Autopilot**: Dia can fill forms, click through pages and move around the web for you.
- **Scheduled routines**: recurring tasks that use the apps you connect.
- **Dia for Work**: adds single sign-on and admin tools for companies.

## If you don't want AI in your browser

Vivaldi has Workspaces, tab stacks and tiling and has said it won't add a chatbot. Zen is free and open source, with Workspaces and Split View. See [Arc vs Vivaldi](/compare/arc-vs-vivaldi) and the [Arc alternatives guide](/blog/arc-browser-alternatives).`;

export const ARC_VS_DIA: EditorialComparison = buildArcRivalPage({
  slug: "arc-vs-dia",
  title: "Arc vs Dia",
  arcFirst: true,
  publishedAt: PUBLISHED,
  updatedAt: PUBLISHED,
  rival: {
    slug: "dia",
    name: "Dia",
    shortDesc: "AI browser from The Browser Company, the team that built Arc; free for macOS and Windows.",
    pros: [
      "Made by Arc's own team, who call it Arc's replacement",
      "Imports Arc's Spaces, Favorites and pinned tabs",
      "Free download for macOS and Windows",
    ],
    cons: [
      "Built around AI, which not every Arc user wants",
      "Arc import only works while Arc is still installed",
    ],
    bestFor: "Arc users who want their Spaces and pinned tabs to carry over",
    platforms: "macOS, Windows",
    price: "Free download",
    ai: "Chat, Autopilot and routines built in",
    tabs: "Splits and named tab groups",
    blocking: "None listed by The Browser Company",
  },
  shortAnswer: SHORT_ANSWER,
  verdict:
    "Move to Dia. Arc stopped working on December 22, 2026, and Dia is its official replacement from the same team, with an import for Arc's Spaces and pinned tabs. Skip Dia only if you want no AI in your browser; then pick Vivaldi or Zen.",
  analysis: ANALYSIS,
  faqs: [
    ARC_FAQ_STILL_WORKS,
    ARC_FAQ_DATA,
    {
      question: "Is Dia free?",
      answer: "Yes, Dia is a free download for macOS and Windows. Dia for Work adds single sign-on and admin tools for companies.",
    },
    {
      question: "Is Dia made by the same company as Arc?",
      answer:
        "Yes. The Browser Company built Arc and now makes Dia. Its farewell message for Arc says Dia replaces Arc and calls it the new browser from the team that built Arc.",
    },
    {
      question: "Can I use Dia without its AI features?",
      answer:
        "Dia is built around its AI chat, Autopilot and routines. If you want a browser with no AI built in, Vivaldi has said it won't add a chatbot or summaries.",
    },
  ],
  related: [
    { slug: "arc-vs-vivaldi", title: "Arc vs Vivaldi", category: "software" },
    { slug: "arc-vs-google-chrome", title: "Arc vs Google Chrome", category: "software" },
    { slug: "brave-vs-arc", title: "Brave vs Arc", category: "software" },
  ],
  sources: [
    { name: "Dia", url: DIA_HOME },
    { name: "Dia release notes", url: DIA_RELEASE_NOTES },
    { name: "Vivaldi blog: Vivaldi takes a stand, keep browsing human", url: VIVALDI_AI_STANCE },
    { name: "Zen Browser", url: ZEN_HOME },
  ],
  resources: [
    {
      type: "external",
      label: "Dia",
      url: DIA_HOME,
      description: "Free download for macOS and Windows; Dia for Work adds single sign-on and admin tools.",
    },
    {
      type: "external",
      label: "Dia release notes",
      url: DIA_RELEASE_NOTES,
      description: "December 15, 2026: custom Splits, notes in Splits, Autopilot and scheduled routines.",
    },
    {
      type: "external",
      label: "Vivaldi blog: Vivaldi takes a stand, keep browsing human",
      url: VIVALDI_AI_STANCE,
      description: "August 28, 2025: no LLM chatbot, summaries or form-filling suggestions.",
    },
    {
      type: "external",
      label: "Zen Browser",
      url: ZEN_HOME,
      description: "Free and open source, with Workspaces and Split View; macOS, Windows and Linux.",
    },
  ],
  keyFact: "Arc shut down on December 22, 2026; Dia, from the same team, is free for macOS and Windows and imports Arc's Spaces.",
  winnerReason: "Arc no longer works. Dia to keep your Spaces; Vivaldi or Zen for no AI.",
  metaTitle: "Arc vs Dia: Moving From Arc to Dia",
  metaDescription:
    "Arc shut down on December 22, 2026. Dia, from the same team, is free for Mac and Windows and imports your Spaces. How to move, and what to pick without AI.",
});
