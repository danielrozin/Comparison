import type { ProductReview } from "./types";

export const FIGMA_REVIEW: ProductReview = {
  slug: "figma",
  verdict:
    "Figma is made for designing screens together: the whole team works on one canvas in the browser, and people who only look are free. The free plan is fine for learning and tight for work, with three design files in total. Phones are for viewing and commenting, not for designing.",
  goodFit: [
    "You design apps or websites as a team",
    "Clients and colleagues need to look and comment: View seats are free",
    "Your team mixes Windows, Mac, Linux and ChromeOS, because it runs in the browser",
  ],
  lookElsewhere: [
    "You mostly make posts and flyers from templates: Figma Buzz does this, but it is still in beta",
    "You retouch photos in detail",
    "You often work without a connection, when you can't open files that aren't already loaded",
  ],
  beforeYouStart: [
    {
      title: "Three design files means three in total",
      text: "The free Starter plan holds 3 files across Figma Design and Figma Sites together, plus 3 FigJam whiteboards and 3 slide decks. Drafts are unlimited, but other people can only view them.",
      sources: ["starter"],
    },
    {
      title: "You pay by what each person does",
      text: "On Professional, a Full seat for designing is $16 a month billed yearly. A Dev seat, for developers, is $12 and a Collab seat, for whiteboards and slides, is $3. View seats are free.",
      sources: ["professional", "professionalHelp", "monthly"],
    },
    {
      title: "Shared libraries start at Professional",
      text: "Starter has no team libraries, keeps 30 days of version history, and doesn't include Dev Mode, where developers read sizes and code from a design.",
      sources: ["starter", "compare"],
    },
    {
      title: "AI use is counted in credits",
      text: "Starter has 500 credits a month, up to 150 a day. A Full seat on Professional has 3,000.",
      sources: ["credits"],
    },
  ],
  plans: [
    { name: "Starter", price: "$0", gets: "3 Design and Sites files, unlimited drafts, 30 days of version history" },
    { name: "Professional", price: "$16", gets: "Team libraries, Dev Mode, full version history" },
    { name: "Organization", price: "$55", gets: "Branching: try changes in a copy of a file, then merge them back" },
    { name: "Enterprise", price: "$90", gets: "Separate workspaces for teams, automatic seat management, more AI credits per Full seat" },
  ],
  plansNote: "Per Full seat a month, billed yearly, before tax. Billed monthly, Professional is $20.",
  plansSources: ["professional", "organization", "compare", "monthly", "credits"],
  versus: {
    "figma-vs-sketch": "Choose Figma if anyone who designs uses Windows or Linux. Choose Sketch if every designer has a Mac and wants files on their own disk.",
    "canva-vs-figma": "Choose Figma for apps and websites. Choose Canva for posts, slides and marketing material from templates.",
    "figma-vs-photoshop": "Choose Figma for screens. Choose Photoshop for pictures.",
  },
  sources: {
    professional: { name: "Figma: Professional plan", url: "https://www.figma.com/professional/" },
    professionalHelp: {
      name: "Figma Help: Professional plan overview",
      url: "https://help.figma.com/hc/en-us/articles/13839214115607-Professional-plan-overview",
    },
    organization: { name: "Figma: Organization and Enterprise plans", url: "https://www.figma.com/organization/" },
    starter: {
      name: "Figma Help: Starter plan overview",
      url: "https://help.figma.com/hc/en-us/articles/13838684089751-Starter-plan-overview",
    },
    compare: {
      name: "Figma Help: Compare plans and features",
      url: "https://help.figma.com/hc/en-us/articles/360040328273-Compare-Figma-plans-and-features",
    },
    credits: {
      name: "Figma Help: How AI credits work",
      url: "https://help.figma.com/hc/en-us/articles/33459875669015-How-Figma-AI-credits-work",
    },
    buzz: {
      name: "Figma Help: Guide to Figma Buzz",
      url: "https://help.figma.com/hc/en-us/articles/31271566667543-Guide-to-Figma-Buzz",
    },
    tax: {
      name: "Figma Help: Guide to billing",
      url: "https://help.figma.com/hc/en-us/articles/29717597009431-Guide-to-billing-at-Figma",
    },
    offline: {
      name: "Figma Help: What you can do offline",
      url: "https://help.figma.com/hc/en-us/articles/360040328553-What-can-I-do-offline-in-Figma",
    },
    monthly: {
      name: "Figma Forum: Monthly and yearly price of a Full seat",
      url: "https://forum.figma.com/report-a-problem-6/full-seat-offers-at-16-but-i-am-being-charged-20-57530",
    },
  },
  checkedOn: "2026-12-31",
  publishedAt: "2026-12-31",
  updatedAt: "2026-12-31",
  metaDescription:
    "Figma review: what designing in it is like, the free plan's three-file limit, what each kind of seat costs, and when Sketch or Canva fits better.",
};

export const SLACK_REVIEW: ProductReview = {
  slug: "slack",
  verdict:
    "Slack is easy to settle into: channels, direct messages and threads, all reached from one sidebar. The free plan works until you need your history, because it shows the last 90 days and deletes what is over a year old. If your company pays for Microsoft 365, check whether Teams is already in your plan before you add Slack.",
  goodFit: [
    "Your team talks in short messages all day",
    "You connect many tools: its directory lists more than 2,600 apps",
    "You like quick calls that start from a conversation",
  ],
  lookElsewhere: [
    "You need to keep old messages without paying",
    "Your video calls have more than 25 people on camera",
    "You already pay for a Microsoft 365 plan that includes Teams",
  ],
  beforeYouStart: [
    {
      title: "Free history disappears",
      text: "You can see and search the last 90 days. Messages and files older than a year are deleted for good.",
      sources: ["freeLimits"],
    },
    {
      title: "Ten apps, then you pay",
      text: "A free workspace can add up to 10 apps. Paid plans have no limit.",
      sources: ["freeLimits", "pricing"],
    },
    {
      title: "Group calls need a paid plan",
      text: "A huddle, Slack's built-in call, holds two people on the free plan and 50 on paid plans, 25 of them with video.",
      sources: ["huddles"],
    },
    {
      title: "AI differs by plan",
      text: "Pro has conversation summaries and huddle notes. AI search, recaps, file summaries and the Slackbot assistant need Business+, which limits Slackbot to 15 messages a person each week.",
      sources: ["pricing"],
    },
  ],
  plans: [
    { name: "Free", price: "$0", gets: "90 days of history, 10 apps, huddles for two" },
    { name: "Pro", price: "$7.25", gets: "History without the 90-day limit, unlimited apps, huddles for 50, AI summaries" },
    { name: "Business+", price: "$15", gets: "AI search, recaps and file summaries" },
    { name: "Enterprise+", price: "On request", gets: "Search across company tools, no weekly Slackbot limit" },
  ],
  plansNote: "US prices per user a month, billed yearly, before tax. Billed monthly, Pro is $8.75 and Business+ $18.",
  plansSources: ["pricing", "freeLimits", "huddles"],
  versus: {
    "slack-vs-microsoft-teams":
      "Choose Slack if messages and connected apps matter most. Choose Teams for scheduled meetings, or if you already pay for it.",
    "mattermost-vs-slack":
      "Choose Slack to start without running a server. Choose Mattermost to keep messages on your own server, if you have people to look after it.",
  },
  sources: {
    pricing: { name: "Slack: Pricing", url: "https://slack.com/pricing" },
    freeLimits: {
      name: "Slack Help: Usage limits for free workspaces",
      url: "https://slack.com/help/articles/115002422943-Usage-limits-for-free-workspaces",
    },
    tax: { name: "Slack Help: Sales tax and VAT", url: "https://slack.com/help/articles/226166647-Sales-tax-and-VAT" },
    microsoft: {
      name: "Microsoft: 2026 Microsoft 365 price changes",
      url: "https://www.microsoft.com/en-us/licensing/news/2026-m365-packaging-pricing-updates",
    },
    huddles: { name: "Slack Help: Use huddles", url: "https://slack.com/help/articles/4402059015315-Use-huddles-in-Slack" },
  },
  checkedOn: "2026-12-31",
  publishedAt: "2026-12-31",
  updatedAt: "2026-12-31",
  metaDescription:
    "Slack review: what daily use is like, what the free plan deletes, which plan includes which AI features, and when Microsoft Teams makes more sense.",
};

export const MICROSOFT_TEAMS_REVIEW: ProductReview = {
  slug: "microsoft-teams",
  verdict:
    "Microsoft Teams covers more than messages: chats, channels, meetings and a calendar share one app. For many companies the choice is already made, because Teams is part of a Microsoft 365 plan they pay for. On its own, Teams Essentials is $4 a person a month, paid yearly. If chat is all you need, it may be more than you want.",
  goodFit: [
    "Your company uses Microsoft 365: Business Basic, $7 a person a month paid yearly, includes it",
    "You hold long or large meetings, up to 30 hours and 300 people on the business plans",
    "You invite guests, who can join without an account if the organizer and their company allow it",
  ],
  lookElsewhere: [
    "You only want a place to chat",
    "You need to record meetings for free",
    "You want AI meeting recaps without paying for an add-on",
  ],
  beforeYouStart: [
    {
      title: "The free plan is for personal use",
      text: "Meetings run up to 60 minutes with 100 people. There are no recordings, and no breakout rooms for splitting a meeting into small groups.",
      sources: ["free"],
    },
    {
      title: "Two business plans cost more since July 2026",
      text: "Business Basic went from $6 to $7 and Business Standard from $12.50 to $14 a person a month. Microsoft also sells these plans without Teams, so check which one you have.",
      sources: ["changes"],
    },
    {
      title: "AI recaps cost extra",
      text: "Automatic meeting recaps written by AI need a Copilot license, or Teams Premium, an add-on at $10 a person a month paid yearly.",
      sources: ["premium", "features"],
    },
  ],
  plans: [
    { name: "Free", price: "$0", gets: "Personal use, 60-minute meetings, 100 people, 5 GB" },
    { name: "Teams Essentials", price: "$4", gets: "30-hour meetings, 300 people, recordings, 10 GB per user" },
    { name: "Microsoft 365 Business Basic", price: "$7", gets: "Teams, email, and Word, Excel and PowerPoint on the web and phone, 1 TB per user" },
    { name: "Microsoft 365 Business Standard", price: "$14", gets: "Adds the desktop apps of Word, Excel, PowerPoint and Outlook, and webinars" },
  ],
  plansNote:
    "US prices per user a month, paid yearly, for up to 300 people. Tax may be added. Paid monthly, Business Basic is $8.40 and Business Standard $16.80. Microsoft shows only a yearly price for Teams Essentials, and also sells Business Standard with its Copilot AI for $23.50.",
  plansSources: ["options", "suites", "free"],
  versus: {
    "slack-vs-microsoft-teams":
      "Choose Teams for meetings and a calendar in the same app. Choose Slack for a chat tool that connects to more apps.",
    "zoom-vs-microsoft-teams":
      "Choose Teams to keep chat, files and meetings together. Choose Zoom if calls fill your day, or to record short meetings on a free plan.",
    "google-meet-vs-microsoft-teams":
      "Choose Teams if you use Microsoft 365. Choose Google Meet if you use Gmail and Google Calendar.",
    "discord-vs-microsoft-teams": "Choose Teams for a company. Choose Discord for a community or a group of friends.",
    "mattermost-vs-microsoft-teams":
      "Choose Teams for a cloud service that Microsoft runs. Choose Mattermost if you want your chat on your own server.",
  },
  sources: {
    options: {
      name: "Microsoft: Compare Teams plans for business",
      url: "https://www.microsoft.com/en-us/microsoft-teams/compare-microsoft-teams-business-options",
    },
    suites: {
      name: "Microsoft: Microsoft 365 business plans with Teams",
      url: "https://www.microsoft.com/en-us/microsoft-365/business/with-teams-plans-and-pricing",
    },
    changes: {
      name: "Microsoft: 2026 Microsoft 365 price changes",
      url: "https://www.microsoft.com/en-us/licensing/news/2026-m365-packaging-pricing-updates",
    },
    free: {
      name: "Microsoft Support: Subscriptions for Microsoft Teams Free",
      url: "https://support.microsoft.com/en-us/office/learn-more-about-subscriptions-for-microsoft-teams-free-1061bbd0-6d97-46a6-8ca0-21059be3eee3",
    },
    join: {
      name: "Microsoft Support: Join a meeting",
      url: "https://support.microsoft.com/en-us/teams/meetings/join-a-meeting-in-microsoft-teams",
    },
    zoom: {
      name: "Zoom: Free video conferencing",
      url: "https://www.zoom.com/en/products/virtual-meetings/features/free-video-conferencing/",
    },
    apps: { name: "Microsoft: Apps in Teams", url: "https://www.microsoft.com/en-us/microsoft-teams/apps-and-workflows" },
    slackApps: { name: "Slack: Pricing", url: "https://slack.com/pricing" },
    premium: { name: "Microsoft: Teams Premium", url: "https://www.microsoft.com/en-us/microsoft-teams/premium" },
    features: {
      name: "Microsoft Learn: Meetings and events, feature by feature",
      url: "https://learn.microsoft.com/en-us/microsoftteams/meetings-events-feature-comparison",
    },
  },
  checkedOn: "2026-12-31",
  publishedAt: "2026-12-31",
  updatedAt: "2026-12-31",
  metaDescription:
    "Microsoft Teams review: what it's like day to day, free plan limits, prices after the July 2026 rise, and how it compares with five rivals.",
};
