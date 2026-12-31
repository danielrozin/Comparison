// Google Meet vs Microsoft Teams, checked Dec 31, 2026.
//
// The page said free Google Meet group calls can run for 24 hours (they stop at 60
// minutes), gave Google Workspace from $6 (it is $7, $14 or $22 billed yearly) and
// Teams Essentials at $6 as if it were the free plan (it is $4, and a free plan
// exists). It also gave Meet 150 free participants (100) and free recording storage
// (the free plan can't record), and said both that Meet has AI notes and that it
// has none. Rows with ratings, counts or setup times that have no source are dropped.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const MEET_PRODUCT = "https://workspace.google.com/products/meet/";
const WORKSPACE_PRICES =
  "https://knowledge.workspace.google.com/admin/billing/compare-flexible-and-annual-fixed-term-payment-plans";
const WORKSPACE_PRICING = "https://workspace.google.com/pricing";
const MEET_BY_EDITION = "https://support.google.com/meethardware/answer/10037875?hl=en";
const MEET_PREMIUM = "https://support.google.com/meet/answer/10459644?hl=en";
const MEET_NOTES = "https://support.google.com/meet/answer/14754931?hl=en&co=GENIE.Platform%3DDesktop";
const MEET_RECORDING = "https://support.google.com/meet/answer/9308681?hl=en";
const MEET_CAPTIONS = "https://support.google.com/meet/answer/15077804";
const MEET_TRANSLATION = "https://support.google.com/meet/answer/10964115?hl=en&co=GENIE.Platform%3DDesktop";
const MEET_ENCRYPTION = "https://support.google.com/meet/answer/12387251?hl=en";
const MEET_JOIN = "https://support.google.com/meet/answer/9303069?hl=en&co=GENIE.Platform%3DDesktop";
const MEET_CHAT = "https://support.google.com/meet/answer/9308979?hl=en";
const MEET_HARDWARE = "https://knowledge.workspace.google.com/admin/meet-hardware/meet-interoperability-faq";
const WORKSPACE_SECURITY = "https://workspace.google.com/learn-more/security/security-whitepaper/page-5/";
const TEAMS_BUSINESS_PRICING = "https://www.microsoft.com/en-us/microsoft-teams/compare-microsoft-teams-business-options";
const M365_PRICING = "https://www.microsoft.com/en-us/microsoft-365/business/with-teams-plans-and-pricing";
const M365_PRICE_UPDATE = "https://www.microsoft.com/en-us/licensing/news/2026-m365-packaging-pricing-updates";
const COPILOT_PRICING = "https://www.microsoft.com/en-us/copilot/pricing/enterprise";
const TEAMS_FREE =
  "https://support.microsoft.com/en-us/office/learn-more-about-subscriptions-for-microsoft-teams-free-1061bbd0-6d97-46a6-8ca0-21059be3eee3";
const TEAMS_LIMITS = "https://learn.microsoft.com/en-us/microsoftteams/limits-specifications-teams";
const TEAMS_USERS = "https://www.microsoft.com/en-us/investor/events/fy-2024/earnings-fy-2024-q1";
const TEAMS_PREMIUM = "https://www.microsoft.com/en-us/microsoft-teams/premium";
const TEAMS_RECAP = "https://support.microsoft.com/en-us/teams/meetings/recap-in-microsoft-teams";
const TEAMS_FACILITATOR = "https://support.microsoft.com/en-us/teams/copilot/facilitator-in-microsoft-teams-meetings";
const TEAMS_JOIN = "https://support.microsoft.com/en-us/teams/meetings/join-a-meeting-in-microsoft-teams";
const TEAMS_SECURITY = "https://learn.microsoft.com/en-us/microsoftteams/security-compliance-overview";
const TEAMS_ROOMS_JOIN = "https://learn.microsoft.com/en-us/microsoftteams/rooms/third-party-join";

export const GOOGLE_MEET_VS_MICROSOFT_TEAMS: Record<string, CompareContentOverride> = {
  "google-meet-vs-microsoft-teams": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,

    metaDescription:
      "Google Meet does meetings in the browser. Microsoft Teams adds chat, channels and a calendar. Compare free limits, prices, recording and AI notes.",
    shortAnswer:
      "Google Meet does one thing, meetings, and on a computer they open in the browser. Microsoft Teams puts meetings beside chats, channels and a calendar. Both have a free plan with meetings of up to 100 people for 60 minutes. Paid plans start at $7 per user a month for Google Workspace with a one-year commitment, and $4 for Teams Essentials billed yearly.",
    verdict:
      "Choose Google Meet if you mainly need calls, or your team already uses Gmail, Google Calendar and Drive. Choose Microsoft Teams if your organization uses Microsoft 365, wants chat and meetings in one app, or needs recording on the lowest paid plan. Check your current subscription first: Google Workspace includes Meet, and many Microsoft 365 plans include Teams.",

    // Review scores change and don't come from either company.
    dropKeyDifferences: ["Gartner User Rating"],
    keyDifferences: {
      "Pricing for Basic Plan": {
        entityAValue: "Free, or $7/user a month with a one-year commitment (Business Starter)",
        entityBValue: "Free, or $4/user a month billed yearly (Teams Essentials)",
        winner: "b",
      },
      "Microsoft 365 Integration": {
        entityAValue: "Not built in; made for Google Docs, Sheets and Drive",
      },
      "AI Meeting Notes Feature": {
        entityAValue: "'Take notes for me', from Business Standard ($14/user a month with a one-year commitment)",
        entityBValue: "Teams Premium add-on ($10/user a month, billed yearly) or Microsoft Copilot",
        winner: "tie",
      },
      "Chat/Messaging Capabilities": {
        entityAValue: "Chat during the meeting; team messaging is in Google Chat",
        entityBValue: "Chats, channels and threads in the same app",
        winner: "b",
      },
      "In-Person Meeting Support": {
        entityAValue: "Yes, with 'Take notes for me' (from Business Standard)",
        entityBValue: "Yes, with Facilitator (needs a Microsoft Copilot license)",
        winner: "tie",
      },
    },

    quickAnswerWinnerName: null,
    keepAttributeSlugs: [
      "maximum-free-participants",
      "built-in-ai-features",
      "engagement-tools-available",
      "meeting-recording-storage-free-plan",
      "mobile-app-support",
      "security-certifications",
      "free-plan-monthly-cost",
      "pro-standard-plan-monthly-cost",
      "pro-plan-participant-limit",
      "cloud-storage-included",
      "maximum-participants",
      "end-to-end-encryption-coverage",
    ],
    attributeUnits: {
      "maximum-free-participants": null,
      "engagement-tools-available": null,
      "meeting-recording-storage-free-plan": null,
      "security-certifications": null,
      "pro-plan-participant-limit": null,
      "cloud-storage-included": null,
      "maximum-participants": null,
    },
    attributes: {
      "built-in-ai-features": {
        "Google Meet": {
          valueText: "Gemini notes, summaries and speech translation, from Business Standard",
          valueNumber: null,
        },
        "Microsoft Teams": { valueText: "AI recap, with Teams Premium or a Microsoft Copilot license" },
      },
      "engagement-tools-available": {
        "Google Meet": { valueText: "Breakout rooms, polls and Q&A, from Business Standard", valueNumber: null },
        "Microsoft Teams": { valueText: "Breakout rooms, with a business license" },
      },
      "meeting-recording-storage-free-plan": {
        "Google Meet": { valueText: "No recording on the free plan" },
        "Microsoft Teams": { valueText: "No recording on the free plan" },
      },
      "mobile-app-support": {
        "Google Meet": { valueText: "iPhone and Android" },
        "Microsoft Teams": { valueText: "iPhone and Android" },
      },
      "security-certifications": {
        "Google Meet": {
          valueText: "Google Workspace: ISO 27001, SOC 2, SOC 3 and FedRAMP",
          valueNumber: null,
          winner: false,
        },
        "Microsoft Teams": {
          valueText: "ISO 27001, ISO 27018, SOC 1 and SOC 2",
          valueNumber: null,
          winner: false,
        },
      },
      "free-plan-monthly-cost": {
        "Google Meet": { valueText: "$0", valueNumber: 0, winner: false },
        "Microsoft Teams": { valueText: "$0", valueNumber: 0, winner: false },
      },
      "pro-standard-plan-monthly-cost": {
        "Google Meet": { valueText: "$14 per user with a one-year commitment (Business Standard)", valueNumber: 14 },
        "Microsoft Teams": { valueText: "$7 per user billed yearly (Microsoft 365 Business Basic)", valueNumber: 7 },
      },
      "pro-plan-participant-limit": {
        "Google Meet": { valueText: "150 participants (Business Standard)", valueNumber: 150 },
        "Microsoft Teams": { valueText: "300 participants (Teams Essentials and Business plans)", valueNumber: 300 },
      },
      "cloud-storage-included": {
        "Google Meet": {
          valueText: "Per user, pooled: 30 GB (Starter), 2 TB (Standard) or 5 TB (Plus)",
          valueNumber: null,
        },
        "Microsoft Teams": { valueText: "10 GB per user (Teams Essentials) or 1 TB per user (Microsoft 365 Business Basic)" },
      },
      "maximum-participants": {
        "Google Meet": { valueText: "1,000 on Enterprise plans", valueNumber: 1000 },
        "Microsoft Teams": { valueText: "1,000 on enterprise plans", valueNumber: 1000 },
      },
      "end-to-end-encryption-coverage": {
        "Google Meet": { valueText: "Optional, only for calls between personal accounts; meetings are cloud encrypted by default" },
        "Microsoft Teams": { valueText: "Optional, with the Teams Premium add-on" },
      },
      "maximum-free-participants": {
        "Microsoft Teams": { valueText: "100 participants", valueNumber: 100 },
      },
    },

    entityText: {
      "Google Meet": {
        shortDesc: "Google's video meeting app, free with a Google Account and included in Google Workspace.",
        bestFor: "People who mainly need calls, and teams that already use Google Workspace",
      },
      "Microsoft Teams": {
        shortDesc: "Chat, channels, meetings and a calendar in one app, sold alone or with Microsoft 365.",
        bestFor: "Organizations that use Microsoft 365 or want chat, files and meetings in one place",
      },
    },
    prosCons: {
      "Google Meet": {
        "Free tier with no time limit for group meetings (up to 24 hours)":
          "Free for up to 100 people and 60 minutes, with no time limit on calls between two people",
        "Automatic meeting transcription and AI-powered notes via 'Take Notes for me' feature":
          "Transcripts and AI notes with 'Take notes for me', from Business Standard",
        "Cleaner, more intuitive user interface with minimal learning curve":
          "Little to learn: a meeting opens in the browser, with the controls in one bar",
        "Lower pricing for workspace upgrades ($6-18/user/month)":
          "Included in every Google Workspace business plan, from $7 per user a month with a one-year commitment",
        "Limited advanced chat and messaging features compared to Teams":
          "Team messaging is in Google Chat, not in Meet itself",
        "Weaker enterprise security certifications and compliance tools":
          "Recording, breakout rooms and polls need Business Standard or higher",
        "No native CRM or task management integration":
          "Business Starter holds 100 people per meeting, against 300 on Teams Essentials",
      },
      "Microsoft Teams": {
        "Deep integration with Microsoft 365 suite (Outlook, Excel, Word, SharePoint, OneDrive)":
          "Works with Outlook, SharePoint, OneDrive and the Office apps in Microsoft 365",
        "Advanced messaging with dedicated channels, threaded conversations, and Queues app for support workflows":
          "Chats, channels and threads in the same app as meetings",
        "Superior enterprise security with advanced threat protection and multi-layer authentication":
          "Works with Microsoft's tools for data loss prevention, legal discovery and audit logs",
        "Teams Premium offers AI-powered meeting recap, advanced meeting protection, and attendee engagement metrics":
          "Teams Premium adds AI meeting recap, watermarks and end-to-end encryption for meetings",
        "April 2026 UI improvements for cleaner navigation and smarter chat suggestions":
          "Recording and meetings of up to 300 people from $4 per user a month billed yearly",
        "Higher base cost ($6/month for Teams Essentials, $12.50+ for full Microsoft 365)":
          "No meeting recording or breakout rooms on the free plan",
        "Steeper learning curve for new users due to complexity of features and interface density":
          "More to find your way around, because chats, channels, meetings and a calendar share one app",
        "Premium features (like AI notes and advanced protection) require separate subscriptions":
          "AI meeting recap needs Teams Premium ($10 per user a month, billed yearly) or a Microsoft Copilot license",
      },
    },

    faqAnswers: {
      "Is Google Meet free?":
        "Yes. Anyone with a Google Account can hold a meeting of up to 100 people for up to 60 minutes at no cost, and calls between two people have no time limit. Live captions are included, but recording is not. Google Workspace plans raise the limit to 24 hours. Business Starter costs $7 per user a month and holds 100 people; Business Standard costs $14, holds 150 and adds recording, breakout rooms and AI notes, both with a one-year commitment. Guests can join without a Google Account if someone in the meeting lets them in.",
      "Why do companies use Teams instead of Meet or Zoom?":
        "Often because they already pay for it. Many Microsoft 365 plans include Teams: Business Basic costs $7 per user a month and Business Standard $14, both billed yearly. Teams also puts chat, channels, files and meetings in one app, schedules from Outlook and stores files in SharePoint and OneDrive. Companies with strict rules can use Microsoft's data loss prevention, legal discovery and audit tools with it, and Teams Phone can replace an office phone system for an extra fee. The trade-off is that there is more to learn than in Meet. Microsoft also sells its 365 plans without Teams, so check which version you have.",
      "Can Google Meet and Microsoft Teams work together?":
        "Partly. The two apps don't connect to each other, but anyone can join the other side's meeting from its link in a browser. Meet guests need someone in the meeting to let them in, and Teams guests can join without an account if the organizer allows it. Meeting rooms can cross over too: Google says its Meet hardware can join Teams meetings at no additional cost, though some Teams features might not work, and Microsoft says Teams Rooms devices can join Google Meet.",
      "Does Google Meet have AI features?":
        "Yes, mostly on paid plans. 'Take notes for me' writes meeting notes into a Google Doc, and also works for in-person meetings and for calls on Zoom and Teams. It comes with Business Standard and Plus, Enterprise Standard and Plus, and Google's AI Pro and Ultra plans. Speech translation comes with those too. Live captions are free for everyone. In Teams, AI meeting recap needs the Teams Premium add-on at $10 per user a month billed yearly, or a Microsoft Copilot license, which costs $30 per user a month billed yearly on enterprise plans.",
    },

    expertAnalysisReplacements: {
      "Google Meet and Microsoft Teams are the two dominant enterprise video conferencing platforms — and their competition in 2026 reflects a broader battle between Google Workspace and Microsoft 365 for enterprise productivity suite dominance. The choice between them is rarely about the video conferencing feature alone; it's almost always about which broader productivity ecosystem the organization has adopted.":
        "Google Meet and Microsoft Teams both come with a larger set of office tools: Meet with Google Workspace, Teams with many Microsoft 365 plans. That is why the choice is rarely about video alone. It usually follows the email, calendar and documents your organization already uses.",
      "Google Meet in 2026 is included with every Google Workspace tier (Business Starter at $6/user/month through Enterprise Plus at $25+/user/month) and is available free for personal Gmail accounts (60-minute meetings up to 100 participants). Google Meet's design philosophy is radically simple: browser-based video conferencing that requires no software installation, opens directly from Gmail or Google Calendar, and focuses on reliability and ease of use over feature depth. Key 2026 features: noise cancellation, automatic captions with real-time translation (60+ languages), background blur/replacement, breakout rooms, polling, Q&A mode, and integration with Google Workspace tools (Docs, Slides, Sheets, Drive). Google Duet AI (now Gemini for Meet) adds AI-generated meeting summaries, action item extraction, \"take notes for me\" functionality, and AI-driven noise suppression. Google Meet's capacity scales to 1,000 participants on Enterprise tier. The platform's simplicity is its greatest strength and greatest limitation — features that Zoom or Teams added years ago (whiteboards, complex integrations, advanced admin controls) have come to Meet later and with less depth.":
        "Google Meet is free with a Google Account, for meetings of up to 100 people and 60 minutes, and is included in every Google Workspace business plan. Those plans cost $7 (Business Starter), $14 (Business Standard) or $22 (Business Plus) per user a month with a one-year commitment, and hold 100, 150 and 500 people. Enterprise plans hold up to 1,000. On a computer a meeting opens in the browser with nothing to install, and you can start one from Google Calendar. Live captions are free. Recording, noise cancellation, breakout rooms, polls, Q&A, translated captions and the Gemini notes start at Business Standard, so the cheapest plan is close to the free one with longer meetings. That is the main limit to check before you buy.",
      "Microsoft Teams is a full-stack collaboration platform that combines video conferencing, chat, file collaboration (SharePoint/OneDrive integration), VoIP calling (Teams Phone), project management connections (Planner, To Do), and custom app integrations into a unified workspace. Microsoft 365 Business Basic ($6/user/month) includes Teams; higher tiers add more Teams features. Teams in 2026 reaches 320 million monthly active users — the largest enterprise collaboration platform by user count. Teams Copilot (Microsoft's AI integration) provides meeting transcription, AI-generated summaries, intelligent recaps with follow-ups, and the ability to ask Copilot questions about meeting content after the fact. Teams has enterprise-grade administrative controls: conditional access policies, data loss prevention, eDiscovery, advanced audit logs — features that matter to compliance-heavy industries (finance, healthcare, legal). Teams Phone (VoIP calling system) can replace traditional business phone systems with Direct Routing or Calling Plans. The platform's complexity is its biggest barrier: Teams has significantly more features than most users need, and interface navigation can be overwhelming. The mobile app experience on Teams is notably worse than its desktop app.":
        "Microsoft Teams puts meetings beside chats, channels, files and a calendar. Microsoft said in October 2023 that it had more than 320 million monthly active users. Teams Essentials costs $4 per user a month and Microsoft 365 Business Basic, which includes Teams, costs $7, both billed yearly. Both hold meetings of up to 300 people and include recording, and enterprise plans hold 1,000. AI meeting recap needs the Teams Premium add-on ($10 per user a month, billed yearly) or a Microsoft Copilot license. Organizations with strict rules can use Microsoft's conditional access, data loss prevention, legal discovery and audit tools with Teams. Teams Phone, which replaces an office phone system, starts at $10 per user a month billed yearly on top of a Teams license. The cost of all this is that there is more to find your way around than in Meet.",
      "The key decision factors in 2026: If your organization uses Google Workspace (Gmail, Drive, Docs, Sheets, Slides), Google Meet is the natural choice — seamless calendar integration, shared Drive access in meetings, and familiar Google UX. If your organization uses Microsoft 365 (Outlook, SharePoint, Word, Excel, PowerPoint), Microsoft Teams is the natural choice — meetings launch directly from Outlook calendar, Teams connects to SharePoint document libraries, and the whole workflow stays in one ecosystem. Neither platform crosses ecosystem boundaries effectively.":
        "Start with what you use now. If your organization works in Gmail, Google Calendar, Drive and Docs, Meet fits with no extra cost. If it works in Outlook, Word, Excel and SharePoint, Teams fits, as long as your Microsoft 365 plan is one that includes it. You can still join the other side's meetings from a link.",
      "The 2026 verdict: Google Meet wins for organizations that prioritize simplicity, have adopted Google Workspace, or need cross-browser video conferencing that requires no client install. Teams wins for enterprises needing unified communications (voice + video + chat + file collaboration), advanced compliance controls, and deep Microsoft 365 integration. For Workspace-native organizations, Meet is the complete solution. For 365-native enterprises, Teams is irreplaceable.":
        "The 2026 verdict: Google Meet suits people who only need calls and teams on Google Workspace. Teams suits organizations on Microsoft 365, and teams that want messages, files, calls and meetings in one app. If you are buying for meetings alone and need recording, Teams Essentials at $4 costs less than Business Standard at $14, although the Google plan also brings email, documents and 2 TB of storage per user.",
    },

    sources: [
      { claim: "Google Meet free: up to 100 people and 60 minutes, no limit on calls between two people; up to 1,000 people on paid plans", url: MEET_PRODUCT },
      { claim: "Google Workspace $7, $14 and $22 per user a month on annual plans", url: WORKSPACE_PRICES },
      { claim: "Meet participants by plan and storage of 30 GB, 2 TB and 5 TB per user", url: WORKSPACE_PRICING },
      { claim: "Recording, breakout rooms, polls, Q&A and noise cancellation start at Business Standard; 24-hour meetings on all Business plans", url: MEET_BY_EDITION },
      { claim: "Plans with 'Take notes for me', transcripts and speech translation", url: MEET_PREMIUM },
      { claim: "'Take notes for me' in in-person meetings and in Zoom and Teams calls", url: MEET_NOTES },
      { claim: "Which plans can record a Meet meeting", url: MEET_RECORDING },
      { claim: "Live captions for all Meet users", url: MEET_CAPTIONS },
      { claim: "Translated captions from Business Standard", url: MEET_TRANSLATION },
      { claim: "Meet encryption: end-to-end only for calls between personal accounts", url: MEET_ENCRYPTION },
      { claim: "Joining Meet without a Google Account", url: MEET_JOIN },
      { claim: "Meeting chat and Google Chat", url: MEET_CHAT },
      { claim: "Meet hardware can join Teams meetings at no additional cost", url: MEET_HARDWARE },
      { claim: "Google Workspace: ISO 27001, SOC 2, SOC 3, FedRAMP", url: WORKSPACE_SECURITY },
      { claim: "Teams Essentials $4, Business Basic $7, Teams Premium $10 and Teams Phone from $10, billed yearly; storage of 10 GB or 1 TB per user", url: TEAMS_BUSINESS_PRICING },
      { claim: "Microsoft 365 Business Standard $14 per user a month, billed yearly", url: M365_PRICING },
      { claim: "Microsoft 365 suites are sold with and without Teams; new prices from July 1, 2026", url: M365_PRICE_UPDATE },
      { claim: "Microsoft 365 Copilot for enterprise $30 per user a month, billed yearly", url: COPILOT_PRICING },
      { claim: "Teams free plan: 60 minutes, 100 people, no recording or breakout rooms", url: TEAMS_FREE },
      { claim: "Teams meetings of up to 300 people on business plans and 1,000 on enterprise plans", url: TEAMS_LIMITS },
      { claim: "Teams: more than 320 million monthly active users (October 24, 2023)", url: TEAMS_USERS },
      { claim: "Teams Premium: AI recap, watermarks and end-to-end encryption", url: TEAMS_PREMIUM },
      { claim: "Teams AI recap needs Teams Premium or a Microsoft Copilot license", url: TEAMS_RECAP },
      { claim: "Facilitator takes notes in in-person meetings with a Microsoft Copilot license", url: TEAMS_FACILITATOR },
      { claim: "Joining a Teams meeting without an account, if the organizer allows it", url: TEAMS_JOIN },
      { claim: "Teams standards (ISO 27001, ISO 27018, SOC 1, SOC 2) and compliance tools", url: TEAMS_SECURITY },
      { claim: "Teams Rooms can join Google Meet meetings", url: TEAMS_ROOMS_JOIN },
    ],

    retiredClaims: [
      "up to 24 hours",
      "reduced from 24 hours",
      "$6/user",
      "$6.00",
      "$6-18",
      "$6 (Teams Essentials)",
      "$12.50",
      "$12/user",
      "$15-$20",
      "5GB",
      "5000 (Google Drive)",
      "150 (standard meetings)",
      "2,170 reviews",
      "3,669 reviews",
      "147 updates",
      "Duet AI",
      "2026 reaches 320 million",
      "April 2026 UI",
    ],
  },
};
