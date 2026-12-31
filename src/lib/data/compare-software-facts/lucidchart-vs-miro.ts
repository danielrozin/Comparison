// Lucidchart vs Miro (/compare/lucidchart-vs-miro), checked Dec 31, 2026.
//
// The page priced Lucidchart at $89 and Miro at $120 a month (Lucidchart lists
// $9 and $10, Miro $8 billed yearly), called Lucidchart's canvas bounded and its
// phone app read-only, capped it at 10 editors, gave it more templates and
// integrations than Miro (it is the other way round), and invented free plan
// editor limits. Neither maker publishes a limit on editors for its free plan.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const LUCID_TRIAL = "https://lucid.co/lucidchart/trial";
const LUCID_PRICES = "https://lucid.co/alternative/lucidchart-vs-icepanel";
const LUCID_PRODUCT = "https://lucid.co/lucidchart";
const LUCID_PLANS = "https://help.lucid.co/hc/en-us/articles/360056903132-Lucid-Plans";
const LUCID_TEMPLATES = "https://lucid.co/diagram/erd";
const LUCID_UML = "https://lucid.co/diagram/uml";
const LUCID_AWS = "https://lucid.co/templates/aws-network-diagram";
const LUCID_LIMITS =
  "https://help.lucid.co/hc/en-us/articles/31077555289492-Troubleshooting-Performance-and-live-collaboration";
const LUCID_COLLABORATION = "https://help.lucid.co/hc/en-us/articles/13893815605268-Collaborate-in-Lucid";
const LUCID_CANVAS = "https://help.lucid.co/hc/en-us/articles/15578781626772-Adjust-document-and-board-settings";
const LUCID_SHAPES =
  "https://help.lucid.co/hc/en-us/articles/16390096079764-Add-and-customize-shapes-in-Lucidchart";
const LUCID_IOS = "https://help.lucid.co/hc/en-us/articles/16287878424852-Use-Lucidchart-on-the-iOS-mobile-app";
const LUCID_EXPORT = "https://help.lucid.co/hc/en-us/articles/16324571257492-Export-or-print-a-Lucid-document";
const LUCID_HISTORY = "https://help.lucid.co/hc/en-us/articles/16079471374996-Revision-history-in-Lucid";
const LUCID_JIRA = "https://help.lucid.co/hc/en-us/articles/15185138284692-Integrate-Lucidchart-with-Jira";
const LUCID_CONFLUENCE =
  "https://help.lucid.co/hc/en-us/articles/16957562248596-Integrate-Lucid-with-Confluence-Cloud";
const MIRO_PRICING = "https://miro.com/pricing/";
const MIRO_FREE = "https://help.miro.com/hc/articles/360017730373";
const MIRO_PLANS = "https://help.miro.com/hc/en-us/articles/360017730233-Plans-and-features-available";
const MIRO_USERS =
  "https://help.miro.com/hc/en-us/articles/360013912300-How-many-users-can-collaborate-on-a-board-simultaneously";
const MIRO_MOBILE = "https://help.miro.com/hc/en-us/articles/360017572834-Mobile-app";
const MIRO_EXPORT = "https://help.miro.com/hc/en-us/articles/360017572754-How-to-export-your-board";
const MIRO_DIAGRAMS = "https://help.miro.com/hc/en-us/articles/4403634496402-Miro-for-mapping-diagramming";

const LUCID_EDITORS = "Lucid advises up to 100 people working in a document, or 200 viewing it";
const MIRO_EDITORS = "Around 200 people at once is common; above 300, Miro says it may not stay smooth";

export const LUCIDCHART_VS_MIRO: Record<string, CompareContentOverride> = {
  "lucidchart-vs-miro": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    shortAnswer:
      "Lucidchart is a diagramming tool: you build flowcharts, UML, database and network diagrams from shape libraries and connecting lines. Miro is an online whiteboard for brainstorming, workshops and planning, with basic diagramming on every plan. Both let several people edit at the same time, and both have a free plan.",
    verdict:
      "Choose Lucidchart if you mainly need flowcharts, UML diagrams or technical architecture documentation that people will keep and update. Choose Miro if your team mainly brainstorms, runs workshops and plans together on a shared board. Miro can draw technical diagrams too, but its UML, ER, BPMN and AWS shapes need the Business plan.",
    quickAnswerTldr:
      "Lucidchart suits technical diagrams and formal documentation. Miro suits brainstorming and workshops, and its free plan has unlimited team members.",
    quickAnswerKeyFact:
      "Lucidchart's free plan has 3 editable documents with 60 shapes each. Miro's free plan has 3 editable boards and unlimited team members.",
    quickAnswerWinnerReason:
      "Miro is easier to start with for notes and workshops, and has more templates and integrations. Lucidchart is built for diagrams such as UML, ER and AWS, and exports to more file types.",

    keyDifferences: {
      "Real-Time Collaboration Users (Simultaneous)": {
        entityAValue: LUCID_EDITORS,
        entityBValue: MIRO_EDITORS,
        winner: "b",
      },
      "Pre-Built Template Library Size": {
        entityAValue: "More than 1,000, with 100 basic ones on the free plan",
        entityBValue: "7,000+, made by Miro and its community",
        winner: "b",
      },
      "Canvas Size": {
        entityAValue: "Pages, or an endless canvas if you turn on Infinite canvas",
        entityBValue: "One endless board, with frames that act like pages",
        winner: "tie",
      },
      "Starting Price (Monthly, Annual Billed)": {
        entityAValue: "Individual: $9 a month. Team: $10 per user a month",
        entityBValue: "Starter: $8 per member a month billed yearly",
        // Lucid's pages don't say which billing the $10 is for, so the two can't be ranked.
        winner: "tie",
      },
      "Free Plan Collaboration Limit": {
        entityAValue: "3 editable documents with 60 shapes each; you can share them for editing",
        entityBValue: "3 editable boards, unlimited team members",
        winner: "b",
      },
      "Integration Ecosystem (Native Integrations)": {
        entityAValue: "100+, including Slack and Google Workspace; Jira and Confluence from Team",
        entityBValue: "250+, including Slack, Microsoft Teams and Confluence; Jira from Starter",
        winner: "b",
      },
    },

    quickAnswerWinnerName: null,
    keepAttributeSlugs: [
      "concurrent-real-time-editors",
      "canvas-type",
      "mobile-app-editing-capability",
      "export-format-variety",
    ],
    attributeUnits: {
      "concurrent-real-time-editors": null,
      "export-format-variety": null,
    },
    attributes: {
      "concurrent-real-time-editors": {
        Lucidchart: { valueText: LUCID_EDITORS, valueNumber: null, winner: false },
        Miro: { valueText: MIRO_EDITORS, valueNumber: null, winner: true },
      },
      "canvas-type": {
        Lucidchart: { valueText: "Pages, or an endless canvas if you turn on Infinite canvas" },
        Miro: { valueText: "One endless board" },
      },
      "mobile-app-editing-capability": {
        Lucidchart: {
          valueText: "iPhone and iPad app can edit, on Team and Enterprise; other plans can use a phone browser",
          winner: false,
        },
        Miro: {
          valueText: "iPhone and Android apps can edit boards; no templates, voting or board export",
          winner: true,
        },
      },
      "export-format-variety": {
        Lucidchart: {
          valueText: "PDF, PNG, JPEG, SVG, CSV, JSON and BPMN; Visio on paid plans",
          valueNumber: null,
          winner: true,
        },
        Miro: {
          valueText: "PDF, JPG, SVG and CSV; the free plan exports images in small size only",
          valueNumber: null,
          winner: false,
        },
      },
    },

    prosCons: {
      Lucidchart: {
        "2,000+ pre-built templates covering flowcharts, UML, ER diagrams, wireframes, and AWS architectures":
          "More than 1,000 templates, with shapes for flowcharts, UML, ER diagrams and AWS",
        "120+ native integrations including Jira, Confluence, and Slack for enterprise workflows":
          "100+ integrations, including Slack and Google Workspace, with Jira and Confluence from the Team plan",
        "Robust shape libraries and intelligent diagramming with automatic alignment and formatting":
          "Shape libraries, plus tools that align shapes or arrange them in a grid",
        "Strong version control and audit trails for compliance-heavy industries":
          "Revision history from the Team plan, so you can compare and restore earlier versions",
        "Superior for cross-functional documentation and technical specification sharing":
          "Exports to PDF, PNG, JPEG, SVG and CSV, and to Visio on paid plans",
        "Bounded canvas limits exploratory or large-scale brainstorming workflows":
          "The free plan stops at 3 editable documents with 60 shapes each",
        "Steeper learning curve for non-technical users due to structured interface":
          "Shapes, lines and shape libraries take more learning than sticky notes on a board",
        "Requires subscription for real-time collaboration; limited free tier (2 editors max)":
          "The iPhone and iPad app needs a Team or Enterprise plan",
      },
      Miro: {
        "Infinite canvas with zero directional boundaries, ideal for brainstorming and iterative design":
          "One endless board, with frames that act like pages, which suits brainstorming",
        "Unlimited concurrent editors on all plans\u2014entire teams can contribute simultaneously without restrictions":
          "Handles large sessions: Miro says around 200 people on one board is common",
        "Generous free plan with 3 simultaneous editors and unlimited shared boards":
          "Free plan with unlimited team members, 3 editable boards and 250+ integrations",
        "Gamification features (voting, feedback widgets) boost engagement in workshops and retrospectives":
          "Voting and a timer for workshops and retrospectives, from the Starter plan",
        "Fewer specialized templates (500+) compared to Lucidchart; requires more manual setup":
          "Shapes for UML, ER diagrams, BPMN and AWS need the Business plan",
        "Less structured for formal technical documentation and enterprise compliance workflows":
          "Less structured for formal technical documentation than a diagramming tool",
        "Limited export formats; primarily PDF and image output (less suited for embedded documentation)":
          "Fewer export formats (PDF, JPG, SVG and CSV), and small image size only on the free plan",
      },
    },
    faqAnswers: {
      "Which tool is better for creating flowcharts and technical diagrams?":
        "Lucidchart is made for technical and structured diagrams. It has shapes and templates for flowcharts, UML, ER diagrams, network diagrams and AWS architectures. Miro has flowchart shapes on every plan, but its UML, ER, BPMN and AWS shapes need the Business plan, at $20 per member a month billed yearly. If diagrams are your main job, start with Lucidchart.",
      "Can my entire team edit simultaneously on both platforms?":
        "Yes, for most teams. In Lucidchart, everyone you give editing access can edit a document at the same time, on every plan. Lucid advises keeping to 100 people working in a document, or 200 viewing it. Miro says around 200 people working on one board is common, and that above 300 it is too early to say the board will stay smooth for everyone.",
      "Which has a better free plan?":
        "Miro's free plan suits a team better: unlimited team members and 3 editable boards. When you make a fourth board, the oldest becomes view-only, and there are no private boards. Lucidchart's free plan has 3 editable documents with up to 60 shapes each, and 100 basic templates. That is enough for a few small diagrams.",
      "Does Lucidchart or Miro integrate better with enterprise tools?":
        "Miro lists more integrations: 250+, against more than 100 for Lucidchart. Both connect to Slack, Microsoft Teams and Google Drive. If you use Atlassian products, check the plan: Lucidchart needs Team for both Jira and Confluence, while Miro works with Confluence on every plan and with Jira from Starter.",
      "Which tool is better for brainstorming and workshops?":
        "Miro. You add sticky notes to an endless board that the whole team shares, and voting and a timer are included from the Starter plan. Lucidchart also has an endless canvas, but it is built around shapes and connecting lines, so it suits the finished diagram better than the first ideas.",
    },

    sources: [
      {
        claim:
          "Lucidchart: free plan with 3 editable documents, 60 shapes per document and 100 basic templates; Individual at $9 a month",
        url: LUCID_TRIAL,
      },
      { claim: "Lucidchart: Individual $9 and Team $10 per user a month", url: LUCID_PRICES },
      { claim: "Lucidchart: more than 100 integrations", url: LUCID_PRODUCT },
      { claim: "Lucidchart: Slack, Microsoft Teams and Google Drive on every plan", url: LUCID_PLANS },
      { claim: "Lucidchart: over 1,000 templates, ER diagrams", url: LUCID_TEMPLATES },
      { claim: "Lucidchart: UML shapes and templates", url: LUCID_UML },
      { claim: "Lucidchart: AWS shapes and template", url: LUCID_AWS },
      { claim: "Lucidchart: advised limit of 100 people working in a document or 200 viewing", url: LUCID_LIMITS },
      { claim: "Lucidchart: editing together on every plan", url: LUCID_COLLABORATION },
      { claim: "Lucidchart: Infinite canvas setting", url: LUCID_CANVAS },
      { claim: "Lucidchart: aligning and arranging shapes", url: LUCID_SHAPES },
      { claim: "Lucidchart: the iPhone and iPad app edits documents, on Team and Enterprise", url: LUCID_IOS },
      { claim: "Lucidchart: export formats, with Visio on paid plans", url: LUCID_EXPORT },
      { claim: "Lucidchart: revision history on Team and Enterprise", url: LUCID_HISTORY },
      { claim: "Lucidchart: Jira on Team and Enterprise", url: LUCID_JIRA },
      { claim: "Lucidchart: Confluence on Team and Enterprise", url: LUCID_CONFLUENCE },
      {
        claim:
          "Miro: Starter $8 and Business $20 per member a month billed yearly; 7,000+ templates; 250+ integrations; voting and timer from Starter",
        url: MIRO_PRICING,
      },
      { claim: "Miro: free plan with 3 editable boards, unlimited members and no private boards", url: MIRO_FREE },
      { claim: "Miro: Confluence, Slack, Microsoft Teams and Google Drive on every plan, Jira from Starter", url: MIRO_PLANS },
      { claim: "Miro: around 200 people on one board is common, with a caution above 300", url: MIRO_USERS },
      { claim: "Miro: what the phone app does and does not do", url: MIRO_MOBILE },
      { claim: "Miro: export formats, with small size only on Free", url: MIRO_EXPORT },
      { claim: "Miro: UML, ER, BPMN and AWS shapes on Business and above", url: MIRO_DIAGRAMS },
    ],
    retiredClaims: [
      "$89",
      "$120",
      "2,000+",
      "500+",
      "120+",
      "120 integrations",
      "90+ integrations",
      "10-user cap",
      "10 concurrent editors",
      "caps simultaneous editing at 10",
      "Unlimited concurrent editors",
      "unlimited simultaneous editors",
      "2 editors",
      "3 editors",
      "1 shared board",
      "unlimited shared boards",
      "Bounded canvas",
      "Read-only on mobile",
      "audit trails",
    ],
  },
};
