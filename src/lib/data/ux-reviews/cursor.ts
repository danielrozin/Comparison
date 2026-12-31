import type { UxProfile } from "./types";

/**
 * Renamed: "Cursor becomes the Grok Build desktop app", "The core app experience is
 * unchanged" (grok.com/news/cursor-is-now-grok-build, 30 November 2026). The pages still
 * call it Cursor, so the name here shows both. cursor.com's help and docs now lead to
 * docs.grok.com.
 *
 * The brand page (cursor.com/brand, copy of 25 October 2026) offers logos, app icons and
 * avatars, and no product screens. So this uses our own drawing plus the maker's own video.
 * The video is from April 2026, before the new name and before the Agents Window was
 * rewritten, and the caption says so.
 *
 * Plan names and prices are those of The X Subscription, which new customers buy. The older
 * Cursor plans (Pro $20 and others) go on for people who already have them.
 */
export const CURSOR_UX: UxProfile = {
  slug: "cursor",
  name: "Cursor (now Grok Build)",
  feel: "Two ways to work: a code editor with AI built in, and a separate window for handing tasks to AI agents.",
  media: {
    kind: "drawing-video",
    drawing: "agents-window",
    youtubeId: "UxbULt_hCdA",
    videoTitle: "Introducing Cursor 3",
    alt: "Simple drawing of a coding app with a list of projects on the left, a conversation with an AI agent in the middle and the changed files on the right",
    caption:
      "Our drawing of the Agents Window. Press play for the maker's own video from April 2026, when the app was still called Cursor. The window has been rebuilt since.",
    credit: { name: "Video: Cursor on YouTube", url: "https://www.youtube.com/watch?v=UxbULt_hCdA" },
  },
  notes: {
    setup: {
      text: "Cursor was renamed Grok Build on November 30, 2026. Download the desktop app for Mac, Windows or Linux, sign in and open a project folder. It can bring over your settings, shortcuts and extensions from VS Code.",
      sources: ["rename", "install", "vscode"],
    },
    learning: {
      text: "There are two windows. The editor is a classic code editor, where the Tab key accepts a suggestion. The Agents Window is for running AI agents and checking their changes. For bigger work, Plan Mode drafts a plan and waits for your approval.",
      sources: ["agentsWindow", "tab", "quickstart"],
    },
    daily: {
      text: "You describe a change, the agent makes it, and you review what changed. The free plan has limited usage and only the maker's own AI models. Claude, GPT and Gemini need the Premium plan ($30 a month) or higher, and are paid for with prepaid credit.",
      sources: ["quickstart", "pricing", "models"],
    },
    phone: {
      text: "iPhone, iPad and Android, where the app is in beta. You can start agents, follow them, and review and merge their work. Agents in the cloud need Premium or higher, or an older paid Cursor plan. The app has no code editor.",
      sources: ["ios", "android"],
    },
    accessibility: {
      text: "We found no public accessibility report or WCAG statement in its documentation. You can change the theme and the text size of the editor and the terminal, and set your own keyboard shortcuts.",
      sources: ["themes", "shortcuts"],
    },
  },
  sources: {
    rename: { name: "Grok: Cursor is now Grok Build", url: "https://grok.com/news/cursor-is-now-grok-build" },
    install: {
      name: "Grok Build Docs: Download and install",
      url: "https://docs.grok.com/build/agents-window/help/getting-started/install",
    },
    vscode: {
      name: "Grok Build Docs: Migrate from VS Code",
      url: "https://docs.grok.com/build/agents-window/help/getting-started/migrate-vscode",
    },
    agentsWindow: {
      name: "Grok Build Docs: Agents Window",
      url: "https://docs.grok.com/build/agents-window/agent/agents-window",
    },
    tab: {
      name: "Grok Build Docs: Tab completion",
      url: "https://docs.grok.com/build/agents-window/help/ai-features/tab",
    },
    quickstart: {
      name: "Grok Build Docs: Quickstart",
      url: "https://docs.grok.com/build/agents-window/get-started/quickstart",
    },
    pricing: {
      name: "Grok Build Docs: Pricing and plans",
      url: "https://docs.grok.com/build/agents-window/help/account-and-billing/pricing",
    },
    models: {
      name: "Grok Build Docs: Models and pricing",
      url: "https://docs.grok.com/build/agents-window/models-and-pricing",
    },
    ios: {
      name: "Grok Build Docs: iOS app",
      url: "https://docs.grok.com/build/agents-window/help/ai-features/mobile-app",
    },
    android: {
      name: "Grok Build Docs: Android app",
      url: "https://docs.grok.com/build/agents-window/help/ai-features/android-app",
    },
    themes: {
      name: "Grok Build Docs: Themes and appearance",
      url: "https://docs.grok.com/build/agents-window/help/customization/themes",
    },
    shortcuts: {
      name: "Grok Build Docs: Keyboard shortcuts",
      url: "https://docs.grok.com/build/agents-window/reference/keyboard-shortcuts",
    },
  },
  checkedOn: "2026-12-30",
};
