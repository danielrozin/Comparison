// ClickUp vs Trello (/compare/clickup-vs-trello), checked Dec 31, 2026.
//
// The page said Trello's automation needs a paid add-on (it is built in, with
// 250 runs a month on Free), gave ClickUp unlimited storage on its free plan
// (it has 60 MB) and Trello a 10 GB cap (storage is unlimited, 10 MB a file),
// said Trello has no offline mode (its phone apps do), had the API limits the
// wrong way round and priced the plans at $7 and $6. The "days to proficiency"
// rows had no source and are dropped.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const CLICKUP_PRICING = "https://clickup.com/pricing";
const CLICKUP_FAQS = "https://clickup.com/faqs";
const CLICKUP_OFFLINE = "https://help.clickup.com/hc/en-us/articles/6308895791127-Offline-Mode";
const CLICKUP_API = "https://developer.clickup.com/docs/rate-limits";
const TRELLO_PRICING = "https://trello.com/pricing";
const TRELLO_AUTOMATION = "https://support.atlassian.com/trello/docs/butler-quotas-and-limits/";
const TRELLO_QUESTIONS = "https://www.atlassian.com/blog/trello/trello-common-questions";
const TRELLO_API = "https://developer.atlassian.com/cloud/trello/guides/rest-api/rate-limits/";

const CLICKUP_START = "$9 billed yearly (Core)";
const TRELLO_START = "$5 billed yearly (Standard)";
const CLICKUP_VIEWS = "15+, such as list, board, calendar, table and Gantt";
const TRELLO_VIEWS = "Board on every plan; calendar, timeline, table, dashboard and map on Premium";
const CLICKUP_AUTOMATION = "100 actions a month free; 1,000 on Core; 10,000 on Business";
const TRELLO_AUTOMATION_RUNS = "250 runs a month free; 1,000 on Standard; unlimited on Premium";
const CLICKUP_API_LIMIT = "100 per token on Free, Core and Business";
const TRELLO_API_LIMIT = "600 per token (100 every 10 seconds)";
const CLICKUP_OFFLINE_TEXT = "Yes: view opened tasks and create new ones, but no editing";
const TRELLO_OFFLINE_TEXT = "Yes: changes made offline sync later";

export const CLICKUP_VS_TRELLO: Record<string, CompareContentOverride> = {
  "clickup-vs-trello": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaDescription:
      "Compare ClickUp vs Trello: plan prices, free plan limits, views, automation and ease of use, and which one fits your team.",
    shortAnswer:
      "Trello is the simpler and cheaper tool: a board of cards, free for up to 10 people, with Standard at $5 per user a month billed yearly. ClickUp does more: Core is $9 per user a month billed yearly and adds Gantt charts, goals and time tracking to its tasks and docs. Both include automation on every plan. Pick Trello for a simple board, and ClickUp for projects that need several views.",
    verdict:
      "Choose ClickUp if you need several views of the same work, time tracking, goals and docs in one tool, or a free plan for more than 10 people. Choose Trello if you want a simple board that is quick to learn, a lower price, or automation without a monthly run limit, which comes with Premium at $10 per user a month billed yearly.",
    quickAnswerTldr:
      "ClickUp is the better pick for projects that need many views, time tracking and goals. Trello is the better pick for a simple board: it is free for up to 10 people, and Standard is $5 per user a month billed yearly, against $9 for ClickUp Core.",
    quickAnswerKeyFact:
      "Automation is built into both. ClickUp allows 100 actions a month free and 1,000 on Core. Trello allows 250 runs a month free, 1,000 on Standard and unlimited runs on Premium.",
    quickAnswerWinnerReason:
      "ClickUp has more views and more built-in tools. Trello is easier to learn, costs less and has no limit on automation runs from Premium.",

    // Days to proficiency had no source.
    dropKeyDifferences: ["Learning Curve (Days to proficiency)"],
    keyDifferences: {
      "Starting Price (USD/month, 2026)": { entityAValue: CLICKUP_START, entityBValue: TRELLO_START, winner: "b" },
      "Built-in View Types": { entityAValue: CLICKUP_VIEWS, entityBValue: TRELLO_VIEWS, winner: "a" },
      "Native Automation Workflows": {
        entityAValue: CLICKUP_AUTOMATION,
        entityBValue: TRELLO_AUTOMATION_RUNS,
        winner: "b",
      },
      "Maximum File Storage per Workspace (GB)": {
        entityAValue: "60 MB in total on Free; unlimited from Core",
        entityBValue: "Unlimited; up to 10 MB per file on Free and 250 MB on Standard",
        winner: "b",
      },
      "API Rate Limits (requests/minute)": {
        entityAValue: CLICKUP_API_LIMIT,
        entityBValue: TRELLO_API_LIMIT,
        winner: "b",
      },
      "Mobile App Offline Mode": {
        entityAValue: CLICKUP_OFFLINE_TEXT,
        entityBValue: TRELLO_OFFLINE_TEXT,
        winner: "b",
      },
    },

    quickAnswerWinnerName: null,
    keepAttributeSlugs: [
      "starting-price",
      "free-plan-storage-limit",
      "view-types-available",
      "native-automation-included",
      "api-rate-limit",
      "mobile-app-offline-support",
      "team-collaboration-real-time-features",
    ],
    attributeUnits: {
      "free-plan-storage-limit": null,
      "view-types-available": null,
      "api-rate-limit": null,
    },
    attributes: {
      "starting-price": {
        ClickUp: { valueText: "$9 per user a month billed yearly (Core)", valueNumber: 9, winner: false },
        Trello: { valueText: "$5 per user a month billed yearly (Standard)", valueNumber: 5, winner: true },
      },
      "free-plan-storage-limit": {
        ClickUp: { valueText: "60 MB in total", valueNumber: null, winner: false },
        Trello: { valueText: "Unlimited, up to 10 MB per file", valueNumber: null, winner: true },
      },
      "view-types-available": {
        ClickUp: { valueText: CLICKUP_VIEWS, valueNumber: 15, winner: true },
        Trello: { valueText: TRELLO_VIEWS, valueNumber: null, winner: false },
      },
      "native-automation-included": {
        ClickUp: { valueText: `Yes: ${CLICKUP_AUTOMATION}`, winner: false },
        Trello: { valueText: `Yes: ${TRELLO_AUTOMATION_RUNS}`, winner: true },
      },
      "api-rate-limit": {
        ClickUp: { valueText: `Requests a minute: ${CLICKUP_API_LIMIT}`, valueNumber: 100, winner: false },
        Trello: { valueText: `Requests a minute: ${TRELLO_API_LIMIT}`, valueNumber: 600, winner: true },
      },
      "mobile-app-offline-support": {
        ClickUp: { valueText: CLICKUP_OFFLINE_TEXT, winner: false },
        Trello: { valueText: TRELLO_OFFLINE_TEXT, winner: true },
      },
      "team-collaboration-real-time-features": {
        ClickUp: { valueText: "Comments, mentions, chat, docs and whiteboards" },
        Trello: { valueText: "Comments, mentions and activity on each card" },
      },
    },

    entityText: {
      ClickUp: {
        bestFor: "Teams with several projects at once that want tasks, docs, goals and time tracking in one tool",
      },
    },
    prosCons: {
      ClickUp: {
        "15+ built-in views (list, board, calendar, timeline, gantt, table, workload, etc.) for flexible project visualization":
          "15+ views: list, board, calendar and table are free, Gantt starts at Core, and timeline and workload start at Business",
        "Native automation and custom workflows without third-party integrations":
          "Automation on every plan: 100 actions a month free, 1,000 on Core and 10,000 on Business",
        "Unlimited file storage and workspace customization": "Free plan has no limit on members, while Trello's stops at 10",
        "Advanced reporting and time tracking built-in": "Time tracking, goals and Gantt charts from Core",
        "Offline mode on mobile apps for uninterrupted productivity": "Unlimited storage from Core",
        "Steep learning curve requiring 5-7 days to reach proficiency":
          "More to arrange and learn at the start: Spaces, Folders, Lists and tasks",
        "Interface can feel overwhelming for users managing simple task lists":
          "Can feel like too much if all you need is a simple task list",
      },
      Trello: {
        "Minimal learning curve—users productive within 1-2 days of setup":
          "Quick to learn: a board holds lists, and lists hold cards",
        "Lower entry price at $6/user/month for paid plans":
          "Standard is $5 per user a month billed yearly, or $6 billed monthly",
        "Lightweight and fast performance with zero complexity":
          "Automation is built in: 250 runs a month free and unlimited runs on Premium",
        "Excellent for non-technical teams and visual workflow management":
          "Free for up to 10 people and 10 boards, and a good fit for non-technical teams",
        "Limited to board, list, calendar, and timeline views (5 total)":
          "Calendar, timeline, table, dashboard and map views need Premium, $10 per user a month billed yearly",
        "Automation requires Butler add-on with additional licensing costs":
          "No Gantt charts, goals or time tracking in its plan list",
        "10 GB file storage limit on free plan; paid plans have restrictions":
          "Files stop at 10 MB each on the free plan and 250 MB on Standard",
      },
    },
    faqAnswers: {
      "Which platform is better for small teams?":
        "Trello, if your work fits on a board. It is free for up to 10 people and 10 boards, there is little to learn, and Standard is $5 per user a month billed yearly. That becomes $6, and Premium $12, at your first renewal from February 1, 2027. ClickUp suits small teams that also want docs, goals or Gantt charts, or that have more than 10 people and no budget: its free plan has no limit on members, but only 60 MB of storage.",
      "Can I use ClickUp or Trello offline?":
        "Yes, both, within limits. Trello's phone apps let you work offline and sync your changes when you reconnect, but Trello in a web browser needs a connection. ClickUp's Offline Mode works on the web, desktop and phone: you can view tasks you have already opened and create new ones, but you cannot edit tasks until you are back online.",
      "How much does automation cost on each platform?":
        "Automation is included in both, with no add-on to buy. ClickUp allows 100 actions a month on Free, 1,000 on Core ($9 per user a month billed yearly) and 10,000 on Business ($17). Trello allows 250 runs a month on Free, 1,000 on Standard ($5) and unlimited runs on Premium ($10), all billed yearly.",
      "Which has better file management capabilities?":
        "On the free plans, Trello. It has unlimited storage at up to 10 MB per file, while ClickUp's free plan stops at 60 MB in total. On paid plans, ClickUp has unlimited storage from Core. Trello Standard keeps unlimited storage and raises the limit to 250 MB per file.",
      "Is ClickUp or Trello better for enterprise use?":
        "ClickUp suits large teams that run many kinds of project in one tool: it has 15+ views, timelines, workload and dashboards on Business, and SAML sign-in on Enterprise. Trello Enterprise is $17.50 per user a month billed yearly and adds organization-wide permissions and single sign-on through Atlassian Guard, which suits companies that want to keep simple boards.",
    },

    sources: [
      {
        claim:
          "ClickUp: Core $9 and Business $17 per user a month billed yearly; Free Forever with 60 MB, 5 Spaces and unlimited members; views and automation actions by plan; time tracking, goals and Gantt from Core; SAML on Enterprise; 100 API requests a minute on Free, Core and Business",
        url: CLICKUP_PRICING,
      },
      { claim: "ClickUp: 15+ views", url: CLICKUP_FAQS },
      { claim: "ClickUp: what Offline Mode allows, and where", url: CLICKUP_OFFLINE },
      { claim: "ClickUp: API limit of 100 requests a minute per token on Free and Business", url: CLICKUP_API },
      {
        claim:
          "Trello: Free for 10 collaborators and 10 boards; Standard $5 yearly or $6 monthly; Premium $10; Enterprise $17.50; views, file size and automation runs by plan",
        url: TRELLO_PRICING,
      },
      {
        claim: "Trello: from February 1, 2027, renewals cost $6 (Standard) and $12 (Premium) a month billed yearly",
        url: "https://support.atlassian.com/trello/docs/trello-pricing-changes/",
      },
      { claim: "Trello: automation is available to all accounts at no extra cost, with monthly runs by plan", url: TRELLO_AUTOMATION },
      { claim: "Trello: phone apps sync offline work, the web version does not", url: TRELLO_QUESTIONS },
      { claim: "Trello: API limit of 100 requests every 10 seconds per token", url: TRELLO_API },
    ],
    retiredClaims: [
      "$7 per user",
      "$6 per user",
      "$6/user/month",
      "$1 lower",
      "5-7 days",
      "1-2 days",
      "Butler",
      "add-on only",
      "10 GB",
      "Yes (unlimited)",
      "unlimited native automation",
      "1000 req",
      "does not have offline mode",
      "unlimited file storage even on its free plan",
      "(5 total)",
    ],
  },
};
