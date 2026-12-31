// Cursor vs Claude Code (/compare/cursor-vs-claude-code), checked Dec 31, 2026.
//
// Cursor was renamed Grok Build on November 30, 2026, and new customers buy other plans (Plus $8,
// Premium $30), so "both are roughly $20 a month" no longer holds. The page said Cursor can't run in
// scripts, but its terminal app does. It described Claude Code as web-based in one place and
// terminal-only in another: it runs in the terminal, editors, a desktop app and the web. The 72% and 35%
// acceptance rates, 200k context, request counts and scores out of 10 had no source from the makers.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

export const CURSOR_VS_CLAUDE_CODE: Record<string, CompareContentOverride> = {
  "cursor-vs-claude-code": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    quickAnswerWinnerName: null,
    metaDescription:
      "Cursor, now called Grok Build, is a code editor with AI agents. Claude Code is an agent for your terminal. Compare plans, limits, AI models and automation.",
    shortAnswer:
      "Cursor was renamed Grok Build on November 30, 2026. It is a code editor based on VS Code, with a separate window for AI agents. Claude Code is an AI agent that you give tasks in the terminal, and it also comes as a desktop app, a web version and an extension for VS Code and JetBrains IDEs. Choose Cursor if you want to write code in an editor with suggestions as you type. Choose Claude Code if you want to hand over whole tasks and keep the tools you have. You can also use both, because Claude Code can be installed as an extension in Cursor.",
    verdict:
      "Choose Cursor, now Grok Build, if you want one app for writing code and for running AI agents, and a choice of AI models. Choose Claude Code if you would rather describe a task and let an agent do it, in the terminal or inside the editor you have. Both can run from scripts and in automated builds. On price, Grok Build has a free plan and paid plans from $8 a month, and Claude, GPT and Gemini models need Premium at $30 a month. Claude Code needs a paid Claude plan, from $20 a month, or a pay-by-use account.",
    keyDifferences: {
      Interface: {
        entityAValue:
          "A desktop app with two windows: a code editor based on VS Code, and the Agents Window for running AI agents. There is also a terminal app.",
        entityBValue:
          "A text conversation in your terminal. It also comes as a desktop app, a web version and an extension for VS Code and JetBrains IDEs.",
        winner: "tie",
      },
      "Primary use mode": {
        entityAValue:
          "You write code yourself with suggestions as you type, or hand tasks to agents and review what they changed.",
        entityBValue:
          "You describe a task. It edits files, runs commands and checks the results, and you can interrupt it at any point.",
        winner: "tie",
      },
      "Underlying models": {
        entityAValue:
          "Its own Grok and Composer models, plus Claude, GPT and Gemini from the Premium plan, paid for with prepaid credit",
        entityBValue: "Claude models only",
        winner: "a",
      },
      "Pricing structure": {
        entityAValue:
          "Free, or Plus $8, Premium $30, Super $100 and Ultra $200 a month. Models from other companies cost extra.",
        entityBValue:
          "Needs a paid Claude plan: Pro at $20 a month ($17 billed yearly), Max at $100 or Ultra at $200. Or pay by use with a Claude Console account.",
        winner: "tie",
      },
      "Rate limits": {
        entityAValue: "Each paid plan has a weekly pool of usage for its own models, shared with the Grok apps.",
        entityBValue: "Pro and Max have limits for every five hours and every week. Ultra has a weekly limit, and no five-hour limit for verified accounts.",
        winner: "tie",
      },
      "Codebase context handling": {
        entityAValue: "The agent finds files through its own search. You can also point to files and folders with @.",
        entityBValue:
          "It reads your project's files as needed, so you don't have to add them. Lasting instructions go in a file called CLAUDE.md.",
        winner: "tie",
      },
      "Automation & scripting": {
        entityAValue:
          "The terminal app can run without a conversation, in scripts and in automated builds (CI). Automations and cloud agents need Premium or higher.",
        entityBValue: "Can run in scripts, in automated builds (CI) with GitHub Actions or GitLab, and on a schedule.",
        winner: "tie",
      },
      "Learning curve": {
        entityAValue: "Familiar if you know VS Code: it has the same default shortcuts and can import your settings.",
        entityBValue:
          "Easier if you are used to a terminal. If you aren't, the desktop app and the VS Code extension avoid it.",
        winner: "tie",
      },
      Extensibility: {
        entityAValue: "VS Code extensions from the Open VSX registry, though not every VS Code extension is there",
        entityBValue:
          "Connections to other tools through MCP, your own commands before or after its actions (hooks), and skills for work you repeat",
        winner: "tie",
      },
      "Best fit": {
        entityAValue: "People who want to write code in an editor and run agents in the same app",
        entityBValue: "People who want to hand over whole tasks and keep their own editor and terminal",
        winner: "tie",
      },
    },
    keepAttributeSlugs: [
      "ide-integration-points",
      "model-flexibility",
      "base-technology",
      "paid-plan-per-user-month",
      "business-team-tier",
    ],
    attributeUnits: {
      "ide-integration-points": null,
      "model-flexibility": null,
      "base-technology": null,
      "paid-plan-per-user-month": null,
      "business-team-tier": null,
    },
    attributes: {
      "ide-integration-points": {
        Cursor: {
          valueText: "Its own editor and a terminal app. On paid plans its agent also runs in JetBrains IDEs, and from Premium you can follow agents in the cloud on your phone.",
          valueNumber: null,
          winner: false,
        },
        "Claude Code": { valueText: "Terminal, VS Code, JetBrains IDEs, desktop app and web", valueNumber: null, winner: true },
      },
      "model-flexibility": {
        Cursor: {
          valueText: "Grok and Composer; Claude, GPT and Gemini from Premium, with prepaid credit",
          valueNumber: null,
          winner: true,
        },
        "Claude Code": { valueText: "Claude models only", valueNumber: null, winner: false },
      },
      "base-technology": {
        Cursor: { valueText: "Desktop editor based on VS Code", valueNumber: null, winner: false },
        "Claude Code": { valueText: "Command-line tool, with apps and extensions around it", valueNumber: null, winner: false },
      },
      "paid-plan-per-user-month": {
        Cursor: { valueText: "Free, or Plus $8, Premium $30, Super $100, Ultra $200", valueNumber: null, winner: false },
        "Claude Code": {
          valueText: "Claude Pro $20 ($17 billed yearly), Max $100, Ultra $200; not on the free plan",
          valueNumber: null,
          winner: false,
        },
      },
      "business-team-tier": {
        Cursor: {
          valueText: "Teams from $30 per seat a month, billed monthly; Enterprise on request",
          valueNumber: 30,
          winner: false,
        },
        "Claude Code": {
          valueText: "Claude Team $20 per seat a month billed yearly, $25 billed monthly",
          valueNumber: 25,
          winner: false,
        },
      },
    },
    entityText: {
      Cursor: {
        shortDesc: "Code editor with AI agents, based on VS Code. Renamed Grok Build in November 2026.",
        bestFor: "Developers who want to write code in an editor and run AI agents in the same app.",
      },
      "Claude Code": {
        shortDesc: "Anthropic's AI coding agent, for the terminal, VS Code, JetBrains IDEs, a desktop app and the web.",
        bestFor: "Developers who want to hand over whole tasks, from the terminal, an editor or an automated build.",
      },
    },
    prosCons: {
      Cursor: {
        "Familiar VS Code interface with a near-zero learning curve for existing users":
          "Familiar if you use VS Code, and it can import your settings, shortcuts and extensions",
        "Excellent inline completions and tab-to-accept editing flow":
          "Tab suggests edits over several lines and jumps to the next place to change",
        "Multi-model choice — Claude, GPT, Gemini and more in one place":
          "Grok and Composer models are included; Claude, GPT and Gemini can be added from Premium",
        "Visual diffs make reviewing and accepting AI changes easy":
          "The Agents Window shows what each agent changed, so you can review it",
        "Workspace indexing with @-mentions for files, symbols, and docs":
          "Free plan, and paid plans from $8 a month",
        "Not designed for headless or scripted automation":
          "The cheapest paid plan, Plus, has no cloud agents, no automations and only its own models",
        "Fast-request quotas can be exhausted on heavy Pro usage":
          "Claude, GPT and Gemini need Premium at $30 a month, plus prepaid credit",
        "Tied to its own editor — less natural inside terminal-centric workflows":
          "You have to move to its editor to get its suggestions as you type",
      },
      "Claude Code": {
        "Strong agentic execution across many files in a single delegated task":
          "Works through a whole task across many files: it searches, edits, runs commands and checks the results",
        "Runs headless in tmux/zellij, CI pipelines, and non-interactive scripts":
          "Runs in scripts, in automated builds with GitHub Actions or GitLab, and on a schedule",
        "Editor-agnostic — works with any toolchain from the terminal":
          "Works in the terminal, VS Code, JetBrains IDEs, a desktop app and the web",
        "Composes cleanly with shell pipelines, MCP servers, and hooks":
          "Connects to other tools through MCP, and hooks run your own commands around its actions",
        "Backed directly by Anthropic's latest Claude models":
          "You can interrupt or correct it at any point",
        "Steeper learning curve for developers not comfortable in the terminal":
          "Takes getting used to if you don't work in a terminal, though there is a desktop app",
        "Anthropic models only — no GPT or Gemini option": "Claude models only, no GPT or Gemini",
        "Subscription tiers carry rolling usage limits and session windows":
          "Not on the free Claude plan, and Pro and Max have limits for every five hours and every week",
      },
    },
    faqAnswers: {
      "Is Cursor or Claude Code better?":
        "It depends on how you like to work. Cursor, now called Grok Build, is better if you want to write code in an editor, with suggestions as you type and agents in a window beside it. Claude Code is better if you want to describe a task, such as a bug fix or a change across many files, and let an agent read the files, make the changes and run the tests. You can use both, because Claude Code can be installed as an extension in Cursor.",
      "How much does Cursor cost?":
        "Cursor, now called Grok Build, has a free plan with limited usage. Plus costs $8 a month, Premium $30, Super $100 and Ultra $200. Teams costs from $30 per seat a month. Its own Grok and Composer models are included. Claude, GPT and Gemini need Premium or higher and are paid for with prepaid credit. The older Cursor plans, such as Pro at $20 a month, are only for people who already have them. For comparison, Claude Code comes with Claude Pro at $20 a month, or $17 billed yearly.",
      "What makes Claude Code different from other AI coding tools?":
        "Claude Code is made for handing over tasks, not for suggesting the next line as you type. It finds the files it needs, edits several of them, runs commands such as tests, and checks the result. You choose how much it may do without asking. It can also run in scripts and automated builds, and on a schedule. Lasting instructions for a project go in a file called CLAUDE.md. The same tool works in the terminal, VS Code, JetBrains IDEs, a desktop app and the web.",
      "Should I use Cursor or GitHub Copilot?":
        "Choose Cursor, now called Grok Build, if you want an editor built around AI agents and are ready to move to it. Choose GitHub Copilot if you want to keep your editor, such as VS Code, Visual Studio or a JetBrains IDE, or if your team works on GitHub. Copilot Pro costs $10 a month and offers Claude, GPT and Gemini models. In Grok Build those models need Premium at $30 a month, plus prepaid credit.",
    },
    expertAnalysisReplacements: {
      "Cursor and Claude Code are the two most prominent AI-native coding tools as of 2026 — but they represent fundamentally different paradigms: Cursor is an AI-native IDE (a VS Code fork) that embeds AI into every editing action, while Claude Code is a terminal-native agentic assistant that operates autonomously across files, repos, and tools. Understanding this difference determines which tool fits each workflow.":
        "Cursor and Claude Code start from different places. Cursor is a code editor with AI built in. Claude Code is an AI agent that you give a task, usually in the terminal. The two have grown closer: Cursor, renamed Grok Build in November 2026, now has a window for agents and a terminal app, and Claude Code now has a desktop app and extensions for editors.",
      "Cursor (Anysphere Inc., founded 2022, San Francisco; Cursor 1.x in 2026): Cursor is a fork of Visual Studio Code with AI capabilities integrated at the IDE level rather than as a plugin. Cursor's core features include: Tab (autocomplete with multi-line completions powered by a proprietary model with 72% reported acceptance rate), Composer (multi-file editing in a panel within the IDE), Agent Mode (autonomous coding with terminal and browser access), and Cursor Chat (AI in a sidebar for questions, refactoring, and explaining code). Cursor supports multiple underlying AI models — users can select Claude 3.7 Sonnet, GPT-4o, Gemini 2.0 Flash, or Cursor's own models — giving model flexibility as a key advantage. Cursor Pro costs $20/month and includes 500 fast requests + unlimited slow requests per month. Cursor's primary advantage is the integrated development experience: the AI is embedded in the same environment where you write code, making it feel like a co-pilot rather than a separate tool. Cursor's 72% autocomplete acceptance rate (compared to GitHub Copilot's ~35%) is the strongest available benchmark for in-IDE coding assistance. Cursor is best for: daily editing velocity, UI component work, rapid prototyping, and integrated single-file to multi-file changes.":
        "Cursor, now Grok Build: SpaceX completed its purchase of Cursor in August 2026 and renamed it on November 30. The editor is based on VS Code. Tab suggests edits over several lines and jumps to the next place to change. The Agents Window runs several agents side by side, on your computer or in the cloud, and shows you what they changed. The terminal app can also run in scripts. New customers choose between Free, Plus at $8 a month, Premium at $30, Super at $100 and Ultra at $200. Grok and Composer models are included, while Claude, GPT and Gemini need Premium or higher and prepaid credit.",
      "Claude Code (Anthropic, launched 2024, generally available 2025): Claude Code is a terminal-native agentic coding assistant that runs in the terminal, VS Code (via extension), the Claude desktop app, and integrates with Slack and CI/CD pipelines. Claude Code's paradigm is different: rather than assisting with each edit, Claude Code is given a task and executes it autonomously — reading files, running tests, debugging errors, making changes across the codebase, and iterating until the task is complete. Claude Code is powered exclusively by Claude models (Claude 3.7 Sonnet / Claude Opus) without model switching. Claude Code's competitive advantages are: (1) Deepest multi-file reasoning — Claude's 200k context window and long-context understanding allows Claude Code to work across large codebases with architectural awareness that single-file tools miss; (2) Agentic task completion — Claude Code runs in headless mode (in CI/CD, batch, or background), makes commits, creates branches, and runs tests without human step-approval for each action; (3) Complex refactoring — migrations, large-scale refactoring, and multi-step architectural changes are where Claude Code's autonomous agent mode excels. Claude Code Pro costs $20/month (same as Cursor) but has separate usage metering. Claude Code is best for: complex multi-file tasks, codebase migrations, architectural refactoring, and tasks that require deep reasoning about system design.":
        "Claude Code (Anthropic): You describe what you want in plain words. Claude Code finds the files, makes the changes, runs commands and checks the results, and you can interrupt it at any point. Permission modes decide what it may do without asking. It uses Claude models only. It works in the terminal, VS Code, JetBrains IDEs, a desktop app, the web and the Claude app on a phone, and it can run in automated builds. It is part of Claude Pro at $20 a month ($17 billed yearly), Max at $100 and Ultra at $200, and of the Team and Enterprise plans. The free Claude plan doesn't include it.",
      "The power-user pattern emerging in 2026: many professional developers use Cursor for day-to-day editing and Claude Code for complex autonomous tasks. The tools are complementary rather than competitive for this user segment.":
        "You can use both: the editor for the code you write yourself, and Claude Code for longer tasks. The Claude Code extension can be installed in Cursor, so both fit in one app.",
      "Key differences: Cursor wins on UX quality for integrated daily editing, model flexibility (Claude/GPT/Gemini switching), autocomplete acceptance rate, and developer experience polish. Claude Code wins on complex multi-file reasoning, agentic autonomous task execution, large context window, and CI/CD integration. GitHub Copilot ($10/month) wins on price and enterprise adoption across any IDE.":
        "Key differences: Cursor gives you an editor with suggestions as you type and a choice of AI models. Claude Code gives you one agent that works in many places, including the editor you already have. Both can work through a task across many files, and both can run in scripts and automated builds. GitHub Copilot is a third option at $10 a month, and works inside existing editors.",
      "The 2026 verdict: Cursor is the better daily driver for most developers; Claude Code is the better tool for complex, long-horizon tasks. Many serious developers use both.":
        "The 2026 verdict: choose Cursor, now Grok Build, if you still write much of the code yourself and want agents in the same app. Choose Claude Code if you mostly want to hand over tasks and check the results. Grok Build has a free plan to try first, and Claude Code needs a paid plan or a pay-by-use account.",
    },
    sources: [
      {
        claim: "Grok Build: phone app for following agents in the cloud, from Premium",
        url: "https://docs.grok.com/build/agents-window/help/ai-features/mobile-app",
      },
      {
        claim: "Grok Build: its agent in JetBrains IDEs, on paid plans",
        url: "https://docs.grok.com/build/agents-window/integrations/jetbrains",
      },
      {
        claim: "Cursor: renamed Grok Build on November 30, 2026, and the terminal app",
        url: "https://grok.com/news/cursor-is-now-grok-build",
      },
      {
        claim:
          "Grok Build: Free, Plus $8, Premium $30, Super $100, Ultra $200 a month; what each has; the weekly pool; older Cursor plans for existing customers",
        url: "https://docs.grok.com/build/agents-window/help/account-and-billing/pricing",
      },
      {
        claim: "Grok Build: Teams at $30, $100 or $200 per seat a month, billed monthly",
        url: "https://docs.grok.com/x-subscription/pricing",
      },
      {
        claim: "Grok Build: its own models included; Claude, GPT and Gemini from Premium, with prepaid credit",
        url: "https://docs.grok.com/build/agents-window/models-and-pricing",
      },
      {
        claim: "Grok Build: the editor, and the Agents Window",
        url: "https://docs.grok.com/build/agents-window/agent/agents-window",
      },
      { claim: "Grok Build: Tab suggestions", url: "https://docs.grok.com/build/agents-window/help/ai-features/tab" },
      {
        claim: "Grok Build: how the agent finds files, and pointing to files with @",
        url: "https://docs.grok.com/build/agents-window/help/customization/context",
      },
      {
        claim: "Grok Build: import from VS Code, and the Open VSX extension registry",
        url: "https://docs.grok.com/build/agents-window/help/getting-started/migrate-vscode",
      },
      {
        claim: "Grok Build: the terminal app, in scripts and automated builds",
        url: "https://docs.grok.com/build/overview",
      },
      {
        claim: "Claude Code: where it runs, MCP, hooks, skills, automated builds and schedules",
        url: "https://code.claude.com/docs/en/overview",
      },
      {
        claim: "Claude Code: accounts you can use, and reading files as needed",
        url: "https://code.claude.com/docs/en/quickstart",
      },
      {
        claim: "Claude Code: how it works through a task, Claude models, permission modes",
        url: "https://code.claude.com/docs/en/how-claude-code-works",
      },
      {
        claim: "Claude Code: which version suits which way of working",
        url: "https://code.claude.com/docs/en/platforms",
      },
      { claim: "Claude Code: the extension for VS Code and Cursor", url: "https://code.claude.com/docs/en/vs-code" },
      { claim: "Claude Code: use from the Claude phone app", url: "https://code.claude.com/docs/en/mobile" },
      {
        claim:
          "Claude: Pro $20 a month or $17 billed yearly, Max $100, Ultra $200, Team $20 or $25 per seat; limits; Claude Code not on the free plan",
        url: "https://claude.com/pricing",
      },
      { claim: "GitHub Copilot: Pro at $10 a month", url: "https://docs.github.com/en/copilot/get-started/plans" },
      {
        claim: "GitHub Copilot: supported editors",
        url: "https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/set-up-copilot/install-copilot-extension",
      },
      { claim: "GitHub Copilot: Claude, GPT and Gemini models", url: "https://github.com/features/copilot/plans" },
    ],
    retiredClaims: [
      "72%",
      "35%",
      "500 fast",
      "200k",
      "Claude 3.7",
      "GPT-4o",
      "Gemini 2.0",
      "web-based AI assistant",
      "$40/user",
      "roughly $20/month",
      "No GUI",
      "near-zero",
      "not designed for headless",
      "VS Code-based only",
      "2 model choices",
      "10/10",
      "7 days",
    ],
  },
};
