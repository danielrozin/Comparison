// Claude vs Cursor (/compare/claude-vs-cursor), checked Dec 31, 2026.
//
// The page means Claude the assistant (entity "claude"), and said it can't edit files or work in an
// editor. Claude Code, in the paid plans, does both. Cursor was renamed Grok Build on November 30,
// 2026, and has other plans (Plus $8, Premium $30). The context sizes (200,000 against 128,000),
// "500 daily uses" and "5 conversations a month" are not what the makers' pages say today.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

export const CLAUDE_VS_CURSOR: Record<string, CompareContentOverride> = {
  "claude-vs-cursor": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaDescription:
      "Claude is an AI assistant for writing, research and code. Cursor, now called Grok Build, is a code editor with AI agents. Compare plans, uses and limits.",
    shortAnswer:
      "Claude is a general AI assistant that you talk to in a chat, for writing, research, analysis and code. Cursor, renamed Grok Build on November 30, 2026, is a code editor with AI built in. Choose Claude for work that isn't only code. Choose Cursor if you write code and want AI inside the editor. Both have a free plan. Claude's paid plans also include Claude Code, a separate tool that works on the files of a project, so Claude now covers coding tasks too.",
    verdict:
      "Choose Claude if you want an assistant for writing, research, analysis and everyday questions, with no technical background needed. Choose Cursor, now Grok Build, if you are a developer and want suggestions as you type and AI agents in your code editor. If you want both in one plan, note that Claude Pro at $20 a month includes Claude Code, which edits the files of a project from the terminal, VS Code or a JetBrains IDE. The plans of Grok Build also include the Grok assistant.",
    quickAnswerTldr:
      "Claude suits writers, researchers and anyone who wants a general assistant. Cursor, now called Grok Build, suits developers who want AI inside a code editor.",
    quickAnswerKeyFact:
      "Claude's paid plans, from $20 a month or $17 billed yearly, include Claude Code, which works on the files of a project. You don't have to copy code in and out of the chat.",
    quickAnswerWinnerReason:
      "It depends on the work: Claude for writing, research and analysis, Cursor for writing code in an editor.",
    quickAnswerWinnerName: null,
    keyDifferences: {
      "Primary Use Case": {
        entityAValue: "General AI assistant for writing, analysis, research and code",
        entityBValue: "Code editor with AI suggestions and agents",
        winner: "tie",
      },
      "Context Window Size": {
        entityAValue: "Up to 1 million tokens, depending on the model",
        entityBValue:
          "256,000 tokens with Grok 4.7 on the Plus plan, and there is a 500,000 version. Up to 1 million with some Claude, GPT and Gemini models, which cost extra.",
        winner: "tie",
      },
      "Code Editing Integration": {
        entityAValue:
          "The chat works with the code you give it. Claude Code, a separate tool in the paid plans, edits files from the terminal, VS Code or a JetBrains IDE.",
        entityBValue: "Built in: suggestions as you type, and agents that change the files in your project",
        winner: "b",
      },
      "Pricing Model": {
        entityAValue: "Free, or Pro at $20 a month ($17 billed yearly), Max at $100 and Ultra at $200",
        entityBValue: "Free, or Plus at $8 a month, Premium at $30, Super at $100 and Ultra at $200",
        winner: "tie",
      },
      "Codebase Understanding": {
        entityAValue:
          "In the chat, you give it the code yourself. Claude Code, from the Pro plan, reads a project's files as needed.",
        entityBValue: "The agent finds the files it needs in your project through its own search",
        winner: "b",
      },
      "Non-Programming Tasks": {
        entityAValue: "Made for them: writing, research with web search, and analysis",
        entityBValue: "The editor is made for code. Its plans also include the Grok assistant for other questions.",
        winner: "a",
      },
      "Learning Curve for Non-Developers": {
        entityAValue: "You type a question in plain words",
        entityBValue: "Made for people who work with code",
        winner: "a",
      },
    },
    keepAttributeSlugs: [
      "free-tier-availability",
      "ide-integration",
      "best-use-case",
      "programming-required-to-use",
    ],
    attributeUnits: {
      "free-tier-availability": null,
      "ide-integration": null,
      "best-use-case": null,
      "programming-required-to-use": null,
    },
    attributes: {
      "free-tier-availability": {
        Claude: {
          valueText: "Yes, with a limit for every five hours and every week; no Claude Code",
          valueNumber: null,
          winner: false,
        },
        Cursor: { valueText: "Yes, with limited usage and only its own AI models", valueNumber: null, winner: false },
      },
      "ide-integration": {
        Claude: {
          valueText: "Through Claude Code: VS Code, JetBrains IDEs and Cursor itself (paid plans)",
          valueNumber: null,
          winner: false,
        },
        Cursor: { valueText: "It is the editor, based on VS Code", valueNumber: null, winner: true },
      },
      "best-use-case": {
        Claude: { valueText: "Writing, research, analysis and general questions", valueNumber: null },
        Cursor: { valueText: "Writing and changing code", valueNumber: null },
      },
      "programming-required-to-use": {
        Claude: { valueText: "No, you chat in plain words", valueNumber: null, winner: true },
        Cursor: { valueText: "Yes, it is made for developers", valueNumber: null, winner: false },
      },
    },
    entityText: {
      Claude: {
        shortDesc:
          "Anthropic's AI assistant for writing, research, analysis and code, on the web, computers and phones.",
        bestFor: "Writers, researchers, students, analysts and anyone who wants a general assistant.",
      },
      Cursor: {
        shortDesc: "Code editor with AI agents, based on VS Code. Renamed Grok Build in November 2026.",
        bestFor: "Developers who want AI suggestions and agents inside a code editor.",
      },
    },
    prosCons: {
      Claude: {
        "200,000-token context window (largest in industry as of 2026)":
          "Handles long material: up to 1 million tokens, depending on the model",
        "Superior reasoning and analysis capabilities for complex problems":
          "Helps with writing, research and analysis as well as code",
        "Excellent at writing essays, creative content, research summaries, and technical documentation":
          "The free plan includes web search and can create files",
        "Works for non-developers—no coding knowledge required": "No coding knowledge needed",
        "Accessible via web interface, mobile app, and API": "On the web, as a desktop app and as a phone app",
        "Requires manual copy-paste workflow for code editing (no IDE integration)":
          "The chat itself isn't a code editor; for that you need Claude Code, which starts with the Pro plan",
        "Cannot index or understand full codebases without explicit pasting": "In the chat, you have to give it the code yourself",
      },
      Cursor: {
        "Native integration into IDE—refactor code inline, no copy-paste needed":
          "Suggestions as you type and agents in the same editor, with no copying between windows",
        "Project indexing allows AI to understand full codebase context":
          "The agent finds the files it needs in your project",
        "Multi-file editing and cross-file refactoring capabilities":
          "An agent can change several files in one task, and you review the changes",
        "Free tier available; Pro plan ($20/month) offers 500 daily uses with larger context":
          "Free plan, and paid plans from $8 a month",
        "Supports 40+ programming languages and frameworks":
          "Can use Claude models too, from the Premium plan, with prepaid credit",
        "Specialized for coding—poor fit for writing, research, or non-technical tasks":
          "The editor is made for code; for writing or research you use the Grok assistant that comes with the plan",
        "Smaller context window (128,000 tokens on Pro) compared to Claude":
          "The free and Plus plans have only its own AI models",
        "Steep learning curve for non-programmers; assumes development knowledge":
          "You need to know how to work with code",
      },
    },
    faqAnswers: {
      "Can I use Claude for coding?":
        "Yes. In the chat, Claude can write, explain and check code that you give it. For a whole project there is Claude Code, which is included in the paid plans from Pro at $20 a month. It reads the files, changes them, runs commands and checks the results, from the terminal, VS Code or a JetBrains IDE. Cursor, now called Grok Build, is the better fit if you want suggestions while you type the code yourself.",
      "Can I use Cursor for non-coding tasks like writing essays?":
        "You can ask it, but it isn't made for that. Cursor, now called Grok Build, is a code editor. Its plans also include the Grok assistant, which answers general questions. Claude is a general assistant, so it suits essays, research and other writing better than a code editor does.",
      "Which has a better AI model?":
        "They partly use the same models. Claude runs on Anthropic's Claude models. Cursor, now called Grok Build, has its own Grok and Composer models, and from the Premium plan you can also pick Claude, GPT or Gemini, paid for with prepaid credit. So the choice is less about the model and more about where you want to work: a chat or a code editor.",
      "What's the cost difference?":
        "Claude is free with limits, then $20 a month for Pro ($17 billed yearly), $100 for Max and $200 for Ultra. Cursor, now called Grok Build, is free with limits, then $8 a month for Plus, $30 for Premium, $100 for Super and $200 for Ultra. Claude models inside Grok Build need Premium and prepaid credit. The older Cursor Pro plan at $20 a month is only for people who already have it.",
      "Can Claude understand my entire codebase like Cursor does?":
        "In the chat, no: you give Claude the code it should look at. With Claude Code, which comes with the paid plans, it reads the files of your project as needed and can change several of them in one task. Cursor, now called Grok Build, does this inside its own editor: the agent finds files through its own search, and you can also point to them with @.",
    },
    sources: [
      {
        claim:
          "Claude: Pro $20 a month or $17 billed yearly, Max $100, Ultra $200; what the free plan includes; context up to 1 million tokens; Claude Code from Pro",
        url: "https://claude.com/pricing",
      },
      {
        claim: "Claude Code: works on project files from the terminal, VS Code and JetBrains IDEs",
        url: "https://code.claude.com/docs/en/overview",
      },
      { claim: "Claude Code: reads project files as needed", url: "https://code.claude.com/docs/en/quickstart" },
      { claim: "Claude Code: the extension for VS Code and Cursor", url: "https://code.claude.com/docs/en/vs-code" },
      {
        claim: "Cursor: renamed Grok Build on November 30, 2026",
        url: "https://grok.com/news/cursor-is-now-grok-build",
      },
      {
        claim:
          "Grok Build: Free, Plus $8, Premium $30, Super $100, Ultra $200 a month; what the free plan has; older Cursor plans for existing customers",
        url: "https://docs.grok.com/build/agents-window/help/account-and-billing/pricing",
      },
      { claim: "Grok Build: plans shared with Grok and X", url: "https://docs.grok.com/x-subscription/pricing" },
      {
        claim: "Grok Build: context sizes; Claude, GPT and Gemini from Premium, with prepaid credit",
        url: "https://docs.grok.com/build/agents-window/models-and-pricing",
      },
      {
        claim: "Grok Build: the editor, and the Agents Window",
        url: "https://docs.grok.com/build/agents-window/agent/agents-window",
      },
      { claim: "Grok Build: what the agent can do", url: "https://docs.grok.com/build/agents-window/agent/overview" },
      {
        claim: "Grok Build: how the agent finds files, and pointing to files with @",
        url: "https://docs.grok.com/build/agents-window/help/customization/context",
      },
      { claim: "Grok Build: Tab suggestions", url: "https://docs.grok.com/build/agents-window/help/ai-features/tab" },
    ],
    retiredClaims: [
      "200,000",
      "128,000",
      "56%",
      "500 daily",
      "50 daily",
      "5 conversations",
      "Claude 3.5",
      "largest in industry",
      "40+ programming",
      "Browser-based only",
      "Requires copy-paste",
      "vastly superior",
      "Both cost $20",
    ],
  },
};
