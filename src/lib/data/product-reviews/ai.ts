import type { ProductReview } from "./types";

/** Renamed Grok Build on 30 November 2026. People still search for Cursor, so the address keeps that name. */
export const CURSOR_REVIEW: ProductReview = {
  slug: "cursor",
  verdict:
    "Cursor is now called Grok Build. The maker says the core of the app is unchanged: a code editor with AI built in, and a second window for running agents. Buying it is different. New customers buy The X Subscription, one plan for Grok Build and the Grok assistant, and need its $30 plan or higher to use Claude, GPT or Gemini models, which are billed on top. If you have an older Cursor plan, you keep it until you switch or cancel.",
  goodFit: [
    "You come from VS Code: it brings over your settings, shortcuts and extensions",
    "You want to hand over whole tasks and check the result",
    "You already have an older Cursor plan",
  ],
  lookElsewhere: [
    "You want Claude or GPT models included in the price of a new plan",
    "You depend on a VS Code extension that is only in Microsoft's marketplace",
    "Your company needs audit logs or automatic user setup below the Enterprise plan",
  ],
  beforeYouStart: [
    {
      title: "Other companies' models cost extra",
      text: "On the new plans they work from Premium up. You pay the model maker's list price from credit that you add in advance. Teams also pay a small fee on most of these models.",
      sources: ["models"],
    },
    {
      title: "The $8 plan leaves out the agents in the cloud",
      text: "Plus also has no automations, no Bugbot, which reviews code, and no models from other companies, and you can't use your own API keys.",
      sources: ["plans"],
    },
    {
      title: "One allowance covers two products",
      text: "On paid plans, one weekly allowance for the maker's own models covers both Grok Build and the Grok assistant.",
      sources: ["plans"],
    },
    {
      title: "Extensions come from another store",
      text: "It uses the Open VSX store, not Microsoft's marketplace. The maker says most popular extensions are there, and offers its own versions of some others, but check yours.",
      sources: ["extensions", "store"],
    },
  ],
  plans: [
    { name: "Free", price: "$0", gets: "Limited use, the maker's own models only" },
    { name: "Plus", price: "$8", gets: "More use, the maker's own models only" },
    { name: "Premium", price: "$30", gets: "4 times the use of Plus, agents in the cloud; other companies' models, billed on top" },
    { name: "Super", price: "$100", gets: "15 times the use of Plus" },
    { name: "Ultra", price: "$200", gets: "50 times the use of Plus" },
  ],
  plansNote:
    "US prices a month, billed monthly, before tax. Paid yearly they are $80, $300, $1,000 and $2,000 a year. Teams start at $30 a seat a month, billed monthly only.",
  plansSources: ["subscription", "plans", "models"],
  versus: {
    "cursor-vs-copilot":
      "Choose Cursor to move to an editor built around agents. Choose GitHub Copilot to add AI to the editor you have.",
    "cursor-vs-claude-code":
      "Choose Cursor to write code with suggestions as you type. Choose Claude Code to hand over tasks from the terminal, your own editor, a desktop app or the browser.",
    "claude-vs-cursor": "Choose Cursor for writing code in an editor. Choose Claude for writing, research and questions as well as code.",
    "cursor-vs-jetbrains":
      "Choose Cursor for an editor built around AI agents. Choose JetBrains for an editor made for one language, such as Java or Python, which has AI agents too.",
  },
  sources: {
    rename: { name: "Grok: Cursor is now Grok Build", url: "https://grok.com/news/cursor-is-now-grok-build" },
    subscription: { name: "Grok Docs: The X Subscription pricing", url: "https://docs.grok.com/x-subscription/pricing" },
    plans: {
      name: "Grok Build Docs: Pricing and plans",
      url: "https://docs.grok.com/build/agents-window/help/account-and-billing/pricing",
    },
    models: {
      name: "Grok Build Docs: Models and pricing",
      url: "https://docs.grok.com/build/agents-window/models-and-pricing",
    },
    extensions: {
      name: "Grok Build Docs: Migrate from VS Code",
      url: "https://docs.grok.com/build/agents-window/help/getting-started/migrate-vscode",
    },
    store: {
      name: "Grok Build Docs: Extensions",
      url: "https://docs.grok.com/build/agents-window/help/customization/extensions",
    },
    teams: {
      name: "Grok Build Docs: Teams and Enterprise",
      url: "https://docs.grok.com/build/agents-window/enterprise/teams-vs-enterprise",
    },
  },
  checkedOn: "2026-12-31",
  publishedAt: "2026-12-31",
  updatedAt: "2026-12-31",
  metaDescription:
    "Cursor review: what changed when it became Grok Build, what each plan leaves out, who should switch, and how it compares with four rivals.",
};
