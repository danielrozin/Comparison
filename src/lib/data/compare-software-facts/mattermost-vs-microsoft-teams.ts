// Mattermost vs Microsoft Teams, checked Dec 31, 2026.
//
// The page gave Mattermost a $10 plan (it now prices every paid plan by quote),
// said it has no AI (it has AI agents and live transcription) and that a meeting
// holds 1,000 people (it recommends 50 in a call). Teams had 380 million users
// (Microsoft's last figure is more than 320 million, October 2023), a $6 Teams
// Essentials plan (it is $4) and "Copilot Pro" features that come with Teams
// Premium or a Microsoft Copilot license. Mattermost's user count had no source.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const MM_PRICING = "https://mattermost.com/pricing/";
const MM_EDITIONS = "https://docs.mattermost.com/product-overview/editions-and-offerings";
const MM_LICENSE = "https://github.com/mattermost/mattermost/blob/master/LICENSE.txt";
const MM_CALLS = "https://docs.mattermost.com/end-user-guide/collaborate/make-calls";
const MM_LIMITS = "https://docs.mattermost.com/administration-guide/manage/product-limits";
const MM_AGENTS = "https://docs.mattermost.com/end-user-guide/agents.html";
const MM_M365 = "https://docs.mattermost.com/integrations-guide/mattermost-mission-collaboration-for-m365";
const MM_INTEGRATIONS = "https://docs.mattermost.com/integrations-guide/popular-integrations";
const MM_OFFLINE = "https://docs.mattermost.com/deployment-guide/air-gapped-operations";
const MM_TRUST = "https://trust.mattermost.com/";
const TEAMS_BUSINESS_PRICING = "https://www.microsoft.com/en-us/microsoft-teams/compare-microsoft-teams-business-options";
const TEAMS_ENTERPRISE_PRICING = "https://www.microsoft.com/en-us/microsoft-teams/compare-microsoft-teams-enterprise-options";
const TEAMS_FREE =
  "https://support.microsoft.com/en-us/office/learn-more-about-subscriptions-for-microsoft-teams-free-1061bbd0-6d97-46a6-8ca0-21059be3eee3";
const TEAMS_LIMITS = "https://learn.microsoft.com/en-us/microsoftteams/limits-specifications-teams";
const TEAMS_USERS = "https://www.microsoft.com/en-us/investor/events/fy-2024/earnings-fy-2024-q1";
const TEAMS_RECAP = "https://support.microsoft.com/en-us/teams/meetings/recap-in-microsoft-teams";
const TEAMS_COMPLIANCE = "https://learn.microsoft.com/en-us/microsoftteams/security-compliance-overview";
const TEAMS_LOCATION = "https://learn.microsoft.com/en-us/microsoftteams/privacy/location-of-data-in-teams";
const MICROSOFT_HIPAA = "https://learn.microsoft.com/en-us/compliance/regulatory/offering-hipaa-hitech";

export const MATTERMOST_VS_MICROSOFT_TEAMS: Record<string, CompareContentOverride> = {
  "mattermost-vs-microsoft-teams": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,

    metaDescription:
      "Mattermost usually runs on your own server. Microsoft Teams is a cloud service with large meetings. Compare prices, calls, AI and data control.",
    shortAnswer:
      "Microsoft Teams is a cloud service that puts chats, channels, meetings and a calendar in one app. Mattermost centers on channels and threads, and usually runs on your organization's own server, so you decide where the data is kept. Teams Essentials costs $4 per user a month billed yearly. Mattermost has two free versions, Entry and Team Edition, and prices its paid plans by quote.",
    verdict:
      "Choose Microsoft Teams if you already pay for a Microsoft 365 plan that includes it, or if you hold scheduled video meetings. Choose Mattermost if you need to keep messages on your own server, want to read or change the source code, or work in a network without internet access, and you have people to run it.",
    quickAnswerTldr:
      "Microsoft Teams suits organizations that use Microsoft 365 or hold larger meetings. Mattermost suits organizations that need messages on their own server and have the IT staff to run it.",
    quickAnswerKeyFact:
      "Teams Essentials costs $4 per user a month billed yearly, with meetings of up to 300 people. Mattermost publishes no prices for its paid plans, and recommends up to 50 people in a call.",
    quickAnswerWinnerReason:
      "It depends on what you need: Teams for meetings and Microsoft 365, Mattermost for control over where the data is kept.",

    dropKeyDifferences: [
      // No figure from Mattermost to set against Microsoft's.
      "Monthly Active Users (2025)",
      // The label names 2025; the current AI features are in the transcription row and the FAQ.
      "AI Features (2025)",
    ],
    keyDifferences: {
      "Deployment Model": {
        entityAValue: "Self-hosted, or hosted by Mattermost for Enterprise customers on request",
        entityBValue: "Cloud service run by Microsoft",
      },
      "Source Code Availability": {
        entityAValue: "Open core: source code under AGPL v3, paid features proprietary",
      },
      "Starting Price (Per User/Month)": {
        entityAValue: "Free (Entry or Team Edition, on your own server); paid plans by quote",
        entityBValue: "Teams Essentials: $4/user a month, billed yearly",
        winner: "tie",
      },
      "Enterprise Integration Depth": {
        entityAValue: "Can be embedded in Teams and Outlook (beta); ready-made links to GitHub, GitLab, Jira and Zoom",
        entityBValue: "Works with Outlook, SharePoint, OneDrive and the Office apps in Microsoft 365",
      },
      "Data Residency/Compliance": {
        entityAValue: "You choose the server, so you decide where the data is kept",
        entityBValue: "Stored in Microsoft's cloud, in the region tied to your organization",
      },
    },

    keepAttributeSlugs: [
      "base-subscription-cost-per-user-month-",
      "meeting-participant-limit-single-meeting-",
      "real-time-ai-meeting-transcription",
      "api-customization-extensibility",
      "native-microsoft-office-integration",
    ],
    attributeUnits: {
      "meeting-participant-limit-single-meeting-": null,
    },
    attributes: {
      "base-subscription-cost-per-user-month-": {
        Mattermost: { valueText: "Free (Entry or Team Edition, on your own server); paid plans by quote", valueNumber: null },
        "Microsoft Teams": { valueText: "$4 per user a month (Teams Essentials, billed yearly)", valueNumber: 4 },
      },
      "meeting-participant-limit-single-meeting-": {
        Mattermost: {
          valueText: "Group audio calls, 50 people recommended; video only in direct messages (experimental)",
          valueNumber: 50,
          winner: false,
        },
        "Microsoft Teams": {
          valueText: "Meetings: 100 people free, up to 300 on business plans and 1,000 on enterprise plans",
          valueNumber: 1000,
          winner: true,
        },
      },
      "real-time-ai-meeting-transcription": {
        Mattermost: { valueText: "Live transcription and call summaries on the Enterprise plans", winner: false },
        "Microsoft Teams": {
          valueText: "Meeting transcripts from Teams Essentials; AI recap with Teams Premium or a Microsoft Copilot license",
          winner: true,
        },
      },
      "api-customization-extensibility": {
        Mattermost: { valueText: "REST API, webhooks and plugins, with public source code", winner: true },
        "Microsoft Teams": { valueText: "Microsoft Graph API and Teams apps, without access to the source code", winner: false },
      },
      "native-microsoft-office-integration": {
        Mattermost: {
          valueText: "Can be embedded in Teams and Outlook (beta), with add-ons for Microsoft Calendar and Teams meetings",
          winner: false,
        },
        "Microsoft Teams": {
          valueText: "Built in with SharePoint, OneDrive and the Office apps in Microsoft 365 plans",
          winner: true,
        },
      },
    },

    entityText: {
      Mattermost: {
        shortDesc: "Open core team messaging app that an organization usually runs on its own server.",
        bestFor:
          "Organizations that must control where their messages are kept, want to read or change the source code, and have IT staff to run a server",
      },
      "Microsoft Teams": {
        shortDesc: "Chat, channels, meetings and a calendar in one app, sold alone or with Microsoft 365.",
        bestFor: "Organizations that use Microsoft 365 or hold larger scheduled meetings",
      },
    },
    prosCons: {
      Mattermost: {
        "100% open-source codebase with community audit capability":
          "The source code is public under AGPL v3, so you can audit and modify it (paid features are proprietary)",
        "Full on-premise deployment with complete data control":
          "You decide where the data is kept: on your own servers, in a private cloud or on a network with no internet access",
        "HIPAA, GDPR, FedRAMP 5-ready compliance certifications": "Its Trust Center lists ISO 27001 and SOC 2 Type II",
        "Lower total cost of ownership for large deployments (200+ users)":
          "Two free versions to run on your own server: Entry, suited to teams under 50, and Team Edition, meant for under 250 users",
        "Customizable workflows, bots, and integrations via REST API":
          "AI agents that work with the AI model you choose, plus plugins, webhooks and a REST API",
        "Requires in-house IT infrastructure and maintenance overhead":
          "Someone has to install, update and secure the server, and paid plans have no public prices",
        "Significantly smaller ecosystem with 500k vs 380M users globally":
          "Group calls are audio with screen sharing; for larger video meetings you connect Teams, Zoom or Pexip",
        "No native generative AI capabilities as of 2025":
          "Of its two free versions, Entry shows only the latest 10,000 channel messages",
      },
      "Microsoft Teams": {
        "Seamless integration with Outlook, OneDrive, SharePoint, and Office apps":
          "Works with Outlook, SharePoint, OneDrive and the Office apps in Microsoft 365",
        "380 million monthly active users (2025) ensuring broad compatibility":
          "More than 320 million monthly active users (October 2023)",
        "Copilot Pro with AI meeting summaries, real-time transcription, and content drafting":
          "AI meeting recap with the Teams Premium add-on or a Microsoft Copilot license",
        "Enterprise-grade security with multiple compliance certifications":
          "Microsoft lists ISO 27001, SOC 1, SOC 2 and HIPAA among the standards Teams uses",
        "Rich calendar scheduling, meeting recording, and live transcription included":
          "Meeting recordings and transcripts are included from Teams Essentials",
        "Proprietary platform with vendor lock-in to Microsoft ecosystem":
          "Its source code is closed, and it is most useful to organizations already on Microsoft 365",
        "Data stored in Microsoft cloud; limited on-premise control":
          "Messages and files are stored in Microsoft's cloud, not on your own server",
        "Higher per-user licensing costs scale quickly across large teams":
          "The free plan is for personal use; for work, each user needs a license, from $4 a month billed yearly",
      },
    },

    faqAnswers: {
      "Can Mattermost run completely offline or on-premise?":
        "Yes. Mattermost can run on your own servers, and its documentation covers networks with no direct internet access. You then handle storage, backups and access yourself. Microsoft Teams is a cloud service, and its data is stored in Microsoft's cloud in the region tied to your organization.",
      "Which platform has better AI meeting features?":
        "Microsoft Teams, for most companies. Meeting transcripts come with Teams Essentials, and AI recap needs the Teams Premium add-on, at $10 per user a month billed yearly, or a Microsoft Copilot license. Mattermost has live transcription and summaries for its audio calls on the Enterprise plans. Its AI agents, which can search, read and post in Mattermost, are also on the Entry and Professional plans.",
      "Which is cheaper for a 500-person team?":
        "You need a quote from Mattermost to know. Its free Team Edition is meant for under 250 users and its Professional plan goes up to 250, so 500 people need an Enterprise plan, which has no public price. Microsoft's business plans are for up to 300 employees. For 500 people, Teams Enterprise at $8.55 per user a month, billed yearly, comes to $4,275 a month. With Mattermost, add the cost of the server and the people who run it.",
      "Does Mattermost work with Microsoft Office and Outlook?":
        "Yes, partly. Mattermost can be embedded in Teams, Outlook and other Microsoft 365 apps. That feature is in beta and comes with the Entry, Enterprise and Enterprise Advanced plans. There are also add-ons for Microsoft Calendar and for starting Teams meetings. Microsoft Teams goes further, because it works directly with Outlook, SharePoint, OneDrive and the Office apps in Microsoft 365.",
      "Which platform meets GDPR and healthcare compliance requirements better?":
        "Either can fit, and in both cases your own setup has to comply too. Mattermost lets you keep all data on your own server, which you then have to secure, and its Trust Center lists GDPR, ISO 27001 and SOC 2 Type II. Microsoft lists HIPAA, ISO 27001, SOC 1 and SOC 2 among the standards Teams uses, and its HIPAA agreement covers Teams. Microsoft also says that using its services does not by itself make you HIPAA compliant.",
    },

    sources: [
      {
        claim: "Mattermost: all paid plans by quote, Professional up to 250 users, hosted version, live transcription and summaries for Enterprise",
        url: MM_PRICING,
      },
      { claim: "Mattermost Entry: latest 10,000 messages; Team Edition: under 250 users; open core", url: MM_EDITIONS },
      { claim: "Mattermost source code under AGPL v3 or a commercial license", url: MM_LICENSE },
      { claim: "Mattermost calls: audio with screen sharing, video in direct messages only, transcription on Enterprise plans", url: MM_CALLS },
      { claim: "Mattermost recommends up to 50 people in a call", url: MM_LIMITS },
      { claim: "Mattermost AI agents on Entry, Professional and the Enterprise plans", url: MM_AGENTS },
      { claim: "Mattermost embedded in Teams and Outlook, in beta, not on Professional", url: MM_M365 },
      { claim: "Mattermost integrations: GitHub, GitLab, Jira, Zoom, Pexip, Microsoft Calendar and Teams meetings", url: MM_INTEGRATIONS },
      { claim: "Mattermost runs without internet access", url: MM_OFFLINE },
      { claim: "Mattermost: ISO 27001, SOC 2 Type II and GDPR", url: MM_TRUST },
      {
        claim: "Teams Essentials $4 and Teams Premium $10, billed yearly; recordings with transcripts; business plans for up to 300 employees",
        url: TEAMS_BUSINESS_PRICING,
      },
      { claim: "Teams Enterprise $8.55 billed yearly; meetings of up to 1,000 people", url: TEAMS_ENTERPRISE_PRICING },
      { claim: "Teams free plan: personal use, meetings of up to 100 people", url: TEAMS_FREE },
      { claim: "Teams meetings of up to 300 people on business plans and 1,000 on enterprise plans", url: TEAMS_LIMITS },
      { claim: "Teams: more than 320 million monthly active users (October 24, 2023)", url: TEAMS_USERS },
      { claim: "Teams AI recap needs Teams Premium or a Microsoft Copilot license", url: TEAMS_RECAP },
      { claim: "Standards Teams uses: ISO 27001, SOC 1, SOC 2 and HIPAA", url: TEAMS_COMPLIANCE },
      { claim: "Teams data is stored in the region tied to your organization", url: TEAMS_LOCATION },
      { claim: "Microsoft's HIPAA agreement covers Teams, but does not by itself achieve compliance", url: MICROSOFT_HIPAA },
    ],

    retiredClaims: [
      "380 million",
      "380M",
      "500,000",
      "500k",
      "40% less",
      "$10/user",
      "$10 (",
      "$5,000",
      "$6/user",
      "$6 (",
      "$3,000",
      "Copilot Pro",
      "FedRAMP",
      "10,000 participants",
      "no generative AI",
    ],
  },
};
