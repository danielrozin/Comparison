import type { UxProfile } from "./types";

/**
 * We found no page where Anthropic offers pictures of the Claude app for
 * publication, so this uses our own drawing plus Anthropic's own video. The notes
 * are about the Claude chat app, not Claude Code.
 *
 * The help pages came without a copy date. Anthropic's trust center page came
 * back without its list of documents, and the accessibility note says so.
 */
export const CLAUDE_UX: UxProfile = {
  slug: "claude",
  aliases: ["claude-by-anthropic"],
  name: "Claude",
  feel: "A conversation with a window beside it: you ask in the chat, and longer results open next to it.",
  media: {
    kind: "drawing-video",
    drawing: "assistant-chat-and-document",
    youtubeId: "iSn77jvjojA",
    videoTitle: "Turn ideas into interactive artifacts",
    alt: "Simple drawing of a chat assistant with the conversation and message box on the left, and a finished document open in its own window on the right",
    caption:
      "Our drawing of the layout. Press play for Anthropic's own video about artifacts, from June 2025. The app may look different now.",
    credit: { name: "Video: Anthropic on YouTube", url: "https://www.youtube.com/watch?v=iSn77jvjojA" },
  },
  notes: {
    setup: {
      text: "Log in with Google, a link sent to your email or, on the web and iPhone, Apple. Every new user has to confirm a phone number by text message. Then type a request, and attach documents if Claude needs them.",
      sources: ["login", "phoneNumber", "getStarted"],
    },
    learning: {
      text: "A plus menu holds extras such as web search, connectors to other services and, on paid plans, research. When Claude makes something you'd show to someone, such as a document, it opens as an artifact in its own window beside the chat.",
      sources: ["getStarted", "artifacts"],
    },
    daily: {
      text: "Claude can search the web, with links to its sources, and make Word, Excel, PowerPoint and PDF files in the chat. The free plan limits how much you use it in each five-hour window and each week.",
      sources: ["webSearch", "files", "pricing"],
    },
    phone: {
      text: "iPhone and Android. You can chat, make files and artifacts, and talk in voice mode, which needs iOS 18 or Android 8 or later. To change who can see an artifact, you use the website or the computer app.",
      sources: ["voice", "files", "artifacts"],
    },
    accessibility: {
      text: "We found no public accessibility report for the chat app in Anthropic's help pages. Its trust center opened for us without its list of documents, so we can't rule out that it holds one.",
      sources: ["trust"],
    },
  },
  sources: {
    login: {
      name: "Claude Help Center: Log in to your Claude account",
      url: "https://support.claude.com/en/articles/13189465-log-in-to-your-claude-account",
    },
    phoneNumber: {
      name: "Claude Help Center: Verify your phone number",
      url: "https://support.claude.com/en/articles/8287232-verify-your-phone-number",
    },
    getStarted: {
      name: "Claude Academy: Getting started with Claude",
      url: "https://academy.claude.com/tutorials/getting-started-with-claude",
    },
    artifacts: {
      name: "Claude Help Center: What are artifacts?",
      url: "https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them",
    },
    webSearch: {
      name: "Claude Help Center: Enable and use web search",
      url: "https://support.claude.com/en/articles/10684626-enable-and-use-web-search",
    },
    files: {
      name: "Claude Help Center: Create and edit files",
      url: "https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude",
    },
    pricing: { name: "Claude: Plans and pricing", url: "https://claude.com/pricing" },
    voice: {
      name: "Claude Help Center: Use voice mode",
      url: "https://support.claude.com/en/articles/11101966-use-voice-mode",
    },
    trust: { name: "Anthropic: Trust center", url: "https://trust.anthropic.com/" },
  },
  checkedOn: "2026-11-24",
};
