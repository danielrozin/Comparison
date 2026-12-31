import { buildHostingerPage, HOSTINGER_URLS } from "./hostinger-facts";

/**
 * Google Workspace vs Hostinger Email, 24 December 2026.
 * - hostinger.com/business-email, 48 months up front, per mailbox: Starter $0.39 ($18.72, renews $1.59), Standard $0.99
 *   ($47.52, renews $2.79), Premium $1.99 ($95.52, renews $3.99); 5, 20 and 50 GB; calendar on every plan.
 * - Google Workspace admin help (17 December 2026): Starter $7 a user a month on the annual plan ($8.40 flexible),
 *   Standard $14 ($16.80), Plus $22 ($26.40); 14-day trial. Starter 30 GB, Standard 2 TB a user, pooled.
 */
const GW_PLANS = "https://knowledge.workspace.google.com/admin/billing/compare-flexible-and-annual-fixed-term-payment-plans";
const GW_PRICING = "https://workspace.google.com/pricing";

export const GOOGLE_WORKSPACE_VS_HOSTINGER_EMAIL = buildHostingerPage({
  slug: "google-workspace-vs-hostinger-email",
  title: "Google Workspace vs Hostinger Email",
  updatedAt: "2026-12-31T00:00:00Z",
  shortAnswer:
    "Pick Hostinger if you only need email on your own domain: Starter costs $18.72 per mailbox for four years, and Standard $47.52 with 20 GB. Pick Google Workspace if your team works in Docs, Drive and Meet, or if you already like Gmail: Business Starter is $84 per user a year, with a one-year commitment and 30 GB each. For five people over four years, that is $237.60 for Hostinger Standard or $1,680 for Workspace. Prices as of December 2026.",
  verdict:
    "They solve different problems. Hostinger is a mailbox with a calendar. Google Workspace is an office suite that includes a mailbox, and is worth the price only if you use the rest.\n\nPrices as of December 2026, before tax.",
  a: {
    id: "google-workspace",
    name: "Google Workspace",
    shortDesc: "Gmail on your domain with Docs, Drive, Meet and Calendar; Business Starter $7 per user a month with a one-year commitment.",
    pros: ["Docs, Sheets, Drive and Meet included", "30 GB per user on Starter, 2 TB on Standard", "14-day free trial"],
    cons: ["$84 per user a year at the least", "$8.40 a month if you don't commit to a year", "More than you need for email alone"],
    bestFor: "Teams that share files and meet online",
  },
  b: {
    id: "hostinger-email",
    name: "Hostinger Email",
    shortDesc: "Business mailboxes on your domain, from $0.39 a month on 48 months, with a calendar.",
    pros: ["$18.72 per mailbox for four years on Starter", "Calendar on every plan", "30-day money-back guarantee"],
    cons: ["No documents, file storage or video calls", "5 GB per mailbox on Starter", "Standard renews at $2.79 a month"],
    bestFor: "Small businesses that only need email",
  },
  rows: [
    ["price", "Cheapest plan", "Pricing", "$7 per user a month, one-year commitment", "$0.39 per mailbox a month, 48 months up front"],
    ["storage", "Storage on it", "Features", "30 GB per user, shared by the team", "5 GB per mailbox"],
    ["suite", "Documents, files and video calls", "Features", "Included", "No"],
    ["renewal", "Renewal", "Pricing", "No higher renewal price listed", "Starter $1.59, Standard $2.79 a month"],
    ["next", "Next plan up", "Pricing", "Business Standard $14, 2 TB per user", "Standard $0.99, 20 GB"],
    ["calendar", "Calendar", "Features", "Yes", "Yes, but you can't share it"],
    ["ai", "AI help with writing", "Features", "Gemini in Gmail; in Docs from Business Standard", "From Standard"],
    ["trial", "Trial", "Terms", "14 days", "30-day money-back guarantee"],
  ],
  takeaways: [
    "One Google Workspace Starter user costs $84 a year. One Hostinger Standard mailbox costs $47.52 for four.",
    "Workspace adds Docs, Sheets, Drive and Meet. Hostinger gives you email and a calendar.",
    "Workspace Starter has 30 GB per user. Hostinger has 5, 20 or 50 GB per mailbox.",
    "Hostinger's prices rise at renewal: Standard goes from $0.99 to $2.79 a month, still under half of Workspace Starter.",
    "If your team lives in Google Docs already, a cheaper mailbox won't replace them.",
  ],
  costTable: [
    "| Cost for five people | Google Workspace Starter | Hostinger Standard |",
    "| --- | --- | --- |",
    "| Four years | $1,680 | $237.60 |",
    "| What you pay first | $35 a month | $237.60 up front |",
    "| Each year after, at today's renewal price | $420 | $167.40 (listed for another 48 months) |",
    "| Storage in total | 150 GB | 100 GB |",
    "",
    "*Table: list prices, December 2026, before tax. Workspace is with a one-year commitment, paid monthly.*",
  ],
  body: `## Do you need more than email?

This decides it. If people in your business share files, write together or hold video calls, you would have to buy those elsewhere next to Hostinger. If you send quotes and answer customers, a mailbox is enough.

## Mail apps

Hostinger now mostly calls its product Hostinger Mail. Its mailboxes work in ordinary mail apps such as Outlook and Apple Mail, so you don't have to use its webmail. There is a Hostinger app for iPhone, and the company says one for Android is coming. What you don't get is Google's admin controls and shared drives.

## Moving later

Email moves more easily than files. Both offer tools to bring old mail across, and because the address is on your own domain, it stays the same if you change provider.`,
  picks: [
    "**Pick Hostinger Starter if** you want one or two addresses such as info@ for the least money.",
    "**Pick Hostinger Standard if** you want more room and AI help with replies.",
    "**Pick Google Workspace Starter if** your team uses Docs, Drive and Meet every day.",
    "**Pick Google Workspace Standard if** you store a lot: 2 TB per user for $14 a month.",
  ],
  faqs: [
    {
      question: "Is Hostinger Email cheaper than Google Workspace?",
      answer:
        "Yes. Hostinger Standard is $47.52 per mailbox for four years, and Workspace Starter is $84 per user for one. Hostinger's price is for 48 months paid up front, as of December 2026.",
    },
    {
      question: "Does Hostinger Email include Docs or Drive?",
      answer:
        "No. You get email, contacts and a calendar. For shared documents and video calls you need another service, or Google Workspace.",
    },
    {
      question: "Can I use my own domain with both?",
      answer:
        "Yes. Both give you addresses on your domain. Hostinger's Premium email plan also includes a domain free for the first year.",
    },
    {
      question: "How much storage do I get?",
      answer:
        "Hostinger gives 5, 20 or 50 GB per mailbox depending on the plan. Google Workspace gives 30 GB per user on Starter and 2 TB on Standard, shared across the team.",
    },
    {
      question: "Which is better for a one-person business?",
      answer:
        "Hostinger if you only need a professional address. Google Workspace if you also want shared documents and video calls in one account.",
    },
  ],
  related: [{ slug: "hostinger-reach-vs-mailchimp", title: "Hostinger Reach vs Mailchimp" }],
  sources: [
    { name: "Hostinger: Business email", url: HOSTINGER_URLS.email, description: "Starter, Standard and Premium prices for 48 months, renewals, storage and calendar." },
    { name: "Google Workspace: Payment plans", url: GW_PLANS, description: "Starter $7, Standard $14 and Plus $22 per user a month with a one-year commitment; higher prices without one." },
    { name: "Google Workspace: Pricing", url: GW_PRICING, description: "What each Workspace plan includes, storage and the 14-day trial." },
  ],
  keyFact: "Hostinger Standard is $47.52 per mailbox for four years; Workspace Starter is $84 per user for one.",
  winnerReason: "Hostinger for email alone; Google Workspace for teams that use Docs, Drive and Meet.",
  dataPoints: 28,
  metaTitle: "Google Workspace vs Hostinger Email",
  metaDescription:
    "Google Workspace vs Hostinger Email in December 2026: $1,680 against $237.60 for five people over four years, storage, and what you give up.",
});
