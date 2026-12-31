// Cursor vs JetBrains IDEs (/compare/cursor-vs-jetbrains), checked Dec 31, 2026.
//
// Cursor was renamed Grok Build on November 30, 2026, and has other plans (Plus $8, Premium $30).
// JetBrains IDEs have built-in AI agents since version 2026.3 (Air), so "AI only through plugins" is
// out of date. IntelliJ IDEA's separate Community Edition ended with version 2025.3; its features stay
// free in the one version, also for commercial work. The completion accuracy, memory and setup time
// figures had no source. JetBrains' subscription prices ($99 to $199) are left out: its price pages
// showed no figures to our reader, so we could not confirm any.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

export const CURSOR_VS_JETBRAINS: Record<string, CompareContentOverride> = {
  "cursor-vs-jetbrains": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaTitle: "Cursor vs JetBrains IDEs 2026: AI Editor or Language IDE?",
    metaDescription:
      "Cursor, now called Grok Build, is one editor built around AI agents. JetBrains makes an IDE for each language. Compare free plans, AI and refactoring.",
    shortAnswer:
      "Cursor, renamed Grok Build on November 30, 2026, is a code editor based on VS Code and built around AI agents. JetBrains makes a family of IDEs, one for each main language, such as IntelliJ IDEA for Java and Kotlin and PyCharm for Python, with refactoring and code checks made for that language. JetBrains IDEs now have AI agents too. Choose Cursor if AI is the main reason you switch. Choose JetBrains if you work mostly in one language and want tools made for it.",
    verdict:
      "Choose Cursor, now Grok Build, if you want an editor built around AI agents and you know VS Code. Choose a JetBrains IDE if you work mostly in one language and want refactoring, code checks and a debugger made for it. AI is no longer a reason to rule JetBrains out: since version 2026.3 its IDEs come with Air, a panel for agents such as Junie, Codex, Claude Agent and GitHub Copilot. Both can be used for free. IntelliJ IDEA and PyCharm have free core features, also for commercial work, and Grok Build has a free plan with limited usage.",
    quickAnswerTldr:
      "Cursor, now called Grok Build, suits people who want an editor built around AI agents. JetBrains IDEs suit people who work mostly in one language and want tools made for it.",
    quickAnswerKeyFact:
      "JetBrains IDEs now have AI agents too. Since version 2026.3 they come with Air, a panel where you can run agents such as Junie, Codex, Claude Agent and GitHub Copilot.",
    quickAnswerWinnerReason:
      "It depends on what matters more to you: an editor built around AI agents, or tools made for one language.",
    quickAnswerWinnerName: null,
    keyDifferences: {
      "Primary Use Case": {
        entityAValue: "One editor for many languages, built around AI agents",
        entityBValue: "An IDE for each main language, with the tools for it built in",
        winner: "tie",
      },
      "AI Integration Level": {
        entityAValue: "Part of the editor: suggestions with Tab, a chat, and a separate window for running agents",
        entityBValue:
          "Air, built in since version 2026.3, runs agents such as Junie, Codex, Claude Agent and GitHub Copilot in a panel",
        winner: "tie",
      },
      "Pricing Model (2026)": {
        entityAValue: "Free, or Plus $8, Premium $30, Super $100, Ultra $200 a month",
        entityBValue:
          "Core features of IntelliJ IDEA and PyCharm are free, also for commercial work. More tools need a subscription, with a 30-day trial.",
        winner: "tie",
      },
      "Language Support": {
        entityAValue: "Many languages, through VS Code extensions from the Open VSX registry",
        entityBValue:
          "One IDE per language or group, such as PyCharm for Python, WebStorm for JavaScript and Rider for .NET",
        winner: "tie",
      },
      "Refactoring & Code Analysis": {
        entityAValue: "You ask an agent for the change, and review what it did",
        entityBValue:
          "Refactoring commands made for the language. Some show a preview, and the IDE lists conflicts first.",
        winner: "b",
      },
      "Learning Curve": {
        entityAValue: "Familiar if you know VS Code: same default shortcuts, and it can import your settings",
        entityBValue:
          "A full set of panels and commands to learn. IntelliJ IDEA offers to import settings from other editors.",
        winner: "tie",
      },
    },
    dropKeyDifferences: [
      "Performance on Large Codebases",
    ],
    keepAttributeSlugs: [
      "base-monthly-cost",
      "free-tier-ai-access",
      "supported-languages-core-",
      "refactoring-depth",
      "community-edition-availability",
    ],
    attributeUnits: {
      "base-monthly-cost": null,
      "free-tier-ai-access": null,
      "supported-languages-core-": null,
      "refactoring-depth": null,
      "community-edition-availability": null,
    },
    attributes: {
      "base-monthly-cost": {
        Cursor: { valueText: "Free, or Plus $8, Premium $30, Super $100, Ultra $200 a month", valueNumber: null, winner: false },
        "JetBrains IDEs": {
          valueText: "Free core features in IntelliJ IDEA and PyCharm; more tools with a subscription",
          valueNumber: null,
          winner: false,
        },
      },
      "free-tier-ai-access": {
        Cursor: { valueText: "Agent, chat and Tab suggestions, with limited usage", valueNumber: null, winner: false },
        "JetBrains IDEs": {
          valueText: "Junie Lite, JetBrains' own agent, free with a JetBrains account; AI Free plan with 3 AI credits every 30 days, which the free PyCharm doesn't have",
          valueNumber: null,
          winner: false,
        },
      },
      "supported-languages-core-": {
        Cursor: { valueText: "Many, through extensions", valueNumber: null, winner: false },
        "JetBrains IDEs": { valueText: "One IDE per language or group of languages", valueNumber: null, winner: false },
      },
      "refactoring-depth": {
        Cursor: { valueText: "Done by an AI agent, reviewed by you", valueNumber: null, winner: false },
        "JetBrains IDEs": { valueText: "Built-in commands made for the language, some with a preview", valueNumber: null, winner: true },
      },
      "community-edition-availability": {
        Cursor: { valueText: "Free plan with limited usage", valueNumber: null, winner: false },
        "JetBrains IDEs": {
          valueText: "No separate Community Edition of IntelliJ IDEA any more; its features stay free in the one version",
          valueNumber: null,
          winner: false,
        },
      },
    },
    entityText: {
      Cursor: {
        shortDesc: "Code editor with AI agents, based on VS Code. Renamed Grok Build in November 2026.",
        bestFor: "Developers who want AI agents at the center of their editor, or who work in many languages.",
      },
      "JetBrains IDEs": {
        shortDesc: "A family of IDEs, each made for one main language, such as IntelliJ IDEA, PyCharm and WebStorm.",
        bestFor:
          "Developers and teams who work mostly in one language and want refactoring and code checks made for it.",
      },
    },
    prosCons: {
      Cursor: {
        "Native AI pair programming with Claude/GPT-4 integrated directly into editor":
          "Agents and suggestions are part of the editor, with a separate window for running several agents",
        "Familiar VS Code interface and extension ecosystem":
          "Familiar if you know VS Code, and it can import your settings, shortcuts and extensions",
        "Fast onboarding with minimal configuration required": "Download it, sign in and open a folder to start",
        "Excellent for rapid prototyping and exploratory coding": "One editor for projects in many languages",
        "Free tier available with limited AI requests":
          "Free plan with agents, chat and Tab suggestions, with limited usage",
        "Limited language-specific tooling compared to specialized IDEs":
          "Tools for a language come from extensions, and not every VS Code extension is available",
        "AI features require active subscription for production use ($20/month)":
          "Claude, GPT and Gemini models need Premium at $30 a month, plus prepaid credit",
        "Less mature refactoring and code analysis than JetBrains":
          "Larger refactorings rely on an AI agent, so you have to review the result",
      },
      "JetBrains IDEs": {
        "Deep language-specific refactoring with full AST analysis":
          "Refactoring commands and code checks made for each language",
        "Superior code navigation and intelligent completion":
          "Completes whole lines on your own computer, without sending code over the internet (with the Ultimate subscription in IntelliJ IDEA)",
        "Integrated build systems, debugging, and profiling tools":
          "AI agents built in since version 2026.3, with your own provider account or JetBrains AI",
        "Free Community Edition available for non-commercial use":
          "IntelliJ IDEA and PyCharm have free core features, also for commercial work",
        "Best-in-class support for large, complex enterprise codebases":
          "WebStorm, Rider, CLion, RubyMine, RustRover and DataGrip are free for non-commercial use",
        "Steeper learning curve with complex UI and many features":
          "Many panels and commands to learn, because each IDE has a full set of tools",
        "Higher resource consumption (CPU, RAM) on older machines":
          "Each main language has its own IDE, so work in several languages can mean several programs",
        "Subscription model ($99-$199/year per IDE) for professional features":
          "GoLand, PhpStorm and the advanced tools in IntelliJ IDEA need a subscription after a 30-day trial",
      },
    },
    faqAnswers: {
      "Is Cursor better than JetBrains for AI coding?":
        "Cursor, now called Grok Build, is built around AI: it has suggestions as you type, a chat, and a window for running several agents. JetBrains IDEs have agents too: since version 2026.3 they come with Air, a panel for agents such as Junie, Codex, Claude Agent and GitHub Copilot. If AI is the main thing you want, Cursor is made for it. If you want agents next to refactoring and code checks made for your language, look at JetBrains.",
      "What's the total cost of ownership for each over a year?":
        "Both can cost nothing. IntelliJ IDEA and PyCharm have free core features, also for commercial work, and WebStorm, Rider, CLion, RubyMine, RustRover and DataGrip are free for non-commercial use. The other tools need a subscription, and the current price is on JetBrains' own site. JetBrains raises its prices on February 1, 2027. Cursor, now called Grok Build, has a free plan with limited usage. Plus costs $80 a year and Premium $300 a year, or $8 and $30 billed monthly.",
      "Which is better for Python development?":
        "PyCharm is made for Python, and its core features are free, also for commercial work. Choose it if Python is your main language and you want refactoring and checks made for it. Cursor, now called Grok Build, works with Python through extensions and adds AI agents. It suits you if you switch between languages or want AI to write much of the code.",
      "Can I use JetBrains with AI like Cursor does?":
        "Yes. Since version 2026.3, JetBrains IDEs come with Air, a panel where you run AI agents such as Junie, Codex, Claude Agent and GitHub Copilot, and review what they changed. A paid JetBrains AI subscription isn't required, because you can use an account or API key from the provider. Claude Agent in the Air chat needs a JetBrains AI subscription or an Anthropic API key. JetBrains' own agent, Junie, has a free version called Junie Lite. You can even use Cursor's own agent in a JetBrains IDE, with a paid Grok Build plan. In Cursor, now called Grok Build, the AI is part of the editor itself.",
      "Which has better performance on large codebases?":
        "We found no comparison by the makers, so test both on your own project. They work differently. A JetBrains IDE analyzes the code of the language it is made for. In Cursor, now called Grok Build, the agent finds files with a search index that is built on your computer. The IntelliJ engine is also available as an extension for VS Code, Cursor and similar editors, for Java and Kotlin.",
    },
    sources: [
      {
        claim: "Grok Build: its agent in JetBrains IDEs, on paid plans",
        url: "https://docs.grok.com/build/agents-window/integrations/jetbrains",
      },
      {
        claim: "JetBrains: prices rise on February 1, 2027",
        url: "https://blog.jetbrains.com/blog/2026/11/30/jetbrains-subscription-prices-will-increase-on-february-1-2027/",
      },
      {
        claim: "Cursor: renamed Grok Build on November 30, 2026",
        url: "https://grok.com/news/cursor-is-now-grok-build",
      },
      {
        claim: "Grok Build: Free, Plus $8, Premium $30, Super $100, Ultra $200 a month; what the free plan has",
        url: "https://docs.grok.com/build/agents-window/help/account-and-billing/pricing",
      },
      {
        claim: "Grok Build: $80 a year for Plus and $300 for Premium",
        url: "https://docs.grok.com/x-subscription/pricing",
      },
      {
        claim: "Grok Build: Claude, GPT and Gemini from Premium, with prepaid credit",
        url: "https://docs.grok.com/build/agents-window/models-and-pricing",
      },
      {
        claim: "Grok Build: the editor, and the Agents Window",
        url: "https://docs.grok.com/build/agents-window/agent/agents-window",
      },
      {
        claim: "Grok Build: import from VS Code, and the Open VSX extension registry",
        url: "https://docs.grok.com/build/agents-window/help/getting-started/migrate-vscode",
      },
      {
        claim: "Grok Build: download and first start",
        url: "https://docs.grok.com/build/agents-window/help/getting-started/install",
      },
      {
        claim: "Grok Build: search index on your computer",
        url: "https://docs.grok.com/build/agents-window/agent/tools/search",
      },
      { claim: "Grok Build: Tab suggestions", url: "https://docs.grok.com/build/agents-window/help/ai-features/tab" },
      {
        claim:
          "JetBrains: which IDE is for which language, free core features of IntelliJ IDEA and PyCharm, 30-day trials",
        url: "https://www.jetbrains.com/ides/",
      },
      {
        claim: "JetBrains: one IntelliJ IDEA in place of the Community Edition, free also for commercial work",
        url: "https://lp.jetbrains.com/intellij-idea-unified-faq/",
      },
      {
        claim: "JetBrains: IDEs that are free for non-commercial use",
        url: "https://sales.jetbrains.com/hc/en-gb/articles/18950890312210-The-free-non-commercial-licensing-FAQ",
      },
      {
        claim: "JetBrains: refactoring, previews and conflicts",
        url: "https://www.jetbrains.com/help/idea/refactoring-source-code.html",
      },
      {
        claim: "JetBrains: the editor and the panels around it",
        url: "https://www.jetbrains.com/help/idea/guided-tour-around-the-user-interface.html",
      },
      {
        claim: "JetBrains: importing settings on the first start",
        url: "https://www.jetbrains.com/help/idea/run-for-the-first-time.html",
      },
      {
        claim: "JetBrains: completion of whole lines on your own computer",
        url: "https://www.jetbrains.com/help/idea/full-line-code-completion.html",
      },
      {
        claim: "JetBrains: Air, its agents, and no paid JetBrains AI subscription required",
        url: "https://blog.jetbrains.com/ai/2026/11/air-in-jetbrains-ides-ga/",
      },
      {
        claim: "JetBrains: Air is built in since version 2026.3",
        url: "https://support.jetbrains.com/hc/en-us/articles/40397444680722-FAQ-Air-plugin-in-JetBrains-IDEs",
      },
      {
        claim: "JetBrains: the free AI plan with 3 credits every 30 days",
        url: "https://www.jetbrains.com/help/ai-assistant/licensing-and-subscriptions.html",
      },
      {
        claim: "JetBrains: Java and Kotlin extension for VS Code and similar editors",
        url: "https://www.jetbrains.com/help/intellij-vscode/Coding-assistance.html",
      },
    ],
    retiredClaims: [
      "$99",
      "$199",
      "$8.25",
      "$240",
      "$20/month",
      "87.5%",
      "77.5%",
      "7.5×",
      "5-10 minutes",
      "30-60 minutes",
      "400-600",
      "800-1200",
      "GPT-4",
      "20 completions",
      "Free Community Edition",
      "full AST",
      "AI features via plugin",
      "1M+ lines",
      "seamless",
      "production-grade",
    ],
  },
};
