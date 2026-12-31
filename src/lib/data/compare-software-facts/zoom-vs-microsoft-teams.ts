// Zoom vs Microsoft Teams, checked Dec 31, 2026.
//
// The page gave Zoom's paid price as $13.33, $15 and $15.99 (Pro is $14.16 billed
// yearly or $16.99 monthly), said its free plan records to the cloud and holds 300
// people (it records to your computer and holds 100), and gave Teams free breakout
// rooms it does not have. Microsoft's prices were also old: Teams Essentials is $4
// and Microsoft 365 Business Basic $7. Zoom stopped using the AI Companion name in
// June 2026. Rows with counts, scores or setup times that have no source are dropped.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const ZOOM_PRICING = "https://zoom.us/pricing";
const ZOOM_PRO = "https://www.zoom.com/en/products/collaboration-tools/zoom-workplace-pro/";
const ZOOM_FREE = "https://www.zoom.com/en/products/virtual-meetings/features/free-video-conferencing/";
const ZOOM_AI = "https://www.zoom.com/en/blog/zoom-ai-companion-zoommate/";
const ZOOMMATE_PRICING = "https://zoom.us/pricing/aic";
const ZOOM_BREAKOUT = "https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0062540";
const ZOOM_WEBINARS = "https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0062404";
const ZOOM_BROWSER = "https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0060732";
const ZOOM_OUTLOOK = "https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0062420";
const ZOOM_GOOGLE = "https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0060226";
const TEAMS_BUSINESS_PRICING = "https://www.microsoft.com/en-us/microsoft-teams/compare-microsoft-teams-business-options";
const M365_PRICE_UPDATE = "https://www.microsoft.com/en-us/licensing/news/2026-m365-packaging-pricing-updates";
const COPILOT_PRICING = "https://www.microsoft.com/en-us/copilot/pricing/enterprise";
const TEAMS_FREE =
  "https://support.microsoft.com/en-us/office/learn-more-about-subscriptions-for-microsoft-teams-free-1061bbd0-6d97-46a6-8ca0-21059be3eee3";
const TEAMS_LIMITS = "https://learn.microsoft.com/en-us/microsoftteams/limits-specifications-teams";
const TEAMS_EVENTS = "https://learn.microsoft.com/en-us/microsoftteams/meetings-events-feature-comparison";
const TEAMS_JOIN = "https://support.microsoft.com/en-us/teams/meetings/join-a-meeting-in-microsoft-teams";
const TEAMS_RECAP = "https://support.microsoft.com/en-us/teams/meetings/recap-in-microsoft-teams";

export const ZOOM_VS_MICROSOFT_TEAMS: Record<string, CompareContentOverride> = {
  "zoom-vs-microsoft-teams": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,

    metaDescription:
      "Zoom is built around the meeting, Microsoft Teams around chats and channels. Compare free plans, prices, recording, meeting size and AI features.",
    shortAnswer:
      "Zoom is built around the meeting. Microsoft Teams is built around chats and channels, with meetings as one part of it. Free Zoom meetings run for 40 minutes and can be recorded to your computer; free Teams meetings run for 60 minutes without recording. Zoom Pro costs $14.16 per user a month and Teams Essentials $4, both billed yearly.",
    verdict:
      "Choose Zoom if calls fill your day, you host webinars, or you want recording and breakout rooms on a free plan. Choose Microsoft Teams if you already pay for a Microsoft 365 plan that includes it, or if you want chat, files and meetings in one app. In both, guests can join without an account when the host allows it.",

    keyDifferences: {
      "Meeting-First vs Workspace-First Design": {
        entityAValue: "Built around the meeting, with chat and calendar in tabs outside it",
        entityBValue: "Built around chats and channels, with meetings as one part",
        winner: "tie",
      },
      "Free Video Recording": {
        entityAValue: "Yes, saved to your computer",
        entityBValue: "No, needs a paid plan",
        winner: "a",
      },
      "Free Breakout Rooms": {
        entityAValue: "Yes",
        entityBValue: "No, needs a business plan",
        winner: "a",
      },
      "Office 365 Integration": {
        entityAValue: "An add-in for scheduling in Outlook",
        entityBValue: "Works with Outlook, SharePoint, OneDrive and the Office apps",
        winner: "b",
      },
      "AI Features in Free Plan": {
        entityAValue: "3 meeting summaries a month",
        entityBValue: "No AI recap; needs Teams Premium or a Microsoft Copilot license",
        winner: "a",
      },
      "Browser Join Simplicity": {
        entityAValue: "Yes, if the host shows the browser link",
        entityBValue: "Yes, as a guest if the organizer allows it",
        winner: "tie",
      },
    },

    quickAnswerWinnerName: null,
    keepAttributeSlugs: [
      "built-in-ai-features",
      "meeting-recording-storage-free-plan",
      "mobile-app-support",
      "free-plan-monthly-cost",
      "pro-plan-participant-limit",
      "cloud-storage-included",
      "pro-plan-monthly-cost",
      "free-plan-group-meeting-duration",
      "free-plan-participant-limit",
      "integrated-calling-plans",
    ],
    attributeUnits: {
      "meeting-recording-storage-free-plan": null,
      "pro-plan-participant-limit": null,
      "cloud-storage-included": null,
      "free-plan-group-meeting-duration": null,
      "free-plan-participant-limit": null,
      "integrated-calling-plans": null,
    },
    attributes: {
      "built-in-ai-features": {
        Zoom: { valueText: "Meeting summaries, in-meeting questions and note-taking (limited on the free plan)", valueNumber: null },
        "Microsoft Teams": { valueText: "AI recap, with Teams Premium or a Microsoft Copilot license" },
      },
      "meeting-recording-storage-free-plan": {
        Zoom: { valueText: "No cloud storage; recordings are saved to your computer" },
        "Microsoft Teams": { valueText: "No recording on the free plan" },
      },
      "mobile-app-support": {
        Zoom: { valueText: "iPhone and Android" },
        "Microsoft Teams": { valueText: "iPhone and Android" },
      },
      "free-plan-monthly-cost": {
        Zoom: { valueText: "$0", valueNumber: 0, winner: false },
        "Microsoft Teams": { valueText: "$0", valueNumber: 0, winner: false },
      },
      "pro-plan-participant-limit": {
        Zoom: { valueText: "100 participants", valueNumber: 100 },
        "Microsoft Teams": { valueText: "Up to 300 people (Teams Essentials)", valueNumber: 300 },
      },
      "cloud-storage-included": {
        Zoom: { valueText: "10 GB per user on Pro and Business", valueNumber: 10 },
        "Microsoft Teams": { valueText: "10 GB per user (Teams Essentials) or 1 TB per user (Microsoft 365 Business Basic)" },
      },
      "pro-plan-monthly-cost": {
        Zoom: {
          valueText: "$14.16 per user billed yearly, $16.99 billed monthly (Pro)",
          valueNumber: 14.16,
          winner: false,
        },
        "Microsoft Teams": { valueText: "$4 per user billed yearly (Teams Essentials)", valueNumber: 4, winner: true },
      },
      "free-plan-group-meeting-duration": {
        "Microsoft Teams": { valueText: "60 minutes", valueNumber: 60, winner: true },
      },
      "integrated-calling-plans": {
        Zoom: { valueText: "Zoom Phone, a separate license" },
        "Microsoft Teams": { valueText: "Teams Phone Standard, a separate license at $10 per user a month billed yearly" },
      },
      "free-plan-participant-limit": {
        "Microsoft Teams": { valueText: "100 participants", valueNumber: 100 },
      },
    },

    entityText: {
      Zoom: {
        shortDesc: "Video meeting app with chat and calendar beside it, and separate licenses for webinars and phone.",
        bestFor: "Teams that spend the day in calls, meet clients outside the company or host webinars",
      },
      "Microsoft Teams": {
        shortDesc: "Chat, channels, meetings and a calendar in one app, sold alone or with Microsoft 365.",
        bestFor: "Organizations that use Microsoft 365 or want chat, files and meetings in one place",
      },
    },
    prosCons: {
      Zoom: {
        "Superior video and audio quality with optimized compression":
          "Built around the meeting, with the main controls in one bar at the bottom",
        "Fast browser-based joins with no app installation required for attendees":
          "Guests can join from a browser, without an app or account, if the host allows it",
        "Generous free plan with 40-minute group meetings and free cloud recording":
          "Free plan with 100 people, 40-minute meetings, breakout rooms and recording to your computer",
        "AI Companion 3.0 (2026) with real-time translation and agentic AI capabilities":
          "AI meeting summaries and notes are included in paid Workplace plans",
        "Excellent for webinars and large external events with 10,000+ participant capacity":
          "Webinar licenses for up to 1 million view-only attendees, sold separately",
        "40-minute free meeting cap limits extended discussions without paid upgrade":
          "Free meetings stop at 40 minutes, 20 minutes earlier than on Teams",
        "Less integrated with enterprise document ecosystems":
          "Word, Excel and SharePoint are not part of Zoom, as they are of Microsoft 365",
        "Meeting materials stored separately from workspace documentation":
          "Pro holds the same 100 people as the free plan; larger meetings need Business or an add-on",
      },
      "Microsoft Teams": {
        "60-minute free meeting duration (50% more than Zoom)": "Free meetings run for 60 minutes, against 40 on Zoom",
        "Native Office 365 integration with Word, Excel, SharePoint, and OneDrive":
          "Works with Outlook, SharePoint, OneDrive and the Office apps in Microsoft 365",
        "Persistent chat channels reduce email clutter and create searchable knowledge base":
          "Chats and channels keep messages and files together between meetings",
        "Meeting recaps automatically tied to channel threads for continuity":
          "The recap of a recorded meeting, with transcript, files and notes, opens from its chat",
        "Better for hybrid teams with integration to Teams Rooms hardware":
          "Teams Rooms Basic is free for up to 25 meeting rooms with certified devices",
        "Free video recording requires paid subscription unlike Zoom":
          "No meeting recording or breakout rooms on the free plan",
        "Steeper learning curve for organizations unfamiliar with Microsoft ecosystem":
          "More to find your way around, because chats, channels, meetings and a calendar share one app",
        "Can feel cluttered for users focused solely on meeting functionality":
          "Covers more than you need if you only want meetings",
      },
    },

    faqAnswers: {
      "Is Zoom or Microsoft Teams better for external meetings?":
        "Zoom is often the simpler choice for meetings with people outside your company, because it is built around the call and G2 reviewers rate it easier to use. Joining is similar in both. Zoom guests don't need an account unless the host requires one, and can use a browser if the host shows that link. Teams guests can enter their name and join without an account if the organizer allows it.",
      "Does Microsoft Teams replace Zoom?":
        "It can, if your organization already pays for a Microsoft 365 plan that includes Teams. Business plans allow meetings of up to 300 people for up to 30 hours, with recording and breakout rooms. Zoom is still worth a look for webinars, or if you prefer an app that is mainly about the call.",
      "Which supports more meeting participants — Zoom or Teams?":
        "On the cheapest paid plans, Teams holds more: up to 300 people on Teams Essentials, against 100 on Zoom Pro. Zoom Business and the Microsoft 365 business plans both hold 300. Both reach 1,000 people on enterprise plans, and Teams can add up to 10,000 more who only watch. For large events, Zoom sells webinar licenses for up to 1 million view-only attendees, and Teams goes up to 100,000 with an Attendee Capacity Pack.",
      "Is Microsoft Teams free?":
        "Yes, there is a free plan for personal use, with meetings of up to 100 people for 60 minutes and 5 GB of file storage. It has no meeting recording or breakout rooms. For work, Teams Essentials costs $4 per user a month and Microsoft 365 Business Basic, which includes Teams, web Office apps and 1 TB of storage per user, costs $7, both billed yearly. Microsoft also sells its 365 plans without Teams, so check which version you have.",
      "Which has better AI features in 2025 — Zoom or Teams?":
        "Zoom includes more at no extra cost. Its paid Workplace plans come with AI meeting summaries and notes, and the free plan has 3 summaries a month. Its AI agent, ZoomMate, is a separate license. In Teams, AI meeting recap needs the Teams Premium add-on at $10 per user a month billed yearly, or a Microsoft Copilot license, which costs $30 per user a month billed yearly on enterprise plans. Copilot also works in Word, Excel, PowerPoint and Outlook.",
    },
    faqQuestions: {
      "Which has better AI features in 2025 — Zoom or Teams?": "Which has better AI features, Zoom or Teams?",
    },

    expertAnalysisReplacements: {
      "Zoom and Microsoft Teams both solve the video conferencing problem, but they've evolved into fundamentally different products shaped by the different ecosystems they anchor. Choosing between them is less about video quality (which is now broadly equivalent) and more about which broader platform you're already inside.":
        "Zoom and Microsoft Teams both hold video meetings, but they are built around different things. Zoom starts from the meeting. Teams starts from a team's chats and channels, and meetings are one part of it. The choice depends on what fills your day, and on whether you already pay for Microsoft 365.",
      "Zoom built its dominance on a single decisive advantage: frictionless joining. In 2020, Zoom's one-click guest join — requiring no account or app installation for attendees — captured the entire market for external meetings during the pandemic. Its clean interface, reliable performance at scale, and superior handling of large meetings (up to 1,000 interactive participants on enterprise plans) made it the default for webinars, all-hands meetings, and cross-company calls where participants used different corporate setups. As of 2024, Zoom reports 300 million daily meeting participants.":
        "Zoom's main strength is that it is simple to join and run a call. Guests don't need an account unless the host requires one, and can join from a browser if the host shows that link. The free plan holds 100 people for 40 minutes, with breakout rooms and recording to your computer. Pro costs $14.16 per user a month billed yearly, or $16.99 billed monthly. It still holds 100 people, but meetings run for up to 30 hours and each user gets 10 GB of cloud storage. Business holds 300 people. Webinars and Zoom Phone are separate licenses.",
      "Microsoft Teams entered the market differently: as a hub for internal collaboration within the Microsoft 365 ecosystem. Teams is not primarily a video conferencing app — it's a collaboration platform that includes persistent chat channels, file storage (SharePoint), real-time document co-authoring (Office), task management (Planner), and video meetings. If your organization runs on Office 365, Teams is already included in your subscription. For companies that live inside Word, Excel, Outlook, and SharePoint, the integration is genuinely seamless: a Teams meeting can be scheduled directly from Outlook, files shared in a meeting automatically land in a SharePoint folder, and the meeting chat is persistent rather than ephemeral.":
        "Microsoft Teams is a place for a team to work, not only to meet. It keeps chats, channels, shared files and a calendar in the same app, and works with Outlook, SharePoint, OneDrive and the Office apps in Microsoft 365. If your organization pays for a Microsoft 365 plan with Teams, there is nothing more to buy for ordinary meetings. Microsoft also sells its 365 plans without Teams, so check which version you have. On its own, Teams Essentials costs $4 per user a month billed yearly and holds meetings of up to 300 people.",
      "The integration depth cuts both ways. Teams' tight coupling with Microsoft 365 makes it powerful for internal workflows but creates friction for external participants. Guests joining a Teams call often need to create a Microsoft account or install an app — a barrier Zoom eliminated. Teams' meeting interface is also more complex than Zoom's, reflecting its dual role as collaboration hub rather than meeting-first product.":
        "That breadth has a cost. There is more to find your way around in Teams, and reviewers on G2 rate Zoom higher for ease of use. Guests from outside can join a Teams meeting by entering their name, without an account, but only if the organizer allows it.",
      "Video quality and features have converged since 2020. Both platforms offer 1080p video, noise suppression, virtual backgrounds, and AI-powered meeting summaries. Zoom's AI Companion (introduced in 2023) generates meeting summaries, action items, and transcripts; Microsoft's Copilot in Teams does the same with deeper integration into the Microsoft 365 document graph. For organizations already paying for Microsoft 365 Copilot ($30/user/month additional), Teams becomes the natural home for AI-assisted meetings.":
        "The two differ most on AI. Zoom stopped using the AI Companion name in June 2026, but its paid Workplace plans still include meeting summaries and notes at no extra cost, and the free plan has 3 summaries a month. ZoomMate, its AI agent, is a separate license at $16.67 per user a month billed yearly. In Teams, AI meeting recap needs the Teams Premium add-on at $10 per user a month billed yearly, or a Microsoft Copilot license, which costs $30 per user a month billed yearly on enterprise plans.",
      "The market verdict is telling: Teams has captured the internal enterprise collaboration market (it surpassed Slack in daily active users in 2019 and has maintained that lead), while Zoom dominates for external meetings, webinars, and companies that don't live in the Microsoft ecosystem. Zoom has responded by building a collaboration platform (Zoom Team Chat, Zoom Docs) to compete with Teams' hub approach; Teams has improved its external meeting flow. The gap between them has narrowed, but the integration advantage of Teams for Microsoft 365 shops and the simplicity advantage of Zoom for external-first meeting scenarios remain the deciding factors.":
        "In short, Zoom suits teams whose work is mostly calls, meetings with people outside the company, and webinars. Teams suits organizations that already use Microsoft 365 or want messages, files and meetings in one app. Some companies use both: Teams inside the company and Zoom for webinars and client calls.",
    },

    sources: [
      {
        claim: "Zoom Pro $14.16 billed yearly or $16.99 billed monthly; Basic and Pro 100 people, Business 300, Enterprise 1,000",
        url: ZOOM_PRICING,
      },
      { claim: "Zoom's free plan: breakout rooms, 3 AI meeting summaries a month, recording to your computer only", url: ZOOM_PRICING },
      { claim: "Zoom's free plan: 100 people, 40 minutes, guests without an account", url: ZOOM_FREE },
      { claim: "Zoom AI is included in Pro; phone and webinars are separate licenses", url: ZOOM_PRO },
      { claim: "Zoom retired the AI Companion name on June 24, 2026; core AI features stay in paid plans", url: ZOOM_AI },
      { claim: "ZoomMate $16.67 per user a month billed yearly", url: ZOOMMATE_PRICING },
      { claim: "Up to 100 breakout rooms in a Zoom meeting", url: ZOOM_BREAKOUT },
      { claim: "Zoom webinars for up to 1 million view-only attendees", url: ZOOM_WEBINARS },
      { claim: "Joining Zoom from a browser, if the host shows the link", url: ZOOM_BROWSER },
      { claim: "Zoom add-in for Outlook", url: ZOOM_OUTLOOK },
      { claim: "Zoom add-on for Gmail and Google Calendar", url: ZOOM_GOOGLE },
      {
        claim: "Teams Essentials $4, Microsoft 365 Business Basic $7 and Teams Premium $10 and Teams Phone Standard $10, billed yearly; storage of 10 GB or 1 TB per user; Teams Rooms Basic free for up to 25 rooms",
        url: TEAMS_BUSINESS_PRICING,
      },
      { claim: "Business Basic rose from $6 to $7 on July 1, 2026; suites are sold with and without Teams", url: M365_PRICE_UPDATE },
      { claim: "Microsoft 365 Copilot for enterprise $30 per user a month, billed yearly", url: COPILOT_PRICING },
      { claim: "Teams free plan: 60 minutes, 100 people, 5 GB, no recording or breakout rooms", url: TEAMS_FREE },
      { claim: "Teams meetings of up to 300 people on business plans and 1,000 on enterprise plans", url: TEAMS_LIMITS },
      { claim: "Teams: 10,000 more view-only participants; events up to 100,000 with a capacity pack", url: TEAMS_EVENTS },
      { claim: "Joining a Teams meeting without an account, if the organizer allows it", url: TEAMS_JOIN },
      { claim: "Teams meeting recap, and which licenses add AI", url: TEAMS_RECAP },
    ],

    retiredClaims: [
      "$13.33",
      "$15.99",
      "$15/month",
      "$6.99",
      "$6 (Teams Essentials)",
      "$6/user",
      "300 participants",
      "1GB cloud",
      "free cloud recording",
      "Up to 50 rooms",
      "AI Companion 3.0",
      "300 million daily",
      "town halls up to 20,000",
      "6,286 reviews",
    ],
  },
};
