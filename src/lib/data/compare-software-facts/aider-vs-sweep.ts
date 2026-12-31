// Aider vs Sweep (/compare/aider-vs-sweep), checked Dec 31, 2026.
//
// The page compared Aider with what Sweep used to be: a GitHub bot that turned
// issues into pull requests. Sweep's code page on GitHub says "We're now building an AI
// coding assistant for JetBrains", and its website and guide don't mention the bot any more.
// (An old GitHub app page for the bot can still be read; its copy has no date.) The page also named 2024 models as current, gave
// setup minutes and a "$50+" price with no source, and called the two complementary.
// Sweep's own pages have no notice of an end, and we could not confirm that new
// customers can still buy the JetBrains plugin, so the page says to check first.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const AIDER_HOME = "https://aider.chat/";
const AIDER_INSTALL = "https://aider.chat/docs/install.html";
const AIDER_MODELS = "https://aider.chat/docs/llms.html";
const AIDER_REPO_MAP = "https://aider.chat/docs/repomap.html";
const AIDER_USAGE = "https://aider.chat/docs/usage.html";
const AIDER_EDITOR = "https://aider.chat/docs/usage/watch.html";
const AIDER_CODE = "https://github.com/aider-ai/aider";
const AIDER_RELEASES = "https://pypi.org/project/aider-chat";
const SWEEP_GUIDE = "https://docs.sweep.dev/";
const SWEEP_README = "https://github.com/SweepAI/sweep";
const SWEEP_SITE = "https://sweep.dev/";
const SWEEP_PLUGIN = "https://plugins.jetbrains.com/plugin/26860";
const SWEEP_DOCS = "https://docs.sweep.dev/jetbrains";

export const AIDER_VS_SWEEP: Record<string, CompareContentOverride> = {
  "aider-vs-sweep": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaTitle: "Aider vs Sweep 2026: Sweep Moved to JetBrains Editors",
    metaDescription:
      "Sweep moved on from its GitHub bot to an assistant for JetBrains editors. How that compares with Aider, a free assistant for the terminal.",
    shortAnswer:
      "Sweep is no longer the GitHub bot that turned issues into pull requests. Its maker moved on to an AI coding assistant for editors, mainly those from JetBrains, and we couldn't confirm that it still takes new customers. Aider is still offered: it is a free, open source assistant that you run in a terminal, with your own key for an AI model or a model on your own computer. Its latest release is from February 2026.",
    verdict:
      "Choose Aider if you want an assistant you can start using today: it is free and open source, and works in any git repository, whatever editor you use. Look at Sweep only if you work in a JetBrains editor such as IntelliJ or PyCharm, and check first that its plugin still takes new customers, because we couldn't confirm that in December 2026. If you came for a bot that turns GitHub issues into pull requests, Sweep's website and guide no longer offer that, and Aider works with you in the terminal instead.",
    quickAnswerTldr:
      "Sweep is no longer the GitHub bot that turned issues into pull requests. It became an assistant for JetBrains editors. Aider is still free and works in the terminal, in any git repository.",
    quickAnswerKeyFact:
      "Sweep's page on GitHub says: \"We're now building an AI coding assistant for JetBrains.\" Aider's latest release is 0.86.2, from February 12, 2026.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason:
      "It depends on where you work: Aider in a terminal with any editor, Sweep inside a JetBrains editor, if its plugin still takes new customers.",

    keyDifferences: {
      "Primary Interface": {
        label: "What It Is Today",
        entityAValue: "An open source assistant in the terminal",
        entityBValue: "An assistant for JetBrains editors, no longer a GitHub bot",
        winner: "tie",
      },
      "AI Model Support": {
        entityAValue: "Many cloud models with your own key, and models on your own computer",
        entityBValue: "Its own models, according to its website",
        winner: "a",
      },
      "Deployment Method": {
        label: "How You Install It",
        entityAValue: "A command in the terminal, then a key for an AI model",
        entityBValue: "A plugin from the JetBrains marketplace, then a Sweep account",
        winner: "tie",
      },
      "Code Context Window": {
        label: "What It Knows About Your Code",
        entityAValue: "The files you add, plus a map of the whole git repository",
        entityBValue: "It works on the project open in your editor",
        winner: "tie",
      },
      "Workflow Type": {
        entityAValue: "You ask, it edits the files and saves the change in git",
        entityBValue: "An agent and code completion in the editor, instead of pull requests from issues",
        winner: "tie",
      },
      "Learning Curve": {
        entityAValue: "You need to know the terminal and git",
        entityBValue: "Familiar if you already use a JetBrains editor",
        winner: "b",
      },
      "Best For Code Changes": {
        label: "Best For",
        entityAValue: "Developers who like the terminal, with any editor",
        entityBValue: "Developers who already work in a JetBrains editor",
        winner: "tie",
      },
    },

    keepAttributeSlugs: [
      "supported-ai-models",
      "required-platform",
      "code-privacy-local-execution-",
      "github-integration-depth",
      "cost-for-individuals",
    ],
    attributeNames: {
      "github-integration-depth": "Works With Git and GitHub",
    },
    attributeUnits: {
      "supported-ai-models": null,
      "required-platform": null,
      "code-privacy-local-execution-": null,
      "github-integration-depth": null,
      "cost-for-individuals": null,
    },
    attributes: {
      "supported-ai-models": {
        Aider: {
          valueText: "Models from Anthropic, OpenAI, Google and others by key, or local ones through Ollama",
          valueNumber: null,
          winner: true,
        },
        Sweep: { valueText: "Its own models, according to its website", valueNumber: null, winner: false },
      },
      "required-platform": {
        Aider: { valueText: "A terminal and a git repository, with any editor", valueNumber: null, winner: true },
        Sweep: { valueText: "Its plugin for JetBrains editors, such as IntelliJ, PyCharm or WebStorm", valueNumber: null, winner: false },
      },
      "code-privacy-local-execution-": {
        Aider: { valueText: "Yes, if you use a model on your own computer", valueNumber: null, winner: true },
        Sweep: { valueText: "Not offered on its website, which says no code is kept by third parties", valueNumber: null, winner: false },
      },
      "github-integration-depth": {
        Aider: { valueText: "Works in your git repository and saves each change as a commit", valueNumber: null, winner: true },
        Sweep: { valueText: "Its website and guide no longer mention the GitHub bot", valueNumber: null, winner: false },
      },
      "cost-for-individuals": {
        Aider: { valueText: "Free and open source; you pay the AI company for a cloud model", valueNumber: null, winner: true },
        Sweep: { valueText: "Free to try, then paid; we couldn't confirm what is still sold", valueNumber: null, winner: false },
      },
    },

    entityText: {
      Aider: {
        shortDesc: "Free, open source AI assistant that edits code from the terminal and saves each change in git.",
        bestFor: "Developers who like the terminal, use any editor and want to choose the AI model themselves",
      },
      Sweep: {
        shortDesc: "Once a GitHub bot that wrote pull requests, now an AI coding assistant for JetBrains editors.",
        bestFor: "Developers who already work in a JetBrains editor, once they have checked that the plugin is still sold",
      },
    },
    prosCons: {
      Aider: {
        "Supports multiple AI models including Claude 3.5 Sonnet, GPT-4o, and local models like Llama":
          "You choose the AI model: many cloud models by key, or one on your own computer through Ollama",
        "Git-aware context management with full repository file selection and diff visualization":
          "Sends the model a short map of your whole git repository with each request",
        "Real-time interactive coding with immediate feedback and iterative refinement":
          "Saves every change in git, and the /undo command takes the last one back",
        "Operates locally without sending code to external servers (option for privacy)":
          "With a model on your own computer, your code doesn't have to go to an AI company",
        "Free and open-source under Apache 2.0 license": "Free and open source, under the Apache 2.0 license",
        "Requires command-line proficiency and git workflow knowledge": "You need to know your way around the terminal and git",
        "Steeper onboarding for developers unfamiliar with terminal-based tools":
          "Releases have slowed down: the latest is from February 2026, six months after the one before it",
      },
      Sweep: {
        "One-click GitHub App installation with zero local setup required":
          "Installs from the plugin settings of a JetBrains editor",
        "Automatic PR generation triggered by issues, comments, or CI failures":
          "Works inside the editor, so you don't switch to a terminal",
        "Asynchronous workflow integrates seamlessly into existing team processes":
          "Its guide lists 11 JetBrains products, from IntelliJ and PyCharm to Android Studio and Rider",
        "Claude 3.5 Sonnet and GPT-4o backed analysis of issues and codebase":
          "You sign in with a Sweep account, so you don't need a key for an AI model",
        "Human-in-the-loop review: all changes require approval before merging":
          "The code of the old GitHub bot can still be read on GitHub",
        "Limited to GitHub platform (no GitLab, Bitbucket, or on-premise git support)":
          "No longer offers pull requests from GitHub issues on its website or in its guide",
        "Reduced contextual awareness compared to full repository inspection tools":
          "We couldn't confirm in December 2026 that the plugin still takes new customers",
      },
    },

    fanoutFaqs: [
      {
        question: "What happened to Sweep's GitHub bot?",
        answer:
          "Its maker moved on to another product. Sweep's page on GitHub says \"We're now building an AI coding assistant for JetBrains\", and its website and guide describe only that. You may still find old pages about the bot, but we found nothing recent from Sweep that offers it.",
      },
      {
        question: "Is Aider still maintained?",
        answer:
          "Aider is still offered, and we found no notice of an end on its website or code page. Its releases have slowed down, though: the latest is 0.86.2, from February 12, 2026, and the one before it came out in August 2025.",
      },
    ],
    faqAnswers: {
      "Can Aider and Sweep be used together?":
        "They don't depend on each other, so a developer with a JetBrains editor could use Sweep in the editor and Aider in a terminal on the same project. Aider works in any git repository and saves its changes as commits. Check first that Sweep's plugin still takes new customers.",
      "Does Sweep work with self-hosted GitHub or GitLab?":
        "Not any more, as far as its website and guide show: that was Sweep's GitHub bot, and they no longer mention it. Sweep is now a plugin for your editor, so it works on the code you have open there. Aider works in a git repository on your own computer, so it doesn't matter where the repository is hosted.",
      "What's the cost difference between Aider and Sweep?":
        "Aider is free and open source. With a cloud model you pay the AI company for what you use, and a model on your own computer has no such charge. Sweep's assistant for JetBrains is a paid product, and we couldn't confirm in December 2026 which plans are still sold.",
      "Can Aider work offline or with private code?":
        "Yes. Aider can use a model that runs on your own computer, for example through Ollama, so your code doesn't have to go to an AI company. With a cloud model, the files you add and a map of the repository are sent to that company.",
      "Which tool is better for large refactors?":
        "Aider is the safer choice today, because it is still offered to everyone. It gives the model a map of the whole repository, has an architect mode for planning a change before making it, and saves each step in git, so you can take one back.",
    },

    sources: [
      { claim: "Sweep: \"We're now building an AI coding assistant for JetBrains\", on its code page (October 2026)", url: SWEEP_README },
      { claim: "Sweep: an assistant for editors, with the full version for JetBrains", url: SWEEP_GUIDE },
      { claim: "Sweep: installed as a JetBrains plugin with a Sweep account, and the editors it works in", url: SWEEP_DOCS },
      { claim: "Sweep: its own models, an agent and code completion, free to try, no code kept by third parties", url: SWEEP_SITE },
      { claim: "Sweep: a paid plugin in the JetBrains marketplace", url: SWEEP_PLUGIN },
      { claim: "Aider: a free assistant that you run in the terminal", url: AIDER_HOME },
      { claim: "Aider: installed with a command", url: AIDER_INSTALL },
      { claim: "Aider: cloud models by key, and local models through Ollama", url: AIDER_MODELS },
      { claim: "Aider: a map of your whole git repository", url: AIDER_REPO_MAP },
      { claim: "Aider: every change is saved in git, and /undo", url: AIDER_USAGE },
      { claim: "Aider: architect mode", url: "https://aider.chat/docs/usage/modes.html" },
      { claim: "Aider: works beside your own editor", url: AIDER_EDITOR },
      { claim: "Aider: open source, Apache 2.0", url: AIDER_CODE },
      { claim: "Aider: release 0.86.2 on February 12, 2026, after 0.86.1 in August 2025", url: AIDER_RELEASES },
    ],
    retiredClaims: [
      "Claude 3.5 Sonnet",
      "GPT-4o",
      "$50+",
      "$50/month",
      "5-10 minutes",
      "<2 minutes",
      "zero-friction",
      "4+ AI models",
      "GitHub-only",
      "asynchronous automated PR generation",
    ],
  },
};
