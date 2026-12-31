// Slack vs Microsoft Teams, checked Dec 31, 2026.
//
// The page gave Slack three daily user counts (12M, 20M, 38M) and called
// Microsoft's 320 million MONTHLY users daily. Prices were old: Business+ is $15
// (not $12.50) and Microsoft 365 Business Basic $7 (not $6). It also said Slack
// calls hold 2,000 people (a huddle holds 50), that the free plan keeps 10,000
// messages (it is 90 days) and that Teams has about 700 apps. Rows with invented
// scores or no source are dropped.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const SLACK_PRICING = "https://slack.com/pricing";
const SLACK_FREE_LIMITS = "https://slack.com/help/articles/115002422943-Usage-limits-for-free-workspaces";
const SLACK_PLANS = "https://slack.com/help/articles/115003205446-Slack-plans-and-features";
const SLACK_HUDDLES = "https://slack.com/help/articles/4402059015315-Use-huddles-in-Slack";
const SLACK_HUDDLE_NOTES = "https://slack.com/help/articles/31377193680019-Use-AI-to-take-huddle-notes-in-Slack";
const SLACK_2019_USERS = "https://slack.com/blog/news/work-is-fueled-by-true-engagement";
const SLACK_MICROSOFT = "https://slack.com/help/articles/115002263563-Microsoft-products-for-Slack";
const SLACK_GOOGLE_DRIVE = "https://slack.com/help/articles/205875058-Google-Drive-for-Slack";
const SALESFORCE_CLOSE = "https://www.salesforce.com/news/press-releases/2021/07/21/salesforce-slack-deal-close/";
const SLACK_DEAL_VALUE = "https://slack.com/intl/en-ca/blog/news/salesforce-signs-definitive-agreement-to-acquire-slack";
const TEAMS_BUSINESS_PRICING = "https://www.microsoft.com/en-us/microsoft-teams/compare-microsoft-teams-business-options";
const TEAMS_ENTERPRISE_PRICING = "https://www.microsoft.com/en-us/microsoft-teams/compare-microsoft-teams-enterprise-options";
const M365_PRICE_UPDATE = "https://www.microsoft.com/en-us/licensing/news/2026-m365-packaging-pricing-updates";
const TEAMS_FREE =
  "https://support.microsoft.com/en-us/office/learn-more-about-subscriptions-for-microsoft-teams-free-1061bbd0-6d97-46a6-8ca0-21059be3eee3";
const TEAMS_LIMITS = "https://learn.microsoft.com/en-us/microsoftteams/limits-specifications-teams";
const TEAMS_USERS = "https://www.microsoft.com/en-us/investor/events/fy-2024/earnings-fy-2024-q1";
const TEAMS_APPS =
  "https://techcommunity.microsoft.com/blog/microsoftteamsblog/adoption-and-engagement-improvements-for-apps-in-microsoft-teams/4087073";
const TEAMS_RECAP = "https://support.microsoft.com/en-us/teams/meetings/recap-in-microsoft-teams";
const TEAMS_LAUNCH =
  "https://www.microsoft.com/en-us/microsoft-365/blog/2017/03/14/microsoft-teams-rolls-out-to-office-365-customers-worldwide/";
const NEW_TEAMS = "https://www.microsoft.com/en-us/microsoft-365/blog/2023/03/27/welcome-to-the-new-era-of-microsoft-teams/";

export const SLACK_VS_MICROSOFT_TEAMS: Record<string, CompareContentOverride> = {
  "slack-vs-microsoft-teams": {
    checkedOn: "2026-12-31",

    metaDescription:
      "Slack centers on channels and apps. Microsoft Teams adds larger meetings and a calendar. Compare prices, free plans, calls and AI features.",
    shortAnswer:
      "Slack centers on channels and messages, and lists more apps to connect. Microsoft Teams adds larger scheduled meetings and a calendar to the same app. Both have a free plan. Slack Pro costs $7.25 per user a month billed yearly. Teams Essentials costs $4 billed yearly, and Teams is included in Microsoft 365 plans sold with it, from $7 billed yearly.",
    verdict:
      "Choose Slack if your team works mainly in messages, connects many apps, or wants the tool G2 reviewers rate as easier to use. Choose Microsoft Teams if you already pay for a Microsoft 365 plan that includes it, or if you need scheduled meetings with more than 50 people.",

    // Slack counted daily users (latest figure found: 2019) and Microsoft counts monthly ones.
    dropKeyDifferences: ["Daily Active Users"],
    keyDifferences: {
      "Interface Quality": {
        entityAValue: "Rated easier to use by G2 reviewers",
        entityBValue: "More to learn: chats, channels, meetings and calendar in one app",
        winner: "a",
      },
      "Video Calling": {
        entityAValue: "Huddles: 2 people free, up to 50 on paid plans",
        entityBValue: "Meetings: 100 people free, up to 300 on business plans",
        winner: "b",
      },
      Price: {
        entityAValue: "Pro: $7.25/user a month, billed yearly",
        entityBValue: "Teams Essentials: $4/user a month, billed yearly",
        winner: "b",
      },
      "Developer Integrations": {
        entityAValue: "2,600+ apps in its directory",
        entityBValue: "2,000+ apps (March 2024)",
        winner: "a",
      },
    },

    dropAttributeSlugs: [
      // Daily and monthly users are not the same measure.
      "scorecard-active-daily-users",
      // Repeats of the starting price, one of them with an old Microsoft price.
      "standalone-monthly-pricing-pro-tier",
      "base-monthly-cost-per-user",
      // $15 per user is the Business+ price, not Pro.
      "monthly-cost-per-20-person-team",
      // No source from either company.
      "message-search-speed",
      "mobile-app-feature-parity",
      "global-market-share",
      "asynchronous-communication-strength",
      "ai-features-count-2026-",
      "free-trial-duration",
      // Repeats of the call size and app rows with other values.
      "free-tier-meeting-participant-limit",
      "native-video-conferencing",
      "available-integrations",
      // Both say only that Slack runs in the cloud, with nothing for Teams.
      "self-hosting-available",
      "deployment-options",
    ],
    attributes: {
      "app-integrations": {
        "Microsoft Teams": { valueText: "2,000+ (March 2024)", valueNumber: 2000, winner: false },
      },
      "paid-starting-price": {
        Slack: { valueText: "$7.25 per user a month (Pro, billed yearly)", valueNumber: 7.25, winner: false },
        "Microsoft Teams": {
          valueText: "$4 per user a month (Teams Essentials, billed yearly)",
          valueNumber: 4,
          winner: true,
        },
      },
      "annual-cost-per-user-pro-tier": {
        Slack: { valueText: "$87 (Pro, $7.25 a month billed yearly)", valueNumber: 87, winner: false },
        "Microsoft Teams": {
          valueText: "$84 (Microsoft 365 Business Basic, $7 a month billed yearly)",
          valueNumber: 84,
          winner: true,
        },
      },
      "video-meeting-capacity": {
        Slack: { valueText: "Huddles: 2 people free, up to 50 on paid plans", valueNumber: 50, winner: false },
        "Microsoft Teams": {
          valueText: "Meetings: 100 people free, up to 300 on business plans and 1,000 on enterprise plans",
          valueNumber: 1000,
          winner: true,
        },
      },
      "native-office-integration": {
        Slack: { valueText: "Through apps for OneDrive, SharePoint and Outlook Calendar" },
        "Microsoft Teams": { valueText: "Built in with SharePoint, OneDrive and the Office apps in Microsoft 365 plans" },
      },
      "ai-copilot-features": {
        Slack: { valueText: "Conversation summaries and huddle notes from Pro; AI search and recaps from Business+" },
        "Microsoft Teams": { valueText: "AI meeting recap with the Teams Premium add-on or a Microsoft Copilot license" },
      },
      "message-history-retention-on-free-plan": {
        Slack: { valueText: "Last 90 days visible; anything over a year old is deleted", valueNumber: 90 },
      },
      "meeting-recording-auto-transcription": {
        Slack: { valueText: "AI huddle notes with a transcript, on paid plans" },
      },
      "google-workspace-integration-level": {
        Slack: { valueText: "Through the Google Drive and Google Calendar apps", valueNumber: null },
      },
      "business-tier-monthly-cost-per-user": {
        Slack: { valueText: "$15 billed yearly, $18 billed monthly", valueNumber: 15 },
      },
    },

    entityText: {
      Slack: {
        shortDesc: "Team messaging app built around channels, direct messages and threads, owned by Salesforce.",
        bestFor: "Teams that work mainly in messages and connect many other apps",
      },
      "Microsoft Teams": {
        shortDesc: "Chat, channels, meetings and a calendar in one app, sold alone or with Microsoft 365.",
        bestFor: "Organizations that use Microsoft 365 or hold larger scheduled meetings",
      },
    },
    prosCons: {
      Slack: {
        "Cleaner, more intuitive interface": "Rated easier to use than Microsoft Teams by G2 reviewers",
        "Better organized channels": "Channels, direct messages and threads sit in one sidebar",
        "Preferred by developers": "Conversation summaries and AI huddle notes are included from the Pro plan",
        "$7.25-12.50/user/month for most features":
          "Full message history needs a paid plan, from $7.25 per user a month billed yearly",
        "Video calling less polished": "Huddles hold two people on the free plan and up to 50 on paid plans",
        "Smaller user base than Teams": "The free plan shows the last 90 days of messages and connects up to 10 apps",
      },
      "Microsoft Teams": {
        "320M+ daily active users": "More than 320 million monthly active users (October 2023)",
        "Included with Microsoft 365": "Included in the Microsoft 365 plans that are sold with Teams",
        "Excellent video conferencing": "Meetings for up to 300 people on business plans and 1,000 on enterprise plans",
        "Deep Office integration": "Works with Outlook, SharePoint, OneDrive and the Office apps in Microsoft 365",
        "Cluttered interface": "More to find your way around, because chats, channels, meetings and a calendar share one app",
        "Slower performance": "No meeting recording or breakout rooms on the free plan",
        "Less intuitive than Slack": "Rated lower than Slack for ease of use by G2 reviewers",
      },
    },

    faqAnswers: {
      "Is Slack or Microsoft Teams better for small teams?":
        "Slack suits a small team that works mainly in messages and connects several apps. Its free plan shows the last 90 days of messages, connects up to 10 apps and limits huddles to two people. Microsoft Teams suits a small team that holds group calls: its free plan, which Microsoft describes as for personal use, allows meetings of 100 people for 60 minutes. On paid plans, Slack Pro is $7.25 per user a month, Teams Essentials is $4 and Microsoft 365 Business Basic, which includes Teams, is $7, all billed yearly.",
      "How many users does Microsoft Teams have vs Slack?":
        "Microsoft said in October 2023 that Teams had more than 320 million monthly active users, and we found no newer count. The latest count we found from Slack is from September 2019, when it had more than 12 million daily active users. The two can't be compared directly, because one counts people who use the app in a month and the other in a day. Slack's website now lists more than 200,000 paid customers and no user total.",
      "Can Slack replace email?":
        "Slack can replace much of the email inside a company, because channels keep a topic in one place and threads keep replies together. It does not replace email for formal notices or for people outside Slack. Guests and shared channels with other companies need a paid plan, apart from one-to-one messages on the free plan.",
      "Does Microsoft Teams work with non-Microsoft apps?":
        "Yes. Microsoft said in March 2024 that more than 2,000 apps were available for Teams, and its site names Salesforce, DocuSign, Adobe Acrobat, ServiceNow and Workday among them. Slack lists more than 2,600 apps in its directory, though its free plan connects up to 10. Check that the exact apps you use are listed before you choose.",
      "Is Microsoft Teams free?":
        "Yes, there is a free plan for personal use, with meetings of up to 100 people for 60 minutes and 5 GB of file storage. It has no meeting recording or breakout rooms. For work, Teams Essentials costs $4 per user a month and Microsoft 365 Business Basic, which includes Teams, web Office apps and 1 TB of storage per user, costs $7, both billed yearly. Microsoft also sells its 365 plans without Teams, so check which version you have.",
    },

    expertAnalysisReplacements: {
      "Slack and Microsoft Teams are the two dominant workplace communication platforms — but they represent fundamentally different philosophies: Slack built its product around conversation-first design and integrations, while Microsoft Teams built its platform around Office 365 deep integration and enterprise manageability. By 2026, Teams has far surpassed Slack in daily active user count, but Slack retains a loyal following among tech companies and developer-focused teams.":
        "Slack and Microsoft Teams both organize a company's messages into channels, but they start from different places. Slack is built around the conversation and the apps you connect to it. Microsoft Teams puts chats, channels, meetings and a calendar in one app and ties them to Microsoft 365.",
      "Slack (founded 2013, San Francisco; acquired by Salesforce for $27.7 billion in 2021): Slack pioneered the channel-based messaging format for workplaces and reached 12+ million daily active users before the pandemic. By 2026, Slack reports approximately 20 million DAUs and is deeply integrated into the Salesforce ecosystem (Salesforce Customer 360, Slack Canvas, Slack Lists). Slack's core strengths remain its user experience — the interface is widely considered more intuitive and enjoyable than Teams — and its integration library, with 2,600+ third-party app integrations via the Slack App Directory (GitHub, Jira, Zendesk, PagerDuty, Zapier, and hundreds more). Slack's 2024-2026 product focus has been Slack AI: summarization of channel history, thread summaries, search across your Slack history using natural language, and AI-assisted writing. Slack AI is included in Pro ($7.25/user/month) and above plans. Slack Canvas (document collaboration within Slack) and Slack Lists (lightweight project tracking) are Salesforce's attempt to make Slack a productivity platform, not just a messenger. Pricing: Free (90-day message history, 10 integrations); Pro $7.25/user/month; Business+ $12.50/user/month; Enterprise Grid (custom). The free tier's 90-day message history limit is Slack's most significant friction point for small teams.":
        "Slack has been owned by Salesforce since July 2021, in a deal valued at about $27.7 billion when it was announced. Its strengths are ease of use, where G2 reviewers rate it above Teams, and its directory of more than 2,600 apps. It also has canvases for shared documents and, on paid plans, lists for tracking work. AI conversation summaries and huddle notes come with the Pro plan, and AI search and daily recaps with Business+. Pricing per user a month: the Free plan is $0; Pro is $7.25 billed yearly or $8.75 billed monthly; Business+ is $15 billed yearly or $18 billed monthly; Enterprise+ is priced on request. The free plan shows the last 90 days of messages, deletes anything over a year old, connects up to 10 apps and limits huddles to two people.",
      "Microsoft Teams (launched 2017, Microsoft, Redmond, Washington): Teams launched as a direct Skype for Business replacement and quickly became the enterprise communication standard, fueled by Microsoft's decision to include Teams in all Microsoft 365 Business and Enterprise subscriptions. By 2026, Microsoft Teams has approximately 320 million monthly active users — 16× Slack's DAU count. Teams' dominant position is largely structural: every organization with Microsoft 365 (formerly Office 365) already has Teams licensed, eliminating the procurement decision. Teams' strengths include native integration with Outlook (calendar-driven meetings appear automatically in Teams), SharePoint (file storage and collaboration), and the entire Microsoft 365 suite. Teams Rooms (video conferencing hardware certified for Teams) is the enterprise standard for conference room AV. Teams Phone (built-in telephony, replacing desk phones) is a significant enterprise feature that Slack does not offer. Teams Copilot (Microsoft 365 Copilot in Teams) provides AI-powered meeting transcription, summary, and action item extraction in real time — a technically impressive capability integrated at the OS level. Teams' main weaknesses are UX complexity (the interface is denser than Slack) and performance (the Electron-based desktop app has historically been slow to load, though the 2023 \"New Teams\" redesign improved this significantly).":
        "Microsoft Teams became available worldwide in March 2017 as the chat-based workspace in Office 365. Microsoft said in October 2023 that it had more than 320 million monthly active users. It works with Outlook for scheduling, SharePoint and OneDrive for files, and the Office apps in Microsoft 365. Meetings hold up to 300 people on business plans and 1,000 on enterprise plans, against 50 people in a Slack huddle. Teams Phone, which replaces an office phone system, starts at $10 per user a month billed yearly on top of a Teams license; Slack's plans don't list a phone system. AI meeting recap needs the Teams Premium add-on ($10 per user a month, billed yearly) or a Microsoft Copilot license. The main weakness is that the app covers more, so there is more to learn. Microsoft says the desktop app it introduced in 2023 is up to twice as fast as the older one and uses half the memory.",
      "Key differences: Slack wins on UX quality, integration breadth, developer ecosystem, and enjoyment-of-use. Teams wins on enterprise scale, Microsoft 365 integration, meeting/phone capabilities, and zero incremental cost for Microsoft 365 organizations. For organizations already paying for Microsoft 365, choosing Slack over Teams represents a real additional spend ($87-150/user/year) for a product that does much of what Teams does.":
        "Key differences: Slack is the simpler tool for messages and lists more apps. Teams is the stronger tool for meetings, phone calls and work in Microsoft 365. If you already pay for a Microsoft 365 plan with Teams, adding Slack Pro costs another $87 per user a year for a product that covers much of the same ground.",
      "The 2026 verdict: Teams is the rational default for any organization in the Microsoft ecosystem. Slack is the better product experience and makes sense for developer-centric companies, Salesforce-heavy organizations, or teams that prize integration depth and user experience over enterprise manageability.":
        "The 2026 verdict: Teams is the sensible first choice for an organization that already has it through Microsoft 365. Slack makes sense for teams that live in messages, rely on many connected apps or already use Salesforce.",
    },

    sources: [
      { claim: "Slack Pro $7.25 billed yearly or $8.75 billed monthly, Business+ $15 or $18; 2,600+ apps", url: SLACK_PRICING },
      { claim: "Slack free plan: last 90 days of messages, deletion after one year, up to 10 apps", url: SLACK_FREE_LIMITS },
      { claim: "Slack plans: summaries, huddle notes, lists and guests on paid plans; AI search from Business+", url: SLACK_PLANS },
      { claim: "Slack huddles: two people on the free plan, up to 50 on paid plans", url: SLACK_HUDDLES },
      { claim: "Slack AI huddle notes with a transcript on paid plans", url: SLACK_HUDDLE_NOTES },
      { claim: "Slack: more than 12 million daily active users in September 2019", url: SLACK_2019_USERS },
      { claim: "Slack: more than 200,000 paid customers", url: "https://slack.com/about" },
      { claim: "Slack apps for OneDrive, SharePoint and Outlook Calendar", url: SLACK_MICROSOFT },
      { claim: "Slack app for Google Drive", url: SLACK_GOOGLE_DRIVE },
      { claim: "Slack app for Google Calendar", url: "https://slack.com/help/articles/206329808-Google-Calendar-for-Slack" },
      { claim: "Salesforce completed the Slack purchase on July 21, 2021", url: SALESFORCE_CLOSE },
      { claim: "The Slack deal was valued at about $27.7 billion", url: SLACK_DEAL_VALUE },
      {
        claim: "Teams Essentials $4, Microsoft 365 Business Basic $7, Teams Premium $10 and Teams Phone from $10, billed yearly",
        url: TEAMS_BUSINESS_PRICING,
      },
      { claim: "Teams meetings of up to 1,000 people on enterprise plans", url: TEAMS_ENTERPRISE_PRICING },
      { claim: "Business Basic rose from $6 to $7 on July 1, 2026; suites are sold with and without Teams", url: M365_PRICE_UPDATE },
      { claim: "Teams free plan: 60 minutes, 100 people, 5 GB, no recording or breakout rooms", url: TEAMS_FREE },
      { claim: "Teams meetings of up to 300 people on business plans", url: TEAMS_LIMITS },
      { claim: "Teams: more than 320 million monthly active users (October 24, 2023)", url: TEAMS_USERS },
      { claim: "More than 2,000 apps for Teams (March 18, 2024)", url: TEAMS_APPS },
      { claim: "Apps named for Teams, such as Salesforce and DocuSign", url: "https://www.microsoft.com/en-us/microsoft-teams/apps-and-workflows" },
      { claim: "Teams AI recap needs Teams Premium or a Microsoft Copilot license", url: TEAMS_RECAP },
      { claim: "Teams became available worldwide on March 14, 2017", url: TEAMS_LAUNCH },
      { claim: "New Teams app: up to twice as fast with half the memory (2023)", url: NEW_TEAMS },
    ],

    retiredClaims: [
      "38M",
      "320M",
      "320 million daily",
      "20 million daily",
      "20 million DAU",
      "$12.50",
      "$6/user",
      "$6.00",
      "~700",
      "700+ integrations",
      "Up to 2,000 (with paid plan)",
      "10,000 most recent",
      "$3,600",
      "65%",
      "Office 365 bundling",
      "Enterprise Grid",
    ],
  },
};
