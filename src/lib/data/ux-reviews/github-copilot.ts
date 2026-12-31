import type { UxProfile } from "./types";

/**
 * We found no GitHub page that clears pictures of Copilot for publication. So this uses our
 * own drawing plus GitHub's own video, read on YouTube (channel "GitHub", March 3, 2025).
 *
 * The accessibility report is the one for Copilot Chat in Visual Studio Code: 54 criteria
 * "Supports", one "Partially Supports" (4.1.2), "last updated on September 8, 2026".
 */
export const GITHUB_COPILOT_UX: UxProfile = {
  slug: "github-copilot",
  name: "GitHub Copilot",
  feel: "An add-on: you keep the editor you know, and get suggestions, a chat and an AI agent inside it.",
  media: {
    kind: "drawing-video",
    drawing: "editor-and-chat",
    youtubeId: "n0NlxUyA7FI",
    videoTitle: "Getting started with GitHub Copilot | Tutorial",
    alt: "Simple drawing of a code editor with a suggested line in grey text and a chat panel beside the code",
    caption:
      "Our drawing of the layout in a code editor. Press play for GitHub's own tutorial from March 2025. Some buttons may look different now.",
    credit: { name: "Video: GitHub on YouTube", url: "https://www.youtube.com/watch?v=n0NlxUyA7FI" },
  },
  notes: {
    setup: {
      text: "You need a Copilot plan, and one is free. VS Code installs the extension by itself when you first set Copilot up. In JetBrains IDEs, Eclipse, Xcode and Vim you install it yourself. Then you sign in to GitHub.",
      sources: ["install", "quickstart"],
    },
    learning: {
      text: "As you type, Copilot suggests code in grey text, and the Tab key accepts it. You can also ask questions in a chat. In agent mode, which most supported editors have, you describe a task and Copilot decides which files to change.",
      sources: ["quickstart"],
    },
    daily: {
      text: "You work in your usual editor. In agent mode you review the changes, and by default you approve commands before they run. The free plan has up to 2,000 completions a month and an allowance of AI credits.",
      sources: ["agentMode", "plans"],
    },
    phone: {
      text: "Copilot is part of the GitHub app for iPhone and Android. You can ask about your code there. You can also start an agent in the cloud, give it an issue to work on and follow its progress. GitHub's pages disagree on whether the free plan includes this.",
      sources: ["mobileUpdate", "mobileChat", "mobileAgent"],
    },
    accessibility: {
      text: "GitHub publishes accessibility reports. The one for Copilot Chat in VS Code, updated in September 2026, uses WCAG 2.2 AA. It marks one requirement as partly met and the others as met.",
      sources: ["accessibility"],
    },
  },
  sources: {
    install: {
      name: "GitHub Docs: Installing the GitHub Copilot extension",
      url: "https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/set-up-copilot/install-copilot-extension",
    },
    quickstart: {
      name: "GitHub Docs: Quickstart for Copilot in your IDE",
      url: "https://docs.github.com/en/copilot/get-started/quickstart-for-using-github-copilot-in-your-ide",
    },
    agentMode: {
      name: "GitHub Docs: Using agent mode in your IDE",
      url: "https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/use-copilot-agents/use-agent-mode",
    },
    plans: { name: "GitHub Docs: Plans for GitHub Copilot", url: "https://docs.github.com/en/copilot/get-started/plans" },
    mobileUpdate: {
      name: "GitHub Changelog: Copilot tab in GitHub Mobile",
      url: "https://github.blog/changelog/2026-04-01-github-mobile-stay-in-flow-with-a-refreshed-copilot-tab-and-native-session-logs/",
    },
    mobileChat: {
      name: "GitHub Docs: Asking Copilot questions in GitHub Mobile",
      url: "https://docs.github.com/en/copilot/github-copilot-chat/using-github-copilot-chat-in-github-mobile",
    },
    mobileAgent: {
      name: "GitHub Docs: Using Copilot in the cloud on GitHub Mobile",
      url: "https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/use-cloud-agent-on-mobile",
    },
    accessibility: {
      name: "GitHub: Accessibility report for Copilot Chat in VS Code",
      url: "https://accessibility.github.com/conformance/copilot-chat-vs-code/",
    },
  },
  checkedOn: "2026-10-07",
};
