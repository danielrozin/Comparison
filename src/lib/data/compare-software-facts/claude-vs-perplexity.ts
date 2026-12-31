// Claude vs Perplexity (/compare/claude-vs-perplexity), checked Dec 31, 2026.
//
// The page said Claude can't search the web, cite sources or run code. It does all
// three, also on the free plan. It said Perplexity has no API (it has one, paid by
// use) and gave free limits that no longer exist (3 messages a day, 5 searches a
// day). The context windows were from 2025, and we found no figure from Perplexity
// for its app, so that comparison is gone. "Copilot mode" is not in Perplexity's
// current help.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const CLAUDE_PRICING = "https://claude.com/pricing";
const CLAUDE_SEARCH = "https://support.claude.com/en/articles/10684626-enable-and-use-web-search";
const CLAUDE_FILES = "https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude";
const CLAUDE_CONTEXT = "https://support.claude.com/en/articles/8606394-how-large-is-the-context-window-on-paid-claude-plans";
const CLAUDE_ARTIFACTS = "https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them";
const PERPLEXITY_PRICING = "https://www.perplexity.ai/hub/pricing";
const PERPLEXITY_MONTHLY = "https://www.perplexity.ai/hub/blog/ai-costs";
const PERPLEXITY_PLANS =
  "https://www.perplexity.ai/help-center/en/articles/11187416-which-perplexity-subscription-plan-is-right-for-you";
const PERPLEXITY_HOW = "https://www.perplexity.ai/help-center/en/articles/10352895-how-does-perplexity-work";
const PERPLEXITY_START = "https://www.perplexity.ai/help-center/en/articles/10354975-getting-started-with-perplexity";
const PERPLEXITY_ASSETS =
  "https://www.perplexity.ai/help-center/en/articles/12528830-creating-assets-with-perplexity-overview";
const PERPLEXITY_PRO = "https://www.perplexity.ai/help-center/en/articles/10352901-what-is-perplexity-pro";

export const CLAUDE_VS_PERPLEXITY: Record<string, CompareContentOverride> = {
  "claude-vs-perplexity": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaTitle: "Claude vs Perplexity AI: 2026 Comparison",
    metaDescription:
      "Perplexity is built around searching the web with sources. Claude is a general assistant for writing, files and code. Compare prices and free plans.",
    shortAnswer:
      "Perplexity is an answer engine: it searches the internet for your question and writes an answer with numbered links to its sources. Claude is a general assistant for writing, analysis, files and code, and it can search the web too. Both have a free plan. Claude Pro and Perplexity Pro cost the same: $20 a month billed monthly, or $17 a month billed yearly.",
    verdict:
      "Choose Perplexity if most of your questions are about facts and current events, and you want every answer to come with sources. Choose Claude if you mostly write, work with long documents, make files or write code, and look things up along the way. The Pro plans cost the same, so try your own tasks in both free plans first.",
    quickAnswerTldr:
      "Perplexity suits research where you want sources with every answer. Claude suits writing, long documents, files and code, and can also search the web.",
    quickAnswerKeyFact:
      "Both Pro plans cost $20 a month, or $17 a month billed yearly. Perplexity's free plan has practically unlimited basic searches. Claude's free plan includes web search, file creation and code execution, with a usage limit for each five-hour window and each week.",
    quickAnswerWinnerReason: "It depends on the job: looking things up with sources, or writing, files and code.",
    quickAnswerWinnerName: null,
    keyDifferences: {
      "Real-Time Web Search Capability": {
        entityAValue: "Can search the web, also on the free plan",
        entityBValue: "Searches the internet for its answers; basic searches are practically unlimited on the free plan",
        winner: "b",
      },
      "Pricing (Pro Tier Monthly)": {
        entityAValue: "$20 a month, or $17 billed yearly",
        entityBValue: "$20 a month, or $17 billed yearly",
        winner: "tie",
      },
      "Code Execution Environment": {
        entityAValue: "Runs code to analyze data and make files, on every plan",
        entityBValue: "Perplexity Computer writes code and builds apps, on paid plans",
        winner: "a",
      },
      "Citation & Source Tracking": {
        entityAValue: "Links to its sources when it searches the web",
        entityBValue: "Numbered links to the original sources in each answer",
        winner: "b",
      },
      "API Availability": {
        entityAValue: "Yes, the Claude Platform, billed separately from the Pro plan",
        entityBValue: "Yes, paid by use",
        winner: "tie",
      },
      "Long-Form Content Generation": {
        entityAValue: "Documents open in a window beside the chat, on every plan",
        entityBValue: "Answers with sources; documents as DOCX or PDF files on paid plans",
        winner: "tie",
      },
    },
    dropKeyDifferences: ["Context Window Size"],
    keepAttributeSlugs: [
      "web-search-capability",
      "code-execution",
      "source-citations",
      "api-access",
      "free-tier-limitations",
    ],
    attributeUnits: { "free-tier-limitations": null },
    attributes: {
      "web-search-capability": {
        "Claude (by Anthropic)": { valueText: "Can search the web, also on the free plan", valueNumber: null, winner: false },
        "Perplexity AI": {
          valueText: "Searches the internet for its answers, on every plan",
          valueNumber: null,
          winner: true,
        },
      },
      "code-execution": {
        "Claude (by Anthropic)": { valueText: "Runs code to analyze data and make files, on every plan", valueNumber: null, winner: true },
        "Perplexity AI": {
          valueText: "Perplexity Computer writes code and builds apps, on paid plans",
          valueNumber: null,
          winner: false,
        },
      },
      "source-citations": {
        "Claude (by Anthropic)": { valueText: "Links to its sources when it searches the web", valueNumber: null, winner: false },
        "Perplexity AI": { valueText: "Numbered links to the original sources in each answer", valueNumber: null, winner: true },
      },
      "api-access": {
        "Claude (by Anthropic)": { valueText: "Yes, billed separately from the Pro plan", valueNumber: null, winner: false },
        "Perplexity AI": { valueText: "Yes, paid by use", valueNumber: null, winner: false },
      },
      "free-tier-limitations": {
        "Claude (by Anthropic)": {
          valueText: "A usage limit for each five-hour window and each week, with no fixed number of messages",
          valueNumber: null,
          winner: false,
        },
        "Perplexity AI": {
          valueText: "Practically unlimited basic searches, three Pro Searches a day and one Research query a month",
          valueNumber: null,
          winner: false,
        },
      },
    },
    entityText: {
      "Claude (by Anthropic)": {
        shortDesc: "Anthropic's AI assistant for writing, analysis, files and code, with a free plan.",
        bestFor: "People who write, work with long documents, make files or write code, and companies that build on an API.",
      },
      "Perplexity AI": {
        shortDesc: "An AI answer engine that searches the internet and shows numbered sources with its answers.",
        bestFor: "Researchers, students, journalists and anyone who wants to check where an answer came from.",
      },
    },
    prosCons: {
      "Claude (by Anthropic)": {
        "200,000-token context window enables processing of entire books or codebases":
          "Context window of up to 1 million tokens, depending on the model, which helps with long documents",
        "Superior reasoning and multi-step problem-solving abilities":
          "Makes Word, Excel, PowerPoint and PDF files in the chat, on every plan",
        "Strong code generation and debugging across 50+ programming languages":
          "Runs code in the chat to analyze data, on every plan",
        "Anthropic API available for enterprise integration and custom applications":
          "Has an API for companies that want to build their own tools",
        "Excels at nuanced writing, analysis, and creative tasks":
          "Longer results open in a window beside the chat, where you can keep changing them",
        "No real-time web search; relies on training data with April 2024 cutoff":
          "Searching the web counts toward the usage limit of a free account",
        "Does not provide source citations or clickable references":
          "Shows sources when it searches the web, not for answers it gives without searching",
        "No built-in code execution environment":
          "The free plan has a usage limit for each five-hour window and each week, with no fixed number of messages",
      },
      "Perplexity AI": {
        "Real-time web search available across all subscription tiers (free and Pro)":
          "Practically unlimited basic searches on the free plan",
        "Comprehensive source citations with clickable links and direct attribution":
          "Each answer has numbered links to the original sources",
        "Built-in Python code interpreter for live computation and data analysis":
          "The Pro plan makes documents, spreadsheets, presentations and HTML apps",
        "Fast, focused answers optimized for research and current information":
          "One Pro subscription includes AI models from several companies",
        "Copilot mode provides interactive refinement of searches and questions":
          "Follow-up questions stay in the same session, and projects group sessions by topic",
        "Smaller 127,000-token context window limits handling of very long documents":
          "With a long file, it picks out the most important parts instead of reading all of it",
        "Less sophisticated at complex abstract reasoning compared to Claude":
          "The free plan has three Pro Searches a day and one Research query a month",
        "No developer API available for enterprise applications":
          "The free plan can't make files or apps, and the API is paid for separately",
      },
    },
    faqAnswers: {
      "Which AI is better for research and fact-checking?":
        "Perplexity is built for it. It searches the internet for your question, and each answer has numbered links to the original sources, so you can check them. Claude can also search the web and links to its sources when it does. For either one, open the source before you rely on an answer.",
      "Which is better for software development?":
        "Claude fits it better. It runs code in the chat on every plan, and the Pro plan includes Claude Code, its coding tool. Perplexity Computer, on the paid plans, can also write code and build apps. Both have an API that developers can build on, and both charge for it by use.",
      "Can either AI access current information?":
        "Yes, both can. Perplexity searches the internet to answer, also on the free plan. Claude can search the web on the free plan too, and shows links to its sources when it does. In a company account, an administrator may have turned Claude's web search off.",
      "What's the cost difference between Claude and Perplexity?":
        "There is none on the Pro plans: both cost $20 a month, or $17 a month billed yearly. For heavier use, Claude has Max at $100 a month and Ultra at $200, and Perplexity has Max at $200 a month, or $167 billed yearly. Both have a free plan. Perplexity's has practically unlimited basic searches, three Pro Searches a day and one Research query a month. Claude's has a usage limit for each five-hour window and each week.",
      "Which can handle longer documents or books?":
        "Claude is the safer choice, because its limit is published. Anthropic lists a context window of up to 1 million tokens, depending on the model. The context window is how much text it can work with at once. With a long file, Perplexity picks out the most important parts instead of reading all of it. Free accounts of both limit how much you can upload or use.",
    },
    sources: [
      {
        claim: "Perplexity: how it reads long files",
        url: "https://www.perplexity.ai/help-center/en/articles/10354807-file-uploads",
      },
      {
        claim: "Perplexity Computer: writes code and builds apps, on paid plans",
        url: "https://www.perplexity.ai/help-center/en/articles/13837784-what-is-computer",
      },
      { claim: "Claude: Pro $20 a month or $17 billed yearly, Max $100, Ultra $200; what the free plan includes and how its limits work; Claude Code in Pro", url: CLAUDE_PRICING },
      { claim: "Claude: web search with citations, also on free accounts, and administrators' setting", url: CLAUDE_SEARCH },
      { claim: "Claude: code execution, and Word, Excel, PowerPoint and PDF files on every plan", url: CLAUDE_FILES },
      { claim: "Claude: context window of up to 1 million tokens, depending on the model", url: CLAUDE_CONTEXT },
      { claim: "Claude: artifacts open beside the chat, on every plan", url: CLAUDE_ARTIFACTS },
      { claim: "Perplexity: Pro $17 and Max $167 a month billed yearly", url: PERPLEXITY_PRICING },
      { claim: "Perplexity: Pro $20 and Max $200 billed monthly (October 2026)", url: PERPLEXITY_MONTHLY },
      { claim: "Perplexity: free plan limits, and an API paid by use", url: PERPLEXITY_PLANS },
      { claim: "Perplexity: searches the internet, with numbered links to sources", url: PERPLEXITY_HOW },
      { claim: "Perplexity: follow-ups, sessions and projects", url: PERPLEXITY_START },
      { claim: "Perplexity: documents, spreadsheets, presentations and HTML apps on paid plans", url: PERPLEXITY_ASSETS },
      { claim: "Perplexity: Pro includes models from several companies", url: PERPLEXITY_PRO },
    ],
    retiredClaims: [
      "200,000-token",
      "200K vs",
      "127,000",
      "127K",
      "57% larger",
      "April 2024",
      "completely lacks",
      "No built-in",
      "3 messages",
      "5 searches",
      "5 web searches",
      "unlimited messages",
      "Claude 3",
      "50+ programming languages",
      "300+ page",
      "Copilot mode",
      "no public API",
      "2025 Comparison",
    ],
  },
};
