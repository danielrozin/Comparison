import type { UxProfile } from "./types";

/**
 * We found no Anthropic page that clears pictures of Claude Code for publication. So this
 * uses our own drawing plus Anthropic's own video, read on YouTube (channel "Anthropic",
 * February 24, 2025). It shows the first public version, in the terminal.
 *
 * Anthropic's trust center (trust.anthropic.com/resources) opened without its list of
 * documents, so the accessibility note says that we couldn't read it.
 */
export const CLAUDE_CODE_UX: UxProfile = {
  slug: "claude-code",
  name: "Claude Code",
  feel: "A conversation in the terminal: you describe a task in plain words, and it works through your files.",
  media: {
    kind: "drawing-video",
    drawing: "terminal-agent",
    youtubeId: "AJpK3YTTKZ4",
    videoTitle: "Introducing Claude Code",
    alt: "Simple drawing of a terminal window with a written task, a list of steps the AI took, a few changed lines of code and a line at the bottom for the next message",
    caption:
      "Our drawing of the terminal version. Press play for Anthropic's own video from February 2025, when the tool first came out. It looks different now.",
    credit: { name: "Video: Anthropic on YouTube", url: "https://www.youtube.com/watch?v=AJpK3YTTKZ4" },
  },
  notes: {
    setup: {
      text: "Paste an install command into a terminal, start Claude Code in your project's folder and log in with a paid Claude plan or a pay-by-use account. If you'd rather not use a terminal, there is a desktop app, a web version, and an extension for VS Code and JetBrains IDEs.",
      sources: ["quickstart", "overview"],
    },
    learning: {
      text: "You write what you want, and it finds the files itself. Permission modes decide what it may do without asking, and Shift+Tab switches between them. In current versions, new sessions in the terminal and VS Code start in Auto mode, where a background check reviews most actions and blocks risky ones instead of asking you.",
      sources: ["quickstart", "howItWorks"],
    },
    daily: {
      text: "It reads files, makes changes, runs commands and checks the results, and you can interrupt or correct it at any point. The free Claude plan doesn't include it. The Pro and Max plans have usage limits for every five hours and every week.",
      sources: ["howItWorks", "pricing"],
    },
    phone: {
      text: "In the Claude app for iPhone and Android you can start tasks in the cloud, follow them and answer questions. You can also steer a session on your own computer, which has to stay on. Both need a Claude plan, not a pay-by-use account. Some commands don't work from the phone.",
      sources: ["mobile"],
    },
    accessibility: {
      text: "A screen reader mode, which you turn on yourself, prints plain labeled text. There are also settings for less motion and for colorblind-friendly colors. We found no public accessibility report, though we couldn't read the document list in Anthropic's trust center.",
      sources: ["accessibility"],
    },
  },
  sources: {
    quickstart: { name: "Claude Code Docs: Quickstart", url: "https://code.claude.com/docs/en/quickstart" },
    overview: { name: "Claude Code Docs: Overview", url: "https://code.claude.com/docs/en/overview" },
    howItWorks: {
      name: "Claude Code Docs: How Claude Code works",
      url: "https://code.claude.com/docs/en/how-claude-code-works",
    },
    pricing: { name: "Claude: Pricing", url: "https://claude.com/pricing" },
    mobile: { name: "Claude Code Docs: Claude Code on mobile", url: "https://code.claude.com/docs/en/mobile" },
    accessibility: {
      name: "Claude Code Docs: Use Claude Code with a screen reader",
      url: "https://code.claude.com/docs/en/accessibility",
    },
  },
  checkedOn: "2026-12-31",
};
