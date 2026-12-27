import {
  ARC_DATA,
  ARC_FAQ_DATA,
  ARC_FAQ_STILL_WORKS,
  ARC_GONE,
  ARC_MOBILE,
  ARC_TO_DIA,
  VIVALDI_AI_STANCE,
  VIVALDI_HOME,
  VIVALDI_VS_CHROME,
  VIVALDI_WORKSPACES,
  buildArcRivalPage,
} from "./arc-shared";
import type { EditorialComparison } from "./types";

/**
 * Arc vs Vivaldi, rebuilt 27 December 2026 after Arc's shutdown (daily build 8).
 * The database page called Arc invite-only with "built-in ChatGPT", and still
 * recommended it for AI. Arc has shut down. Publish date kept from the live page.
 * Sources: see arc-shared.ts.
 */

const SHORT_ANSWER = `Use Vivaldi if you liked organizing tabs in Arc. ${ARC_GONE} Vivaldi has Workspaces, tab stacks and side-by-side tab tiling, blocks ads and trackers, and runs on desktop, Android and iPhone. It has said it won't add an AI chatbot or page summaries; if you want AI built in, Dia from Arc's own team is the closer match.`;

const ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Arc stopped working on Mac and Windows on December 22, 2026, and gets no security updates.
- Vivaldi's Workspaces group tabs and tab stacks into separate views, close to Arc's Spaces.
- Tab tiling opens tabs side by side, like Arc's split view.
- Vivaldi has a built-in ad and tracker blocker, on desktop and mobile.
- Vivaldi said in August 2025 it won't add an LLM chatbot, summaries or form-filling suggestions.

## What happened to Arc

${ARC_GONE} ${ARC_DATA}

${ARC_MOBILE}

## Why Vivaldi suits Arc users

- **Workspaces**: keep work, personal and research tabs apart and switch between them.
- **Tab stacks and tiling**: group tabs into two-level stacks and view pages side by side.
- **Blocking built in**: ads and trackers, with no extension needed.
- **No AI in the way**: Vivaldi has said it won't build in a chatbot or summaries.

## If you want AI and Arc's own layout

${ARC_TO_DIA} See [Arc vs Dia](/compare/arc-vs-dia) and the [Arc alternatives guide](/blog/arc-browser-alternatives).`;

export const ARC_VS_VIVALDI: EditorialComparison = buildArcRivalPage({
  slug: "arc-vs-vivaldi",
  title: "Arc vs Vivaldi",
  arcFirst: true,
  publishedAt: "2026-06-24T05:42:06.137Z",
  updatedAt: "2026-12-27T00:00:00Z",
  rival: {
    slug: "vivaldi",
    name: "Vivaldi",
    shortDesc: "Customizable browser with Workspaces, tab stacks and tiling, on desktop, Android and iOS.",
    pros: [
      "Workspaces, tab stacks and tab tiling",
      "Built-in ad and tracker blocker",
      "Desktop, Android and iOS",
    ],
    cons: [
      "No built-in AI assistant, by choice",
      "Arc's own team points switchers to Dia, not Vivaldi",
    ],
    bestFor: "Arc users who liked Spaces and want no AI built in",
    platforms: "Desktop, Android, iOS",
    price: "No price listed; asks for donations",
    ai: "None, by choice",
    tabs: "Workspaces, tab stacks, tiling",
    blocking: "Built-in ad and tracker blocker",
  },
  shortAnswer: SHORT_ANSWER,
  verdict:
    "Use Vivaldi if Arc's Spaces were the point: Workspaces, tab stacks and tiling come closest, with ad blocking built in. Arc stopped working on December 22, 2026. If you want an AI assistant in the browser, pick Dia instead, since Vivaldi has said it won't add one.",
  analysis: ANALYSIS,
  faqs: [
    ARC_FAQ_STILL_WORKS,
    ARC_FAQ_DATA,
    {
      question: "Does Vivaldi have anything like Arc's Spaces?",
      answer:
        "Yes. Vivaldi's Workspaces sort tabs and tab stacks into separate views you switch between, and tab tiling shows pages side by side.",
    },
    {
      question: "Does Vivaldi have AI?",
      answer:
        "No. In August 2025 Vivaldi said it won't use an LLM to add a chatbot, a summarization tool or a form-filling suggestion engine.",
    },
    {
      question: "Can Vivaldi use Chrome extensions?",
      answer:
        "Yes. Vivaldi is built on Chromium and works with extensions from the Chrome Web Store, so most add-ons you used in Arc can come along.",
    },
  ],
  related: [
    { slug: "arc-vs-dia", title: "Arc vs Dia", category: "software" },
    { slug: "brave-vs-arc", title: "Brave vs Arc", category: "software" },
    { slug: "arc-vs-firefox", title: "Arc vs Firefox", category: "software" },
  ],
  sources: [
    { name: "Vivaldi", url: VIVALDI_HOME },
    { name: "Vivaldi: Workspaces", url: VIVALDI_WORKSPACES },
    { name: "Vivaldi blog: Vivaldi takes a stand, keep browsing human", url: VIVALDI_AI_STANCE },
    { name: "Vivaldi vs Chrome", url: VIVALDI_VS_CHROME },
  ],
  resources: [
    {
      type: "external",
      label: "Vivaldi",
      url: VIVALDI_HOME,
      description: "Desktop, Android and iOS; tab stacks, tab tiling and a built-in ad and tracker blocker.",
    },
    {
      type: "external",
      label: "Vivaldi: Workspaces",
      url: VIVALDI_WORKSPACES,
      description: "Organize tabs and tab stacks into Workspaces and switch between them.",
    },
    {
      type: "external",
      label: "Vivaldi blog: Vivaldi takes a stand, keep browsing human",
      url: VIVALDI_AI_STANCE,
      description: "August 28, 2025: no LLM chatbot, summaries or form-filling suggestions.",
    },
    {
      type: "external",
      label: "Vivaldi vs Chrome",
      url: VIVALDI_VS_CHROME,
      description: "Built on Chromium with Chrome Web Store extensions; Workspaces, tab stacks, tiling, ad blocker, sync with your own key.",
    },
  ],
  keyFact: "Arc shut down on December 22, 2026; Vivaldi has Workspaces, tab stacks and tiling, and no AI by choice.",
  winnerReason: "Arc no longer works. Vivaldi for Arc-style tab organizing without AI; Dia for AI.",
  metaTitle: "Arc vs Vivaldi: Arc Shut Down, What Now?",
  metaDescription:
    "Arc stopped working on December 22, 2026. Vivaldi's Workspaces, tab stacks and tiling come closest to Arc's Spaces, with no AI. When to pick Vivaldi or Dia.",
});
