// Cursor vs GitHub Copilot (/compare/cursor-vs-copilot), checked Dec 31, 2026.
//
// Cursor was renamed Grok Build on November 30, 2026, and its plans changed: new customers
// buy The X Subscription (Plus $8, Premium $30, Super $100, Ultra $200), not Cursor Pro at $20
// or Teams at $40. Claude, GPT and Gemini are no longer part of the plan price there. The maker
// says it stores no embeddings of your code for search, which the page gave as Cursor's main
// strength. Trial lengths, setup minutes and quality scores had no source.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

export const CURSOR_VS_COPILOT: Record<string, CompareContentOverride> = {
  "cursor-vs-copilot": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaDescription:
      "Cursor is now called Grok Build and has new plans. Compare it with GitHub Copilot on price, editors, AI models, agents and work on GitHub.",
    shortAnswer:
      "Cursor was renamed Grok Build on November 30, 2026. It is its own code editor with AI built in, while GitHub Copilot adds AI to the editor you already use. Both have a free plan. Copilot Pro costs $10 a month. Grok Build starts at $8 a month for Plus, but agents in the cloud and AI models from other companies need Premium at $30 a month. The old Cursor Pro plan is no longer sold to new customers.",
    verdict:
      "Choose Cursor, now Grok Build, if you want an editor built around AI agents and are ready to move to a new app. Choose GitHub Copilot if you want to stay in VS Code, Visual Studio, a JetBrains IDE or another editor it supports, or if your team works on GitHub, where Copilot can take on an issue and open a pull request. If you are learning to code, both have a free plan, and verified students get Copilot's features for free. For a company, Copilot Business costs $19 per seat a month and includes IP indemnity. Grok Build Teams starts at $30 per seat a month and includes single sign-on.",
    quickAnswerTldr:
      "GitHub Copilot suits people who want AI in the editor they already use, and teams that work on GitHub. Cursor, now called Grok Build, suits people who want an editor built around AI agents.",
    quickAnswerKeyFact:
      "Copilot Pro costs $10 a month and offers models from Anthropic, OpenAI and Google. In Grok Build, those models need Premium at $30 a month and are paid for with prepaid credit on top.",
    quickAnswerWinnerReason:
      "It depends on your editor: Copilot works inside many existing ones, and Grok Build is an editor of its own.",
    quickAnswerWinnerName: null,
    keyDifferences: {
      Pricing: {
        entityAValue: "Free; Plus $8, Premium $30, Super $100, Ultra $200 a month; Teams from $30 per seat",
        entityBValue: "Free; Pro $10, Pro+ $39, Max $100 a month; Business $19 per seat",
        winner: "tie",
      },
      "Underlying models (Claude / GPT choice)": {
        entityAValue:
          "Its own Grok and Composer models are included. Claude, GPT and Gemini need Premium or higher, and you pay for them with prepaid credit at the model maker's list price.",
        entityBValue:
          "Models from Anthropic, OpenAI and Google. The free plan picks the model for you, Pro has a selection, and Pro+ and Max add premium models. Each plan comes with a monthly allowance of AI credits.",
        winner: "tie",
      },
      "Agentic capabilities": {
        label: "AI agents",
        entityAValue:
          "Agents search the project, edit files, run commands and can test an app in a browser. The Agents Window runs many of them side by side, on your computer or in the cloud. Cloud agents need Premium or higher.",
        entityBValue:
          "In agent mode Copilot decides which files to change, edits them and runs commands, which you approve by default. It can also work in the cloud on a GitHub issue and open a pull request.",
        winner: "tie",
      },
      "Codebase indexing for large repos": {
        entityAValue:
          "The agent finds files through its own search. The index for it is built on your computer, and the maker says it doesn't store embeddings of your code for search. You can also point to files and folders with @.",
        entityBValue:
          "In VS Code, Copilot uses an index to find code by meaning, next to a search for exact text. Repositories on GitHub are indexed automatically when you start a chat about them.",
        winner: "tie",
      },
      "IDE model (fork vs plugin)": {
        label: "Own editor or add-on",
        entityAValue:
          "Its own editor, based on VS Code. You install a new app, which can import your VS Code settings, shortcuts and extensions. New extensions come from the Open VSX registry, which may not have all of them.",
        entityBValue:
          "An add-on for editors you already have, such as VS Code, Visual Studio, JetBrains IDEs, Eclipse, Xcode, Vim and Neovim.",
        winner: "b",
      },
      "Inline autocomplete quality": {
        entityAValue:
          "Tab can change several lines at once, add missing imports and jump to the next place it expects you to edit, also in another file.",
        entityBValue:
          "Grey suggestions appear as you type, and Tab accepts them. Next edit suggestions propose related changes after you make an edit.",
        winner: "tie",
      },
      "Multi-file refactor": {
        entityAValue:
          "An agent can change several files in one task. You review the changes, and checkpoints can bring earlier files back.",
        entityBValue:
          "Agent mode decides which files to change, and you can undo edits you don't want. A larger job can run in the cloud and end in a pull request.",
        winner: "tie",
      },
      "GitHub & PR integration": {
        entityAValue:
          "Its reviewer, Bugbot, comments on problems in pull requests on GitHub, GitLab, Bitbucket and Azure DevOps. It needs Premium or higher.",
        entityBValue:
          "Part of GitHub itself: it answers questions about a repository, reviews pull requests, takes on issues and opens pull requests, on the website and in the phone app.",
        winner: "b",
      },
      "Enterprise & security features": {
        entityAValue:
          "Teams and Enterprise include single sign-on and can require Privacy Mode for everyone, so code is not used for training. Audit logs need Enterprise.",
        entityBValue:
          "Business and Enterprise include IP indemnity for unmodified suggestions, can exclude chosen files, and keep your data out of AI training. Admins can set policies and review audit logs.",
        winner: "tie",
      },
      "Onboarding & ecosystem familiarity": {
        entityAValue:
          "Download the app, sign in and open a folder. If you come from VS Code, you can import your setup.",
        entityBValue:
          "VS Code installs the extension by itself when you first set Copilot up. In most other editors you add a plugin. Then you sign in to GitHub.",
        winner: "tie",
      },
    },
    keepAttributeSlugs: [
      "pricing",
      "business-team-tier",
      "ide-integration-points",
      "model-flexibility",
      "base-technology",
    ],
    attributeUnits: {
      pricing: null,
      "business-team-tier": null,
      "ide-integration-points": null,
      "model-flexibility": null,
      "base-technology": null,
    },
    attributes: {
      pricing: {
        Cursor: { valueText: "Free; Plus $8, Premium $30, Super $100, Ultra $200 a month", valueNumber: null, winner: false },
        "GitHub Copilot": { valueText: "Free; Pro $10, Pro+ $39, Max $100 a month", valueNumber: null, winner: false },
      },
      "business-team-tier": {
        Cursor: {
          valueText: "Teams from $30 per seat a month, billed monthly; Enterprise on request",
          valueNumber: 30,
          winner: false,
        },
        "GitHub Copilot": { valueText: "Business $19, Enterprise $39 per seat a month", valueNumber: 19, winner: true },
      },
      "ide-integration-points": {
        Cursor: {
          valueText: "Its own editor and a terminal app. On paid plans its agent also runs in JetBrains IDEs.",
          valueNumber: null,
          winner: false,
        },
        "GitHub Copilot": {
          valueText: "VS Code, Visual Studio, JetBrains IDEs, Eclipse, Xcode, Vim and Neovim",
          valueNumber: null,
          winner: true,
        },
      },
      "model-flexibility": {
        Cursor: {
          valueText: "Grok and Composer; Claude, GPT and Gemini from Premium, with prepaid credit",
          valueNumber: null,
          winner: false,
        },
        "GitHub Copilot": { valueText: "Claude, GPT and Gemini; the free plan picks the model for you", valueNumber: null, winner: false },
      },
      "base-technology": {
        Cursor: { valueText: "Desktop editor based on VS Code", valueNumber: null, winner: false },
        "GitHub Copilot": { valueText: "Add-on for existing editors, and part of GitHub", valueNumber: null, winner: false },
      },
    },
    entityText: {
      Cursor: {
        shortDesc: "Code editor with AI agents, based on VS Code. Renamed Grok Build in November 2026.",
        bestFor: "Developers who want an editor built around AI agents, and who are ready to move to a new app.",
      },
      "GitHub Copilot": {
        shortDesc: "GitHub's AI coding assistant, for VS Code, JetBrains IDEs and other editors, and on GitHub itself.",
        bestFor: "People who want AI in the editor they already use, students, and teams that work on GitHub.",
      },
    },
    prosCons: {
      Cursor: {
        "Best-in-class agentic, multi-file editing via Composer with a plan-execute-verify loop":
          "Agents that edit several files, run commands and can test an app in a browser",
        "Whole-repo semantic indexing keeps strong cross-file context on large codebases":
          "The agent finds the files it needs by itself, and its search index is built on your computer",
        "Model-agnostic: pick Claude, GPT, or Gemini per task":
          "Grok and Composer models are included; Claude, GPT and Gemini can be added from Premium",
        "Excellent predictive Tab autocomplete that anticipates your next edit":
          "Tab suggests edits over several lines and jumps to the next place to change",
        "Familiar VS Code-based UX with most extensions and keybindings intact":
          "Imports settings, shortcuts and extensions from VS Code",
        "$20/mo is double Copilot Pro, and heavy use can trigger usage-based overage costs":
          "Models from other companies need Premium at $30 a month, plus prepaid credit",
        "Requires switching to a separate editor rather than augmenting your current IDE":
          "You have to move to its own editor for Tab suggestions and the Agents Window",
        "Younger enterprise footprint than GitHub for the most demanding compliance needs":
          "The name and the plans changed in 2026, so older guides may not match",
      },
      "GitHub Copilot": {
        "Half the price at $10/mo, with a free tier and free access for students and OSS maintainers":
          "Pro costs $10 a month, there is a free plan, and verified students get its features for free",
        "Works as a plugin across VS Code, JetBrains, Visual Studio, Neovim, Xcode, and more":
          "Works in VS Code, JetBrains IDEs, Visual Studio, Neovim, Xcode and Eclipse",
        "Deepest GitHub integration: PRs, issues, coding agent, and CLI":
          "Works on GitHub too: it reviews pull requests and takes on issues",
        "Enterprise-grade governance, audit logs, and IP indemnification via GitHub":
          "IP indemnity, content exclusion and audit logs for companies",
        "Now multi-model with Claude, GPT, and Gemini available in chat and agent":
          "Offers Claude, GPT and Gemini models",
        "In-editor agent and large-repo cross-file context generally trail Cursor's Composer":
          "Copilot in the cloud works only with repositories hosted on GitHub",
        "Premium-model requests are metered on lower tiers, which can constrain heavy agent use":
          "Each plan has a limited allowance of AI credits a month",
        "Less aggressive automatic whole-repo indexing for very large monorepos":
          "The free plan picks the AI model for you and has a small allowance",
      },
    },
    faqAnswers: {
      "Which is better, Cursor or GitHub Copilot?":
        "It depends on how you work. GitHub Copilot is the better fit if you want to keep your editor, or if your code and reviews are on GitHub. Cursor, now called Grok Build, is the better fit if you want an editor built around AI agents that run side by side. Reviewers on G2 rate Copilot slightly higher for ease of use, and rate the two the same for setup.",
      "How much do Cursor and GitHub Copilot cost?":
        "GitHub Copilot is free with limits, then $10 a month for Pro, $39 for Pro+ and $100 for Max. Cursor, now called Grok Build, is free with limits, then $8 a month for Plus, $30 for Premium, $100 for Super and $200 for Ultra. Paying yearly is cheaper: $80 for Plus and $300 for Premium. Plus has no cloud agents and no models from other companies. If you already have an older Cursor plan, such as Pro at $20 a month, it keeps working.",
      "Which works in more editors, Cursor or GitHub Copilot?":
        "GitHub Copilot. It works inside existing editors, including VS Code, Visual Studio, JetBrains IDEs, Eclipse, Xcode, Vim and Neovim. Cursor, now called Grok Build, is its own editor based on VS Code, with a terminal app beside it. On a paid plan, its agent can also be used inside JetBrains IDEs.",
      "What are the Cursor and Copilot team prices?":
        "GitHub Copilot Business costs $19 per seat a month and Copilot Enterprise $39. Grok Build Teams costs $30, $100 or $200 per seat a month, depending on how much usage the seat includes, and is billed monthly. Its Enterprise plan is priced on request. Teams that bought Cursor's older Teams plan at $40 per user a month can stay on it.",
    },
    expertAnalysisReplacements: {
      "Cursor and GitHub Copilot represent two competing visions for AI-assisted software development in 2026 — Cursor is an AI-native code editor that reimagines the development environment around AI assistance, while Copilot is an AI coding assistant integrated into VS Code (and other IDEs) as a powerful extension. The comparison matters because both have evolved rapidly and the choice affects daily developer workflow.":
        "Cursor and GitHub Copilot put AI in different places. Cursor is a code editor of its own, built around AI. GitHub Copilot is an assistant that you add to the editor you already use, and it is also part of GitHub. The name changed in 2026: on November 30, Cursor became Grok Build.",
      "Cursor (Anysphere Inc., San Francisco, founded 2022; $9.9 billion valuation as of August 2024): Cursor is a VS Code fork that rebuilds the IDE experience around AI-first principles. It launched in 2022 and reached explosive growth in 2024-2025 as developers recognized its practical productivity benefits. Cursor's distinctive features: Composer (multi-file AI code generation from a single prompt — you describe a feature and Cursor writes changes across multiple files simultaneously), Tab completion (context-aware autocomplete that predicts not just the next line but the next several lines of code, incorporating recent edits and open files), Chat (interactive AI coding with the ability to select code and ask questions in context), and full codebase indexing (Cursor indexes your entire repository for context, not just open files). Cursor supports multiple AI models including Claude 3.7 Sonnet (Anthropic), GPT-4o (OpenAI), and Cursor's own models. Cursor Tab uses a custom model trained by Anysphere specifically for code completion. Pricing: Hobby (free, 2,000 completions/month); Pro $20/month (unlimited completions, Claude 3.7 Sonnet, GPT-4o access); Business $40/user/month (team features, admin controls, zero data training). Cursor's integration of privacy mode (zero data training on Business) and ability to choose AI backends makes it attractive for enterprise use.":
        "Cursor, now Grok Build: SpaceX completed its purchase of Cursor in August 2026 and renamed it three months later. The maker says the core app experience is unchanged. You get an editor based on VS Code, where Tab suggests the next edits, and the Agents Window, where several AI agents can work side by side on your computer or in the cloud. New customers buy The X Subscription, which covers Grok, Grok Build and X: Free, Plus at $8 a month, Premium at $30, Super at $100 and Ultra at $200. Its own Grok and Composer models are included. Claude, GPT and Gemini need Premium or higher and are paid for with prepaid credit. The older Cursor plans go on for people who already have them.",
      "GitHub Copilot (GitHub, Microsoft; launched technical preview June 2021, general availability June 2022; powered by OpenAI Codex, later GPT-4/GPT-4o): GitHub Copilot introduced AI code completion to the mainstream and remains the most widely deployed AI coding tool, with 1.3+ million paid subscribers as of 2024. Copilot for Individuals ($10/month) provides single-line and multi-line code suggestions in VS Code, JetBrains IDEs, Neovim, and GitHub.com. Copilot Chat (launched 2023) adds conversational AI assistance, code explanation, bug fixing, and test generation. GitHub Copilot Workspace (2024) is GitHub's answer to Cursor's Composer — an AI agent that can plan, write, and iterate across repository changes from a single natural-language specification. Copilot Enterprise ($39/user/month) adds organization codebase context, PR summaries, and Copilot for docs. Microsoft's advantage: Copilot is deeply integrated with GitHub (the world's largest code repository platform), VS Code, and Azure, creating an ecosystem position no standalone tool can replicate. Copilot's model foundation (GPT-4o, fine-tuned on GitHub's code corpus) is strong and benefits from Microsoft's scale.":
        "GitHub Copilot: Copilot suggests code as you type, answers questions in a chat and has an agent mode that edits files and runs commands. It works in VS Code, Visual Studio, JetBrains IDEs, Eclipse, Xcode, Vim and Neovim. On GitHub it reviews pull requests, takes on issues and opens pull requests of its own. It is free with up to 2,000 completions a month. Pro costs $10 a month, Pro+ $39 and Max $100, each with a set number of AI credits. For organizations, Business costs $19 and Enterprise $39 per seat a month.",
      "Key differences: Cursor wins on multi-file agent capabilities (Composer), full codebase context by default, model flexibility (choose Claude vs GPT vs Cursor model), and the experience of a purpose-built AI IDE vs a plugin. Copilot wins on ecosystem integration (GitHub native), pricing at the individual tier ($10 vs $20/month), multi-IDE support (JetBrains, Neovim, Visual Studio), and the trust of being embedded in Microsoft's infrastructure. For VS Code users who want to stay in VS Code, Copilot's ecosystem integration is seamless; for users willing to move to Cursor's IDE, the multi-file composition capabilities are meaningfully stronger.":
        "Key differences: Copilot works in more editors, is part of GitHub, and offers Claude, GPT and Gemini models from $10 a month. Grok Build is one app made around agents, with a window for running many of them, and its cheapest paid plan costs $8 a month but uses only its own models. For companies, Copilot Business includes IP indemnity, and Grok Build Teams includes single sign-on.",
      "The 2026 verdict: Cursor is the better tool for developers who do most of their work in VS Code and want maximum AI code generation capability — particularly for writing new features and large refactors. GitHub Copilot is the better choice for developers who use JetBrains IDEs, need tight GitHub integration, or prefer a $10/month tool integrated into their existing environment rather than switching IDEs.":
        "The 2026 verdict: choose Cursor, now Grok Build, if you want agents at the center of your work and don't mind a new editor. Choose GitHub Copilot if you use JetBrains, Visual Studio or another editor you want to keep, if your team works on GitHub, or if you want a choice of AI models at a lower price.",
    },
    sources: [
      {
        claim: "Grok Build: its agent in JetBrains IDEs, on paid plans",
        url: "https://docs.grok.com/build/agents-window/integrations/jetbrains",
      },
      {
        claim: "Cursor: renamed Grok Build on November 30, 2026, with the core app unchanged",
        url: "https://grok.com/news/cursor-is-now-grok-build",
      },
      {
        claim:
          "Grok Build: Free, Plus $8, Premium $30, Super $100, Ultra $200 a month; what each has; older Cursor plans for existing customers",
        url: "https://docs.grok.com/build/agents-window/help/account-and-billing/pricing",
      },
      {
        claim: "Grok Build: $80 a year for Plus and $300 for Premium; Teams $30, $100 or $200 per seat, billed monthly",
        url: "https://docs.grok.com/x-subscription/pricing",
      },
      {
        claim: "Grok Build: its own models included; Claude, GPT and Gemini from Premium, with prepaid credit",
        url: "https://docs.grok.com/build/agents-window/models-and-pricing",
      },
      {
        claim: "Grok Build: the editor, and the Agents Window for many agents at once",
        url: "https://docs.grok.com/build/agents-window/agent/agents-window",
      },
      {
        claim: "Grok Build: what the agent can do, and checkpoints",
        url: "https://docs.grok.com/build/agents-window/agent/overview",
      },
      { claim: "Grok Build: Tab suggestions", url: "https://docs.grok.com/build/agents-window/help/ai-features/tab" },
      {
        claim: "Grok Build: search index on your computer, no stored embeddings",
        url: "https://docs.grok.com/build/agents-window/agent/tools/search",
      },
      {
        claim: "Grok Build: pointing to files with @",
        url: "https://docs.grok.com/build/agents-window/help/customization/context",
      },
      {
        claim: "Grok Build: import from VS Code, and the Open VSX extension registry",
        url: "https://docs.grok.com/build/agents-window/help/getting-started/migrate-vscode",
      },
      {
        claim: "Grok Build: single sign-on, audit logs and Privacy Mode by plan",
        url: "https://docs.grok.com/build/agents-window/enterprise/teams-vs-enterprise",
      },
      {
        claim: "Grok Build: Privacy Mode and training",
        url: "https://docs.grok.com/build/agents-window/help/security-and-privacy/privacy",
      },
      {
        claim: "Grok Build: Bugbot reviews on GitHub, GitLab, Bitbucket and Azure DevOps",
        url: "https://docs.grok.com/build/agents-window/help/ai-features/bugbot",
      },
      {
        claim: "GitHub Copilot: prices, AI credits, 2,000 completions on the free plan, students",
        url: "https://docs.github.com/en/copilot/get-started/plans",
      },
      {
        claim: "GitHub Copilot: models by maker, and what the free plan leaves out",
        url: "https://github.com/features/copilot/plans",
      },
      {
        claim: "GitHub Copilot: supported editors and installation",
        url: "https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/set-up-copilot/install-copilot-extension",
      },
      {
        claim: "GitHub Copilot: agent mode, reviewing changes and approving commands",
        url: "https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/use-copilot-agents/use-agent-mode",
      },
      {
        claim: "GitHub Copilot: reviews, tasks and pull requests on GitHub",
        url: "https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github",
      },
      {
        claim: "GitHub Copilot: working on issues in the cloud, on paid plans",
        url: "https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/use-cloud-agent-on-mobile",
      },
      {
        claim: "GitHub Copilot: finding code by meaning in VS Code",
        url: "https://code.visualstudio.com/docs/agents/reference/workspace-context",
      },
      {
        claim: "GitHub Copilot: automatic indexing of repositories on GitHub",
        url: "https://docs.github.com/en/copilot/concepts/context/repository-indexing",
      },
      {
        claim: "GitHub Copilot: suggestions while typing and next edit suggestions",
        url: "https://code.visualstudio.com/docs/editing/ai-powered-suggestions",
      },
      {
        claim: "GitHub Copilot: IP indemnity and no training on Business and Enterprise data",
        url: "https://copilot.github.trust.page/faq",
      },
      {
        claim: "GitHub Copilot: excluding files, on Business and Enterprise",
        url: "https://docs.github.com/en/copilot/concepts/context/content-exclusion",
      },
      {
        claim: "GitHub Copilot: policies and audit logs for admins",
        url: "https://docs.github.com/en/copilot/get-started/features",
      },
    ],
    retiredClaims: [
      "Cursor Pro costs $20",
      "Cursor Teams costs $40",
      "Cursor Teams is $40",
      "$20/mo",
      "$9.9 billion",
      "500 fast",
      "1.3+ million",
      "2,000 completions/month",
      "Copilot Workspace",
      "Claude 3.7",
      "GPT-4o",
      "best-in-class",
      "embeddings) of the whole",
      "VS Code-based only",
      "15+ (VS Code",
      "7 days",
      "30 days",
      "2 model choices",
    ],
  },
};
