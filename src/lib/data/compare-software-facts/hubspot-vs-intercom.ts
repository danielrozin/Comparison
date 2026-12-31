// HubSpot vs Intercom (/compare/hubspot-vs-intercom), checked Dec 31, 2026.
//
// The page gave HubSpot's entry price as "$45/month (Professional)": Starter is $20 per seat,
// Professional $90 or $100. It said the free plan has unlimited contacts (1,000 is the limit)
// and no live chat (it has it), and that Intercom has no email campaigns (it sells them by
// use). App counts for HubSpot were too low (500+; its marketplace lists over 2,700) and we
// found none for Intercom. The company Intercom has been called Fin since May 12, 2026; the
// helpdesk is still called Intercom.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const HUBSPOT_SERVICE = "https://www.hubspot.com/pricing/service";
const HUBSPOT_FREE = "https://www.hubspot.com/pricing/crm";
const HUBSPOT_KB = "https://knowledge.hubspot.com/knowledge-base/create-and-customize-knowledge-base-articles";
const HUBSPOT_OBJECTS = "https://knowledge.hubspot.com/records/understand-objects";
const HUBSPOT_APPS = "https://ecosystem.hubspot.com/marketplace/explore/products?eco_PRODUCT_TYPE=APP";
const HUBSPOT_PHONE = "https://www.hubspot.com/products/mobile";
const INTERCOM_PLANS = "https://www.intercom.com/help/en/articles/9061614-fin-and-intercom-plans-explained";
const INTERCOM_FAQ = "https://www.intercom.com/help/en/articles/8344190-pricing-faqs";
const INTERCOM_RENAMED = "https://www.intercom.com/blog/today-intercom-becomes-fin";
const INTERCOM_PHONE =
  "https://www.intercom.com/help/en/articles/447-respond-to-users-and-visitors-on-the-go-with-the-intercom-conversations-app";
const INTERCOM_HUBSPOT = "https://www.intercom.com/help/en/articles/2128216-hubspot-app";

const HUBSPOT_ENTRY = "$20 per seat a month (Service Hub Starter, list price); free for up to 2 users";
const INTERCOM_ENTRY = "$39 per seat a month (Essential), or $29 billed yearly";
const HUBSPOT_AI = "Customer Agent answers customers and uses 50 HubSpot Credits per resolved conversation, or $0.50 once your plan's credits run out";
const INTERCOM_AI = "Fin answers customers and costs from $0.99 per outcome, on top of the seats";

export const HUBSPOT_VS_INTERCOM: Record<string, CompareContentOverride> = {
  "hubspot-vs-intercom": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaDescription:
      "HubSpot or Intercom? Seat prices, free plans, live chat, email campaigns, AI agents and phone apps compared, from the makers' own pages.",
    shortAnswer:
      "HubSpot keeps marketing, sales and customer service on one set of customer records, and has a free plan for up to 2 users. Intercom is a helpdesk: one inbox for chat, email and other messages, with an AI agent called Fin. For support work, HubSpot Service Hub Starter lists at $20 per seat a month, and Intercom Essential costs $39, or $29 billed yearly. The company behind Intercom renamed itself Fin in May 2026, but the helpdesk keeps the name Intercom.",
    verdict:
      "Choose HubSpot if sales and marketing need the same customer records as support, or if you want to start free. Expect a jump in price: Service Hub Professional costs $90 per seat a month with an annual commitment, or $100 without, plus a one-time $1,500 onboarding fee. Choose Intercom if answering customers is the job, and you want chat, tickets and a public help center on the first plan. Its workflows need Advanced, at $99 per seat a month or $85 billed yearly, and the AI agent is charged for each outcome.",
    quickAnswerTldr:
      "HubSpot covers marketing, sales and service, and starts free for up to 2 users. Intercom does one job, customer support, in a shared inbox with an AI agent.",
    quickAnswerKeyFact:
      "HubSpot's free plan allows 2 users and 1,000 contacts. Intercom has no free plan, only a 14-day trial.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason:
      "They do different jobs. HubSpot fits teams that sell and market as well as support, and Intercom fits teams that mainly answer customers.",

    keyDifferences: {
      "Primary Focus": {
        entityAValue: "Customer records shared by marketing, sales and service tools",
        entityBValue: "A helpdesk: one shared inbox for customer conversations, with an AI agent",
        winner: "tie",
      },
      "Starting Price (2026)": {
        label: "Starting Price",
        entityAValue: HUBSPOT_ENTRY,
        entityBValue: INTERCOM_ENTRY,
        winner: "a",
      },
      "Built-in Email Marketing": {
        label: "Email Campaigns",
        entityAValue: "Yes, with 2,000 emails a month on the free plan, which carry HubSpot's branding",
        entityBValue: "Yes, charged by the number of emails you send",
        winner: "a",
      },
      "Live Chat & Messaging": {
        label: "Live Chat",
        entityAValue: "On every plan, the free one included; HubSpot's branding goes away on paid plans",
        entityBValue: "On every plan, in the same inbox as email, WhatsApp, SMS and phone calls, which cost extra by use",
        winner: "tie",
      },
      "Sales Pipeline Management": {
        label: "Tracking Sales",
        entityAValue: "Yes: deals move through stages you set",
        entityBValue: "Not among the features of its plans",
        winner: "a",
      },
      "Customer Knowledge Base": {
        label: "Help Center for Customers",
        entityAValue: "Needs Service Hub Professional or Enterprise",
        entityBValue: "Public help center on every plan; private and multilingual from Advanced",
        winner: "b",
      },
      "API Integrations Available (2026)": {
        label: "AI Agent",
        entityAValue: HUBSPOT_AI,
        entityBValue: INTERCOM_AI,
        winner: "tie",
      },
    },

    keepAttributeSlugs: [
      "starting-monthly-price",
      "live-chat-availability",
      "email-marketing-automation",
      "free-plan-available",
      "ai-powered-automation-features",
      "mobile-app-quality",
    ],
    attributeNames: {
      "email-marketing-automation": "Email Campaigns",
      "ai-powered-automation-features": "AI Agent",
      "mobile-app-quality": "Phone App",
    },
    attributes: {
      "starting-monthly-price": {
        HubSpot: { valueText: HUBSPOT_ENTRY, valueNumber: 20, winner: true },
        Intercom: { valueText: INTERCOM_ENTRY, valueNumber: 39, winner: false },
      },
      "live-chat-availability": {
        HubSpot: { valueText: "On every plan; HubSpot's branding on the free one", winner: false },
        Intercom: { valueText: "In the same inbox as email and WhatsApp, on every plan", winner: false },
      },
      "email-marketing-automation": {
        HubSpot: { valueText: "Yes; 2,000 emails a month on the free plan, with HubSpot's branding", winner: true },
        Intercom: { valueText: "Yes, charged by the number of emails you send", winner: false },
      },
      "free-plan-available": {
        HubSpot: { valueText: "Yes: up to 2 users and 1,000 contacts, with no time limit", winner: true },
        Intercom: { valueText: "No; 14-day trial without a card", winner: false },
      },
      "ai-powered-automation-features": {
        HubSpot: { valueText: HUBSPOT_AI, winner: false },
        Intercom: { valueText: INTERCOM_AI, winner: false },
      },
      "mobile-app-quality": {
        HubSpot: { valueText: "Contacts, deals, tasks, calls, meetings and reports", winner: true },
        Intercom: {
          valueText: "Replies, notes and handing over; pictures but no other files, no new tickets or reports, and no new features planned",
          winner: false,
        },
      },
    },

    entityText: {
      HubSpot: {
        shortDesc: "Customer records with marketing, sales and service tools built around them.",
        bestFor: "Companies where marketing, sales and support need to see the same customer, and small teams that want to start free.",
      },
      Intercom: {
        shortDesc: "A customer support helpdesk with a shared inbox and an AI agent, made by the company now called Fin.",
        bestFor: "Support teams, above all at software and online businesses, that answer customers by chat and email all day.",
      },
    },
    prosCons: {
      HubSpot: {
        "Comprehensive CRM with sales pipeline management and forecasting":
          "Contacts, companies, deals and support tickets are linked to each other",
        "Integrated email marketing automation with segmentation and workflows":
          "Email campaigns come from the same place as sales and support",
        "500+ native integrations covering most business tools": "More than 2,700 apps in its marketplace (December 2026)",
        "Free tier available for startups and small teams": "Free plan for up to 2 users and 1,000 contacts, live chat included",
        "Strong reporting and analytics across all modules": "Its phone app covers deals, calls, meetings and reports",
        "Lower-tier plans lack advanced live chat and messaging features":
          "Chatbots are limited on Free and Starter, and a help center needs Service Hub Professional",
        "Steeper learning curve due to broad feature set": "A long menu, as it covers marketing, sales and service at once",
        "Can be expensive at enterprise scale with many users":
          "Service Hub Professional is $90 or $100 per seat, plus a one-time $1,500 onboarding fee",
      },
      Intercom: {
        "Industry-leading real-time messaging and chat experience": "Chat, email and tickets in one shared inbox, on every plan",
        "AI-powered routing and automated resolution (Intercom Copilot)":
          "Fin, its AI agent, is on every plan. You don't pay when it can't answer, but handoffs you build into its instructions are charged",
        "Strong customer engagement features with targeted in-app messaging":
          "Public help center on every plan",
        "Lower starting price point ($39/month vs $45)": "No minimum number of seats, and a 14-day trial without a card",
        "Excellent for SaaS and mobile-first companies": "Connects to HubSpot, so leads from chats can become contacts there",
        "Not designed as a primary CRM or sales pipeline tool": "Its plans don't include tools to follow deals",
        "Limited email marketing automation compared to dedicated platforms":
          "Email campaigns, SMS, WhatsApp and phone calls are charged by use, on top of the seats",
        "Fewer integrations than HubSpot (250 vs 500+)": "The phone app is in maintenance mode and can't create tickets or show reports",
      },
    },

    faqAnswers: {
      "Can I use HubSpot and Intercom together?":
        "Yes. Intercom's HubSpot app sends leads and users from Intercom to HubSpot as contacts, in that direction only. For both directions, Intercom points to a second app, Data Sync by HubSpot. Fin, Intercom's AI agent, can also work on top of HubSpot without Intercom's own helpdesk.",
      "Which platform is better for customer support teams?":
        "Intercom, if support is all you need: chat, email, tickets and a public help center are on its first plan. HubSpot Service Hub has live chat and tickets too, but its help center needs Professional, at $90 per seat a month with an annual commitment or $100 without. HubSpot makes more sense when support should see the same records as sales and marketing.",
      "Does HubSpot have better email marketing than Intercom?":
        "For most teams, yes. Email campaigns are a core part of HubSpot, and the free plan includes 2,000 emails a month with HubSpot's branding. Intercom can send campaigns too, but charges by the number of emails, and they are a side feature of a support tool.",
      "Is there a free option for either platform?":
        "HubSpot has one: up to 2 users, 1,000 contacts and 2,000 emails a month, with live chat and support tickets, and no time limit. Deals, tickets and other records share a separate limit of 1,000. Intercom has no free plan, only a 14-day trial that needs no card. Young companies can apply for a discount under its Early Stage program.",
      "Which platform scales better for enterprise teams?":
        "It depends on who will use it. HubSpot's Enterprise plans start at $150 per seat a month for Service Hub or Sales Hub, plus a one-time $3,500 onboarding fee. Intercom Expert costs $139 per seat a month, or $132 billed yearly, and adds response-time targets, HIPAA support and several brands. With Intercom, also count the AI agent, from $0.99 per outcome.",
    },

    sources: [
      { claim: "HubSpot: Customer Agent uses 50 credits per resolved conversation", url: "https://legal.hubspot.com/hubspot-product-and-services-catalog" },
      { claim: "HubSpot Service Hub: Starter $20 list, Professional $90 or $100 plus $1,500, Enterprise from $150 plus $3,500; live chat on every plan; Customer Agent and credits", url: HUBSPOT_SERVICE },
      { claim: "HubSpot free plan: 2 users, 1,000 contacts, 2,000 emails a month, live chat, tickets", url: HUBSPOT_FREE },
      { claim: "HubSpot: the knowledge base needs Service Hub Professional or Enterprise", url: HUBSPOT_KB },
      { claim: "HubSpot: contacts, companies, deals and tickets, and how they link", url: HUBSPOT_OBJECTS },
      { claim: "HubSpot marketplace: number of apps in December 2026", url: HUBSPOT_APPS },
      { claim: "HubSpot: phone app", url: HUBSPOT_PHONE },
      { claim: "Intercom: Essential $39 or $29, Advanced $99 or $85, Expert $139 or $132 per seat, Fin from $0.99 per outcome, what each plan includes", url: INTERCOM_PLANS },
      { claim: "Intercom: no free plan, 14-day trial, no minimum number of seats, campaigns charged by use", url: INTERCOM_FAQ },
      { claim: "Intercom: the AI agent is charged once per conversation at most, and works with other helpdesks", url: "https://www.intercom.com/pricing" },
      { claim: "The company Intercom became Fin on May 12, 2026; the helpdesk kept its name", url: INTERCOM_RENAMED },
      { claim: "Intercom: what the phone app can and can't do", url: INTERCOM_PHONE },
      { claim: "Intercom's HubSpot app: contacts in one direction", url: INTERCOM_HUBSPOT },
    ],
    retiredClaims: ["$45", "500+", "250+", "unlimited contacts", "unlimited free", "industry-leading", "best-in-class", "live chat requires paid"],
  },
};
