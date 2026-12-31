// Microsoft Copilot vs ChatGPT (/compare/chatgpt-vs-copilot), checked Dec 31, 2026.
// The "Copilot" here is Microsoft Copilot, not GitHub Copilot.
//
// The page named models OpenAI has replaced (GPT-3.5, GPT-4o, o1, o3), gave a
// free limit of 40 messages in three hours, sold a "Copilot Pro" for $20 that is no
// longer on Microsoft's price list, and said ChatGPT can't work with Office files.
// User numbers, benchmark scores and the "exclusive license" had no current maker
// source. The table had a value for Copilot in only three rows.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const CHATGPT_PLANS = "https://learn.chatgpt.com/docs/pricing";
const CHATGPT_LIMITS = "https://chatgpt.com/pricing";
const CHATGPT_FREE = "https://chatgpt.com/plans/free/";
const CHATGPT_WEB = "https://learn.chatgpt.com/docs/web";
const CHATGPT_DOWNLOAD = "https://chatgpt.com/download/";
const CHATGPT_SHAREPOINT = "https://openai.com/business/plugins/microsoft-sharepoint/";
const CHATGPT_EXCEL = "https://chatgpt.com/apps/spreadsheets/";
const COPILOT_INDIVIDUALS = "https://www.microsoft.com/en-us/copilot/pricing/individuals";
const COPILOT_ENTERPRISE = "https://www.microsoft.com/en-us/copilot/pricing/enterprise";
const COPILOT_DIFFERENCE =
  "https://support.microsoft.com/en-us/microsoft-365-copilot/what-s-the-difference-between-microsoft-copilot-free-and-copilot-in-microsoft-365";
const COPILOT_LIMITS =
  "https://support.microsoft.com/en-us/microsoft-365-copilot/ai-credits-and-limits-for-microsoft-365-subscriptions";
const COPILOT_START = "https://support.microsoft.com/en-us/microsoft-copilot/getting-started-with-microsoft-copilot";
const COPILOT_APP = "https://support.microsoft.com/en-us/microsoft-365-copilot/what-is-microsoft-copilot-app";
const COPILOT_WINDOWS =
  "https://support.microsoft.com/en-us/microsoft-365-copilot/access-microsoft-365-copilot-on-windows";
const COPILOT_PHONE =
  "https://support.microsoft.com/en-us/microsoft-365-copilot/get-started-with-the-microsoft-365-copilot-mobile-app";
const COPILOT_MODELS = "https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/more-models-one-copilot/4559035";
const COPILOT_ADMIN = "https://learn.microsoft.com/en-us/microsoft-365/copilot/connect-to-ai-subprocessor";
const GITHUB_COPILOT = "https://docs.github.com/en/copilot/get-started/plans";

export const CHATGPT_VS_COPILOT: Record<string, CompareContentOverride> = {
  "chatgpt-vs-copilot": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    quickAnswerWinnerName: null,
    metaDescription:
      "ChatGPT is a service of its own. Microsoft Copilot is built into Microsoft 365 apps. Compare prices, free versions, files and business plans.",
    shortAnswer:
      "ChatGPT is OpenAI's assistant, a service of its own that you connect to other tools. Microsoft Copilot has its own app too. It is also built into Word, Excel, PowerPoint and Outlook, with a Microsoft 365 plan for individuals or a paid Copilot plan for companies. ChatGPT has an add-in for Word, Excel and PowerPoint that you install yourself. Both have a free version. ChatGPT Plus costs $20 a month. Microsoft 365 Personal, which includes Copilot and the Office apps, costs $9.99 a month, and Premium $19.99.",
    verdict:
      "Choose Microsoft Copilot if you already work in Word, Excel, PowerPoint and Outlook and want help built into those apps. Choose ChatGPT if you want an assistant that doesn't depend on one office suite, a free plan with unlimited text chats (subject to rules against abuse), or plugins for tools from several makers. For a company, start from where its files are: Microsoft 365 Copilot can answer from work files, emails and chats kept in Microsoft 365.",
    keyDifferences: {
      "Primary Access Method": {
        entityAValue: "Web, and apps for Windows, Mac, iPhone and Android",
        entityBValue: "Web, and apps for Windows, Mac, iPhone and Android; also in Edge and, on paid plans, in Microsoft 365 apps",
        winner: "tie",
      },
      "Base Model Capability": {
        entityAValue: "OpenAI's own models; Plus and Pro add advanced reasoning models",
        entityBValue: "Models from several companies, including OpenAI and Anthropic; which ones you get depends on plan and region",
        winner: "tie",
      },
      "Enterprise Integration": {
        entityAValue: "ChatGPT Business and Enterprise, with plugins for services such as SharePoint, Google Drive and Slack",
        entityBValue: "Works inside Microsoft 365 apps, and answers from work files, emails and chats with the business add-on",
        winner: "b",
      },
      "Free Tier Usage Limits": {
        entityAValue: "Unlimited text chats, subject to rules against abuse; limited uploads, images and voice",
        entityBValue: "Free, with no fixed numbers given; signing in adds longer chats, images and voice",
        winner: "tie",
      },
      "Monthly Subscription Cost": {
        entityAValue: "Go $8, Plus $20, Pro from $100",
        entityBValue: "Microsoft 365 Personal $9.99 or Premium $19.99, with the Office apps",
        winner: "tie",
      },
      "Document/File Integration": {
        entityAValue: "File uploads, an add-in for Word, Excel and PowerPoint, and a SharePoint and OneDrive plugin",
        entityBValue: "Built into Word, Excel, PowerPoint, Outlook and OneNote on paid plans",
        winner: "b",
      },
    },
    dropKeyDifferences: ["Global Monthly Active Users (2024)"],
    keepAttributeSlugs: [
      "monthly-subscription-cost",
      "free-tier-quality",
      "web-search",
      "primary-use-case",
      "third-party-integration-ecosystem",
    ],
    attributeUnits: { "monthly-subscription-cost": "USD" },
    attributes: {
      "monthly-subscription-cost": {
        ChatGPT: { valueText: "Free, or Go at $8, Plus at $20 and Pro from $100", valueNumber: 20, winner: false },
        "Microsoft Copilot": {
          valueText: "Free, or with Microsoft 365: Personal at $9.99 and Premium at $19.99",
          valueNumber: 19.99,
          winner: false,
        },
      },
      "free-tier-quality": {
        ChatGPT: {
          valueText: "Unlimited text chats, subject to rules against abuse; limited uploads, images, voice and deep research",
          valueNumber: null,
          winner: false,
        },
        "Microsoft Copilot": {
          valueText: "Chat on the web and in apps; signing in adds chat history, images, voice and longer chats",
          valueNumber: null,
          winner: false,
        },
      },
      "web-search": {
        ChatGPT: { valueText: "Yes, also on the free plan", valueNumber: null, winner: false },
        "Microsoft Copilot": { valueText: "Yes, answers draw on the web when you sign in with a personal account", valueNumber: null, winner: false },
      },
      "primary-use-case": {
        ChatGPT: { valueText: "General questions, writing, images and files, in one service of its own", valueNumber: null, winner: false },
        "Microsoft Copilot": { valueText: "General questions, and help inside Word, Excel, PowerPoint and Outlook", valueNumber: null, winner: false },
      },
      "third-party-integration-ecosystem": {
        ChatGPT: { valueText: "Plugins for services such as Google Drive, GitHub, Slack and SharePoint", valueNumber: null, winner: false },
        "Microsoft Copilot": { valueText: "Closest to Microsoft 365 apps and content; also has agents and plugins", valueNumber: null, winner: false },
      },
    },
    entityText: {
      ChatGPT: {
        shortDesc: "OpenAI's AI assistant for the web, computers and phones, with a free plan and paid plans from $8 a month.",
        bestFor: "People and teams who want one assistant that isn't tied to an office suite, and connect it to tools from several makers.",
      },
      "Microsoft Copilot": {
        shortDesc: "Microsoft's AI assistant, free on the web and in its app, and built into Microsoft 365 apps on paid plans.",
        bestFor: "People and companies who already work in Word, Excel, PowerPoint, Outlook and Teams.",
      },
    },
    prosCons: {
      ChatGPT: {
        "GPT-4o and o1 models deliver superior reasoning and complex problem-solving":
          "Advanced reasoning models on the Plus and Pro plans",
        "Available on web, iOS, Android, Mac, Windows, and via API for developers":
          "Works on the web and in apps for iPhone, Android, Mac and Windows, and OpenAI has an API for developers",
        "180M+ monthly users create massive ecosystem of shared prompts and guides":
          "The free plan has unlimited text chats, subject to rules against abuse",
        "Custom GPTs allow creation of specialized AI assistants for niche tasks":
          "Projects keep related chats, files and instructions together",
        "No forced ecosystem lock-in; works independently of other software":
          "Doesn't depend on an office suite, and connects to services such as Google Drive, GitHub and Slack",
        "Free tier limited to 40 messages every 3 hours with GPT-4":
          "File uploads, image creation, voice chats and deep research are limited on the free plan",
        "No native integration with Office documents—requires manual uploads or copy-paste":
          "In Word, Excel and PowerPoint it is an add-in you install yourself, and Outlook connects through a plugin",
        "Requires separate subscription in addition to Microsoft 365 for teams":
          "For a team on Microsoft 365, it is a second subscription, from $20 per user a month billed yearly",
      },
      "Microsoft Copilot": {
        "Built directly into Windows 11/12 taskbar—no separate app needed":
          "Comes installed on new Windows 11 PCs, and opens with the Copilot key",
        "Unlimited free daily usage in Windows and Bing (no message limits)":
          "The free version works on the web and in apps for computers and phones",
        "Native access to OneDrive, SharePoint, and Teams documents without uploading":
          "With the business add-on, it answers from work files, emails and chats you have access to",
        "Unified sign-on with Microsoft 365 accounts; admin controls for enterprise security":
          "Companies sign in with their work accounts, and administrators can turn some AI models on or off",
        "Integrated into Outlook, Excel, Word, PowerPoint for in-app assistance":
          "Works inside Word, Excel, PowerPoint, Outlook and OneNote with a Microsoft 365 plan for individuals",
        "Standard Copilot uses less advanced model than ChatGPT's GPT-4o; o1 not available":
          "Which models you can choose depends on your plan, your region and your organization",
        "Deeply tied to Microsoft ecosystem—limited value outside Office/Windows":
          "Much of its extra value depends on using Microsoft 365",
        "Copilot Pro ($20/month) still requires paid Microsoft 365 for full document integration":
          "On Microsoft 365 Family and Premium, only the subscription owner gets the AI features in the desktop apps",
      },
    },
    faqAnswers: {
      "Is ChatGPT or Copilot better for coding?":
        "It depends on which Copilot you mean. ChatGPT includes Codex, OpenAI's coding tool, with limited access on the free plan and more on Plus and Pro. GitHub Copilot is a separate product from the Microsoft Copilot on this page. It works inside code editors such as VS Code, and has a free plan and a Pro plan at $10 a month. If you mostly write code, compare those two. Microsoft Copilot is aimed at general questions and office work.",
      "Is Microsoft Copilot free?":
        "Yes, there is a free version on the web and in apps for Windows, Mac, iPhone and Android. Signing in with a personal account adds chat history, image creation, voice and longer chats. Copilot inside Word, Excel, PowerPoint, Outlook and OneNote needs a paid plan: for individuals Microsoft 365 Personal at $9.99 a month, or Premium at $19.99. For smaller companies, Microsoft 365 Copilot Business starts from $21 per user a month, paid yearly. The Microsoft 365 Copilot add-on for larger companies costs $30, paid yearly, on top of a qualifying Microsoft 365 plan.",
      "Does Copilot use ChatGPT?":
        "Not ChatGPT itself, but it can use models from the same maker. Microsoft says it brings models from several companies into Copilot. They include OpenAI, which makes ChatGPT, and Anthropic, which makes Claude. ChatGPT is OpenAI's own app for its models. Copilot is Microsoft's app, with its own features and its links to Microsoft 365.",
      "Which is better for business — ChatGPT or Copilot?":
        "Start from where your files and mail are. If your company runs on Microsoft 365, the Copilot add-on works inside the apps people already use and can answer from work files, emails and chats. Microsoft 365 Copilot Business, for smaller companies, starts from $21 per user a month. The add-on for larger companies costs $30, on top of a qualifying plan. Both are paid yearly. If your company uses tools from several makers, ChatGPT Business connects to them through plugins. It costs $20 per user a month billed yearly, or $25 billed monthly, from two users. ChatGPT Enterprise is priced on request.",
      "Can Copilot replace ChatGPT?":
        "For general questions and work in Microsoft 365 apps, it may. Both chat, make images and create files. ChatGPT may still suit you better if you use tools from several makers, want projects that keep chats and files together, or need its coding tool, Codex. Both have a free version, so you can try the same tasks in each before you pay.",
    },
    expertAnalysisReplacements: {
      "Microsoft Copilot and ChatGPT are the two most widely used AI assistants in 2026, and they are more entangled than their branding suggests: both are powered by OpenAI models under the hood. The difference lies in integration depth, free tier generosity, access to capabilities, and where each fits in the average user's workflow.":
        "Microsoft Copilot and ChatGPT are both general AI assistants with a free version. The main difference is where you use them. ChatGPT is a service of its own that you connect to other tools. Copilot has its own app too. It is also built into Word, Excel, PowerPoint and Outlook, with a Microsoft 365 plan for individuals or a paid Copilot plan for companies. For ChatGPT, you install an add-in for Word, Excel and PowerPoint yourself.",
      "ChatGPT (OpenAI, 2026): OpenAI's ChatGPT had over 200 million weekly active users as of early 2026, making it the most-used AI assistant globally. ChatGPT's tiers: Free (GPT-4o with usage limits, DALL·E image generation with limits, GPT-4o Voice mode), Plus ($20/month — unlimited GPT-4o access, priority during high demand, access to OpenAI's latest models including o1 and o3 reasoning models, advanced voice mode, and memory across conversations), Pro ($200/month — unlimited o1 Pro mode, highest priority, most compute-intensive tasks). ChatGPT's unique strengths: Advanced Data Analysis (Code Interpreter) allows file upload, Python execution, and chart generation directly in the chat window; the GPT Store provides access to thousands of custom GPTs built by the community; Projects feature (2025) allows persistent memory and file organization within dedicated workspaces; OpenAI API access for developers is the most widely used AI API globally. ChatGPT is also the gateway to OpenAI's o1 and o3 reasoning models — designed for mathematics, coding, and multi-step reasoning that standard GPT-4o cannot match. Weakness: ChatGPT has no deep integration with productivity software (no Word, Excel, Outlook access without additional setup).":
        "ChatGPT (December 2026): The free plan has unlimited text chats, subject to rules against abuse, with limits on file uploads, image creation, voice chats and deep research. Go costs $8 a month, Plus $20, and Pro starts at $100. For companies, ChatGPT Business costs $20 per user a month billed yearly, or $25 billed monthly, from two users. Projects keep related chats, files and instructions together. Plugins connect services such as Google Drive, GitHub, Slack and SharePoint, and there is an add-in for Word, Excel and PowerPoint. Which plugins you get depends on your plan and your company's settings.",
      "Microsoft Copilot (2026): Microsoft Copilot (formerly Bing Chat) is built on OpenAI GPT-4 and runs embedded in Windows 11, Microsoft Edge, Bing, and Microsoft 365. Key differentiation from ChatGPT: Copilot is free with no account required in the web version; Microsoft 365 Copilot ($30/user/month for enterprise) integrates AI directly into Word, Excel, PowerPoint, Outlook, Teams, and OneNote — the deepest productivity suite AI integration available. Copilot in Edge has real-time web access by default; it can summarize any web page you're viewing, compare products, analyze documents in the browser, and generate images via DALL·E 3. For Microsoft 365 users, Copilot is transformative: it drafts emails in Outlook, creates PowerPoint presentations from a Word document, summarizes Teams meeting recordings, and generates Excel formulas from natural language. Copilot Pro ($20/month for individuals) gives priority access to the latest GPT-4 models and Copilot integration in Office apps. Weakness: Copilot responses can include web citations that feel more constrained than ChatGPT's conversational depth; Copilot's code execution environment is more limited than ChatGPT's Advanced Data Analysis.":
        "Microsoft Copilot (December 2026): The free version works on the web and in apps for Windows, Mac, iPhone and Android. Signing in with a personal account adds chat history, image creation, voice and longer chats. Microsoft 365 Personal, at $9.99 a month, adds Copilot in Word, Excel, PowerPoint, Outlook and OneNote for the subscription owner, and Premium, at $19.99, raises the limits and adds the Researcher and Analyst agents. For smaller companies, Microsoft 365 Copilot Business starts from $21 per user a month, paid yearly. The Microsoft 365 Copilot add-on for larger companies costs $30, on top of a qualifying Microsoft 365 plan. It can answer from your work files, emails and chats. Copilot uses models from several companies, including OpenAI and Anthropic.",
      "1. Microsoft 365 integration: Copilot wins decisively — Excel, Word, Outlook, Teams":
        "1. Work in Word, Excel, PowerPoint and Outlook: Copilot is built into those apps on paid plans. ChatGPT has an add-in for Word, Excel and PowerPoint, and connects to Outlook through a plugin.",
      "2. Advanced reasoning (o1/o3): ChatGPT wins — only platform with full reasoning model access":
        "2. Models: ChatGPT runs on OpenAI's own models. Copilot offers models from several companies.",
      "3. Code execution / data analysis: ChatGPT wins — Code Interpreter is more capable":
        "3. Files: Both can create documents, spreadsheets and presentations. In both, what you get depends on the plan.",
      "4. Free tier accessibility: tie — both have capable free tiers":
        "4. Free version: Both have one. ChatGPT states unlimited text chats, subject to rules against abuse. Microsoft gives no fixed numbers.",
      "5. Real-time web access: Copilot wins (default on Edge); ChatGPT web search requires Plus":
        "5. Web answers: Both can use current information from the web.",
      "6. Custom GPTs and community plugins: ChatGPT wins — GPT Store":
        "6. Connected services: ChatGPT has plugins. Copilot has agents and plugins of its own.",
      "7. Enterprise deployment: Copilot wins — M365 Copilot for enterprise is the default enterprise AI platform":
        "7. Companies: Copilot suits a company that already runs on Microsoft 365. ChatGPT Business suits one that uses tools from several makers.",
    },
    sources: [
      {
        claim: "Microsoft 365 Copilot Business: from $21 per user a month, paid yearly",
        url: "https://www.microsoft.com/en-us/copilot/pricing/business",
      },
      {
        claim: "ChatGPT: plugin for Outlook email",
        url: "https://openai.com/business/plugins/microsoft-outlook-email/",
      },
      {
        claim: "ChatGPT: add-in for Word, Excel and PowerPoint, on every plan",
        url: "https://help.openai.com/en/articles/20001526-chatgpt-for-word",
      },
      { claim: "ChatGPT: Go $8, Plus $20, Pro from $100; Business $20 per user a month billed yearly or $25 monthly; Enterprise on request", url: CHATGPT_PLANS },
      { claim: "ChatGPT: free plan with unlimited text chats and limited uploads, images, voice, deep research and Codex; reasoning models on Plus", url: CHATGPT_LIMITS },
      { claim: "ChatGPT: web search on the free plan", url: CHATGPT_FREE },
      { claim: "ChatGPT: projects, and plugins such as Google Drive, GitHub or Slack", url: CHATGPT_WEB },
      { claim: "ChatGPT: apps for Windows, Mac, iPhone and Android", url: CHATGPT_DOWNLOAD },
      { claim: "ChatGPT: SharePoint and OneDrive plugin", url: CHATGPT_SHAREPOINT },
      { claim: "ChatGPT for Excel: builds and edits spreadsheets", url: CHATGPT_EXCEL },
      { claim: "Microsoft 365 Personal $9.99 and Premium $19.99 a month, with Copilot", url: COPILOT_INDIVIDUALS },
      { claim: "Microsoft 365 Copilot add-on: $30 per user a month, paid yearly, with a qualifying plan", url: COPILOT_ENTERPRISE },
      { claim: "Copilot: what the free version, the plans for individuals and the business add-on include", url: COPILOT_DIFFERENCE },
      { claim: "Copilot: limits by plan, without fixed numbers", url: COPILOT_LIMITS },
      { claim: "Copilot: apps, Home, Chat and Cowork, and signing in", url: COPILOT_START },
      { claim: "Copilot: work and personal accounts, and creating Word, Excel and PowerPoint files", url: COPILOT_APP },
      { claim: "Copilot: installed on new Windows 11 PCs, and the Copilot key", url: COPILOT_WINDOWS },
      { claim: "Copilot: phone app, agents and plugins, and information from the web", url: COPILOT_PHONE },
      { claim: "Copilot: a choice of models from several companies, including Anthropic and OpenAI", url: COPILOT_MODELS },
      { claim: "Copilot: administrators can turn Anthropic's models on or off, and they aren't offered everywhere", url: COPILOT_ADMIN },
      { claim: "GitHub Copilot: free plan, and Pro at $10 a month", url: GITHUB_COPILOT },
    ],
    retiredClaims: [
      "40 messages",
      "GPT-3.5",
      "GPT-4",
      "GPT-5.2",
      "o1",
      "180 million",
      "180M+",
      "100 million+",
      "200 million",
      "$13 billion",
      "exclusive license",
      "Copilot Pro",
      "Windows 11/12",
      "$60/user",
      "$200",
      "GPT Store",
      "Custom GPT",
      "copilot.microsoft.com",
      "gold standard",
    ],
  },
};
