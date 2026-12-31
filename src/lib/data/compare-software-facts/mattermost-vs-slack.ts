// Mattermost vs Slack, checked Dec 31, 2026.
//
// The page gave Mattermost a $10 managed plan (it now prices every paid plan by
// quote), called it fully open source with unlimited history on every plan (it is
// open core, and the free Entry version shows the latest 10,000 messages), and
// gave Slack Pro at $12.50 (it is $7.25 billed yearly or $8.75 billed monthly).
// Daily user counts for both had no source, so those rows are dropped.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const MM_PRICING = "https://mattermost.com/pricing/";
const MM_EDITIONS = "https://docs.mattermost.com/product-overview/editions-and-offerings";
const MM_LICENSE = "https://github.com/mattermost/mattermost/blob/master/LICENSE.txt";
const MM_LICENSE_FAQ = "https://docs.mattermost.com/product-overview/faq-license";
const MM_INTEGRATIONS = "https://docs.mattermost.com/integrations-guide/popular-integrations";
const MM_TRUST = "https://trust.mattermost.com/";
const SLACK_PRICING = "https://slack.com/pricing";
const SLACK_FREE_LIMITS = "https://slack.com/help/articles/115002422943-Usage-limits-for-free-workspaces";
const SLACK_PLANS = "https://slack.com/help/articles/115003205446-Slack-plans-and-features";
const SLACK_RESIDENCY = "https://slack.com/help/articles/360035633934-Data-residency-for-Slack";
const SLACK_HOSTING = "https://slack.com/trust/data-management";
const SLACK_HIPAA = "https://slack.com/help/articles/360020685594-Slack-and-HIPAA";
const SLACK_VS_MM = "https://slack.com/blog/compare/slack-vs-mattermost";

export const MATTERMOST_VS_SLACK: Record<string, CompareContentOverride> = {
  "mattermost-vs-slack": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,

    metaDescription:
      "Mattermost usually runs on your own server. Slack is a cloud service. Compare prices, free plans, integrations, compliance and data control.",

    shortAnswer:
      "Slack is a cloud service you sign up for and start using. Mattermost is usually installed on your organization's own server, so you decide where the data is kept. Slack Pro costs $7.25 per user a month billed yearly, or $8.75 billed monthly. Mattermost has two free versions, Entry and Team Edition, and prices its paid plans by quote.",
    verdict:
      "Choose Mattermost if you need to keep messages on your own server, want to read or change the source code, or work in a network without internet access, and you have people to run it. Choose Slack if you want to start without a server, connect many apps, and leave hosting and updates to the vendor.",
    quickAnswerTldr:
      "Slack suits teams that want to start quickly and connect many apps, with 2,600+ in its directory. Mattermost suits organizations that need messages on their own server and have the IT staff to run it.",
    quickAnswerKeyFact:
      "Slack Pro costs $7.25 per user a month billed yearly, or $8.75 billed monthly. Mattermost publishes no prices for its paid plans, and its two free versions run on your own server.",
    quickAnswerWinnerReason: "Slack: no server to run and more apps. Mattermost: control over where the data is kept.",

    // Neither company publishes a current daily user figure.
    dropKeyDifferences: ["Daily Active Users (2026)"],
    keyDifferences: {
      "Deployment Model": {
        entityAValue: "Self-hosted, or hosted by Mattermost for Enterprise customers on request",
        entityBValue: "Cloud service hosted by Slack; no self-hosted option",
        winner: "tie",
      },
      "Cost Per User/Month (Standard Plan)": {
        entityAValue: "Free (Entry or Team Edition, on your own server); paid plans by quote",
        entityBValue: "Pro: $7.25 billed yearly or $8.75 billed monthly",
        winner: "tie",
      },
      "Message Search History": {
        entityAValue: "Latest 10,000 messages on Entry (free); unlimited on Professional",
        entityBValue: "Last 90 days on the free plan; unlimited on paid plans",
        winner: "tie",
      },
      "Source Code Access": {
        entityAValue: "Open core: source code under AGPL v3, paid features proprietary",
        entityBValue: "Proprietary, no access",
      },
      "Integrations Available": {
        entityAValue: "Ready-made ones for GitHub, GitLab, Jira and Zoom, plus plugins, webhooks and an API",
        entityBValue: "2,600+ apps in its directory",
      },
      "Data Residency Compliance": {
        entityAValue: "You choose the server, so you decide where the data is kept",
        entityBValue: "Region of your choice for messages and files on Business+ and Enterprise+",
      },
    },

    // Users: no source for either. Setup time: invented figures.
    quickAnswerWinnerName: null,
    keepAttributeSlugs: [
      "source-code-access",
      "available-integrations",
      "monthly-cost-100-person-org-pro-tier-",
      "deployment-options",
      "soc-2-compliance",
    ],
    attributeUnits: {
      "available-integrations": null,
    },
    attributes: {
      "source-code-access": {
        Mattermost: { valueText: "Open core: source code under AGPL v3, paid features proprietary", winner: true },
      },
      "available-integrations": {
        Mattermost: {
          valueText: "Ready-made ones for GitHub, GitLab, Jira and Zoom, plus plugins, webhooks and an API",
          valueNumber: null,
          winner: false,
        },
        Slack: { valueText: "2,600+ apps in its directory", valueNumber: 2600, winner: true },
      },
      "monthly-cost-100-person-org-pro-tier-": {
        Mattermost: { valueText: "By quote (Professional)", valueNumber: null, winner: false },
        Slack: { valueText: "$725 (Pro billed yearly) or $875 (billed monthly)", valueNumber: 725, winner: false },
      },
      "deployment-options": {
        Mattermost: {
          valueText: "Self-hosted, or hosted by Mattermost for Enterprise customers on request",
          winner: false,
        },
        Slack: { valueText: "Cloud service hosted by Slack; no self-hosted option", winner: false },
      },
      "soc-2-compliance": {
        Mattermost: { valueText: "SOC 2 Type II report for Mattermost; you secure your own server" },
        Slack: { valueText: "Holds SOC 2 certification for its service" },
      },
    },

    entityText: {
      Mattermost: {
        shortDesc: "Open core team messaging app that an organization usually runs on its own server.",
        bestFor:
          "Organizations that must control where their messages are kept, want to read or change the source code, and have IT staff to run a server",
      },
      Slack: {
        shortDesc: "Team messaging app built around channels, direct messages and threads, owned by Salesforce.",
        bestFor: "Teams that want to start without running a server and connect many other apps",
      },
    },
    prosCons: {
      Mattermost: {
        "Zero per-user licensing costs (self-hosted model) or $10/user/month (managed service)":
          "Two free versions to run on your own server: Entry, suited to teams under 50, and Team Edition, meant for under 250 users",
        "Full source code access enables custom branding, security audits, and feature modifications":
          "The source code is public under AGPL v3, so you can audit and modify it (paid features are proprietary)",
        "Unlimited message search history and user limits regardless of plan tier":
          "Unlimited message search history from the Professional plan, and no user limit on the Enterprise plans",
        "Complete data residency control—host on own servers or private cloud infrastructure":
          "You decide where the data is kept: on your own servers, in a private cloud or on a network with no internet access",
        "GDPR/HIPAA/SOC 2 compliance achievable through self-hosting without vendor lock-in":
          "Its Trust Center lists ISO 27001 and SOC 2 Type II",
        "Smaller integration ecosystem (500+ vs Slack's 2,000+) limits third-party tool connectivity":
          "Fewer ready-made integrations than Slack's directory of 2,600+ apps",
        "Requires IT infrastructure expertise and server maintenance responsibility":
          "Someone has to install, update and secure the server, and paid plans have no public prices",
      },
      Slack: {
        "2,000+ integrations in official marketplace including Salesforce, Jira, GitHub, and SAP":
          "2,600+ apps in its directory",
        "2.9 million daily active users (2026) creates largest ecosystem and third-party support":
          "Conversation summaries and AI huddle notes are included from the Pro plan",
        "Zero infrastructure management—Slack maintains security, uptime, and scaling":
          "No server to run: Slack hosts the service and takes care of updates",
        "Workflow Builder allows no-code automation without custom development":
          "Workflow Builder automates routine steps without code, on paid plans",
        "Mobile apps with full feature parity and reliable push notifications":
          "iPhone and Android apps with threads, scheduled messages and huddles",
        "$12.50/user/month Pro plan cost scales to $125,000+/year for 1,000-person org (vs Mattermost's marginal cost)":
          "Costs grow with every user: Pro for 1,000 people is $87,000 a year at $7.25 per user a month, billed yearly",
        "Message retention limited to 3 months on free plan; paid plans required for compliance archiving":
          "The free plan shows the last 90 days of messages and connects up to 10 apps",
      },
    },

    faqAnswers: {
      "Can Mattermost match Slack's integration ecosystem?":
        "Not on the number of apps. Slack lists 2,600+ apps in its directory, though its free plan connects up to 10. Mattermost has ready-made integrations for tools such as GitHub, GitLab, Jira and Zoom, and you can add plugins or build your own with webhooks and its API. Check that the exact tools you use are listed before you choose.",
      "Is Mattermost cheaper for large organizations?":
        "It depends on the quote you get, because Mattermost publishes no prices for its paid plans. For 1,000 people, Slack Pro costs $7,250 a month at $7.25 per user, billed yearly. Mattermost's free Team Edition is meant for under 250 users and its Professional plan goes up to 250, so an organization of 1,000 needs an Enterprise quote. Add the cost of the server and the people who run it.",
      "Does Slack offer on-premise or self-hosted options?":
        "No. Slack says it is a cloud-based platform and does not offer a self-hosted option. It runs on Amazon Web Services, and data is stored in the United States unless you choose another region, which needs the Business+ or Enterprise+ plan. If you must run the software yourself, Mattermost can be installed on your own server.",
      "Which platform is better for compliance (GDPR/HIPAA)?":
        "Mattermost gives you more control, because you can keep all messages on your own server, but you are then responsible for securing it. Its Trust Center lists ISO 27001, SOC 2 Type II and GDPR. Slack allows health information covered by HIPAA only on an Enterprise plan with a signed Business Associate Agreement, and lets you choose a data region on Business+ and Enterprise+.",
      "How does Mattermost's open-source license affect enterprise use?":
        "The free Team Edition that Mattermost publishes is under the MIT license, so a company can use it commercially. If you build your own version from the source code, the AGPL v3 license applies, and modified versions must use the same license, unless you buy a commercial license. The Enterprise Edition has its own commercial license, and the features in the paid plans are proprietary and need a subscription.",
    },

    sources: [
      { claim: "Mattermost: all paid plans by quote, Professional up to 250 users, hosted version for Enterprise", url: MM_PRICING },
      {
        claim: "Mattermost Entry: latest 10,000 messages; Team Edition: under 250 users; Professional: unlimited search history; open core",
        url: MM_EDITIONS,
      },
      { claim: "Mattermost source code under AGPL v3 or a commercial license", url: MM_LICENSE },
      { claim: "Mattermost Team Edition under MIT, Enterprise Edition under a commercial license; modified versions keep the open source license", url: MM_LICENSE_FAQ },
      { claim: "Mattermost integrations for GitHub, GitLab, Jira and Zoom", url: MM_INTEGRATIONS },
      { claim: "Mattermost runs without internet access", url: "https://docs.mattermost.com/deployment-guide/air-gapped-operations" },
      { claim: "Mattermost: ISO 27001, SOC 2 Type II and GDPR", url: MM_TRUST },
      { claim: "Slack Pro $7.25 billed yearly or $8.75 billed monthly; 2,600+ apps", url: SLACK_PRICING },
      { claim: "Slack free plan: last 90 days of messages, up to 10 apps", url: SLACK_FREE_LIMITS },
      { claim: "Slack plans: Workflow Builder, full history and huddle notes on paid plans", url: SLACK_PLANS },
      { claim: "Slack data region of your choice on Business+ and Enterprise plans, United States by default", url: SLACK_RESIDENCY },
      { claim: "Slack is hosted with Amazon Web Services", url: SLACK_HOSTING },
      { claim: "Slack and HIPAA: Enterprise plan and a Business Associate Agreement", url: SLACK_HIPAA },
      { claim: "Slack has no self-hosted option and holds SOC 2 certification", url: SLACK_VS_MM },
    ],

    retiredClaims: [
      "2.9M",
      "2.9 million",
      "150,000+",
      "19.3x",
      "$12.50",
      "$10/user",
      "$10,000/month",
      "2,000+",
      "500+",
      "3 months",
      "no per-user",
      "50-60%",
    ],
  },
};
