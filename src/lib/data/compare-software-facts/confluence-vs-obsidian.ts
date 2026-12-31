// Confluence vs Obsidian (/compare/confluence-vs-obsidian), checked Dec 31, 2026.
//
// The page said Confluence has no free plan (it has one for up to 10 users),
// that it is read-only offline (pages you opened while online can be edited),
// that co-editing is unlimited (30 people on a page, 40 on a live doc) and that
// Standard costs $5.75. It put Obsidian Sync at $14.99 a month (it is $4 or $8
// billed yearly, $5 or $10 billed monthly), and said Obsidian needs third-party
// tools to share notes (shared vaults are part of Sync). The search speeds, the
// "5-10" people limit and the 1,000+ and 50-100 plugin counts had no source.
//
// Price: Atlassian's calculator shows Standard at $7.15 and Premium at $14.10 per
// user a month for 25 and for 100 users billed monthly, and $5.78 and $11.16 at
// its default of 300 users (read in the page itself, Dec 31, 2026).

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const CONFLUENCE_PRICING = "https://www.atlassian.com/software/confluence/pricing";
const CONFLUENCE_LICENSING = "https://www.atlassian.com/licensing/confluence";
const CONFLUENCE_PLANS = "https://support.atlassian.com/confluence-cloud/docs/learn-about-confluence-cloud-plans/";
const CONFLUENCE_OFFLINE = "https://support.atlassian.com/confluence-cloud/docs/edit-content-offline/";
const CONFLUENCE_PAGES = "https://support.atlassian.com/confluence-cloud/docs/create-edit-and-publish-a-page/";
const CONFLUENCE_LIVE_DOCS =
  "https://support.atlassian.com/confluence-cloud/docs/create-and-collaborate-in-real-time-with-live-docs/";
const CONFLUENCE_OVERVIEW = "https://support.atlassian.com/confluence-cloud/docs/what-is-confluence-cloud/";
const CONFLUENCE_PERMISSIONS =
  "https://support.atlassian.com/confluence-cloud/docs/what-are-confluence-cloud-permissions-and-restrictions/";
const CONFLUENCE_SECURITY = "https://www.atlassian.com/software/confluence/security";
const CONFLUENCE_PUBLIC = "https://support.atlassian.com/confluence-cloud/docs/make-a-space-public/";
const CONFLUENCE_EXPORT = "https://support.atlassian.com/confluence-cloud/docs/export-content-to-word-pdf-html-and-xml/";
const CONFLUENCE_PRODUCT = "https://www.atlassian.com/software/confluence.md";
const DATA_CENTER = "https://www.atlassian.com/licensing/data-center-end-of-life";
const OBSIDIAN_PRICING = "https://obsidian.md/pricing";
const OBSIDIAN_LICENSE = "https://obsidian.md/license";
const OBSIDIAN_SYNC = "https://obsidian.md/sync";
const OBSIDIAN_TOGETHER = "https://obsidian.md/help/sync/collaborate";
const OBSIDIAN_SECURITY = "https://obsidian.md/help/sync/security";
const OBSIDIAN_FILES = "https://obsidian.md/help/data-storage";
const OBSIDIAN_LINKS = "https://obsidian.md/help/link-notes";
const OBSIDIAN_COMMUNITY = "https://community.obsidian.md/";

const CONFLUENCE_PRICE = "Free for up to 10 users; Standard is $7.15 per user a month billed monthly, for up to 100 people";
const OBSIDIAN_PRICE = "Free; Sync from $4 per user a month billed yearly";
const CONFLUENCE_OFFLINE_TEXT = "Edits to pages you opened while online; no new pages";
const OBSIDIAN_OFFLINE_TEXT = "All your notes, always";
const CONFLUENCE_WHERE = "Atlassian's cloud, with a choice of region from Standard";
const OBSIDIAN_WHERE = "Files on your device, and encrypted on Obsidian's servers if you buy Sync";

export const CONFLUENCE_VS_OBSIDIAN: Record<string, CompareContentOverride> = {
  "confluence-vs-obsidian": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaTitle: "Confluence vs Obsidian: Team Wiki vs Personal Notes",
    shortAnswer:
      "Confluence is Atlassian's online wiki for teams, where up to 30 people can edit a page together. Obsidian is a notes app for one person that keeps each note as a file on your own device and works fully offline. Both start free: Confluence for up to 10 users, and Obsidian for anyone, at work too. Pick Confluence for knowledge a team shares, and Obsidian for notes that are mostly yours.",
    verdict:
      "Choose Confluence if a team needs one shared place for its documents, with live editing and control over who sees what. Those controls start on the Standard plan. Choose Obsidian if the notes are mostly yours and you want them free, offline and in files you keep. A small group can share an Obsidian vault through paid Sync, but nobody can edit one note together live, and everyone gets the same access.",
    quickAnswerTldr:
      "Confluence is the better pick for a team that writes and edits shared documents together. Obsidian is the better pick for your own notes, because it is free, works offline and keeps them as files on your device.",
    quickAnswerKeyFact:
      "Confluence is free for up to 10 users, with 2 GB of files and fixed permissions. Obsidian is free for everyone, and Sync, its paid extra for matching devices and sharing, starts at $4 per user a month billed yearly (December 2026).",
    quickAnswerWinnerReason:
      "It depends on who the notes are for: Confluence for a team, and Obsidian for one person.",
    quickAnswerWinnerName: null,

    keyDifferences: {
      "Deployment Model": {
        entityAValue: "Online service; its self-hosted version closed to new customers in March 2026",
        entityBValue: "App for computers and phones that works on local files",
        winner: "tie",
      },
      "Primary Use Case": {
        entityAValue: "Documents and knowledge a team shares",
        entityBValue: "Your own notes and the links between them",
        winner: "tie",
      },
      "Data Ownership": { label: "Where your notes live", entityAValue: CONFLUENCE_WHERE, entityBValue: OBSIDIAN_WHERE, winner: "b" },
      "Offline Functionality": {
        label: "Working offline",
        entityAValue: CONFLUENCE_OFFLINE_TEXT,
        entityBValue: OBSIDIAN_OFFLINE_TEXT,
        winner: "b",
      },
      "Base Monthly Cost (as of 2026)": {
        label: "Price",
        entityAValue: CONFLUENCE_PRICE,
        entityBValue: OBSIDIAN_PRICE,
        winner: "b",
      },
      "Team Collaboration Features": {
        label: "Working together",
        entityAValue: "Live editing for up to 30 people on a page, with comments and @mentions",
        entityBValue: "Shared vaults for up to 20 people, each with Sync; no live editing of one note",
        winner: "a",
      },
      "Learning Curve": {
        entityAValue: "Spaces, nested pages and publishing",
        entityBValue: "Markdown, links between notes and plugins",
        winner: "tie",
      },
    },

    keepAttributeSlugs: [
      "monthly-cost-per-user-individual-standard-tier-as-of-2026-",
      "maximum-team-size-for-real-time-collaboration",
      "offline-first-capability",
      "data-storage-location",
      "built-in-permission-access-control-levels",
      "pre-built-integrations",
      "maximum-daily-active-users-free-tier-",
    ],
    attributeUnits: {
      "maximum-team-size-for-real-time-collaboration": null,
      "offline-first-capability": null,
      "data-storage-location": null,
      "built-in-permission-access-control-levels": null,
      "pre-built-integrations": null,
      "maximum-daily-active-users-free-tier-": null,
    },
    attributes: {
      "monthly-cost-per-user-individual-standard-tier-as-of-2026-": {
        Confluence: { valueText: CONFLUENCE_PRICE, valueNumber: 7.15, winner: false },
        Obsidian: { valueText: OBSIDIAN_PRICE, valueNumber: 0, winner: true },
      },
      "maximum-team-size-for-real-time-collaboration": {
        Confluence: { valueText: "30 people on a page, 40 on a live doc", valueNumber: 30, winner: true },
        Obsidian: { valueText: "None: one note can't be edited together live", valueNumber: null, winner: false },
      },
      "offline-first-capability": {
        Confluence: { valueText: CONFLUENCE_OFFLINE_TEXT, winner: false },
        Obsidian: { valueText: OBSIDIAN_OFFLINE_TEXT, winner: true },
      },
      "data-storage-location": {
        Confluence: { valueText: CONFLUENCE_WHERE, winner: false },
        Obsidian: { valueText: OBSIDIAN_WHERE, winner: true },
      },
      "built-in-permission-access-control-levels": {
        Confluence: { valueText: "For the whole site, a space or a page, from Standard; fixed on Free", valueNumber: null, winner: true },
        Obsidian: { valueText: "None: everyone in a shared vault has the same access", valueNumber: null, winner: false },
      },
      "pre-built-integrations": {
        Confluence: {
          valueText: "Jira, Figma, GitHub, Google Drive and Microsoft Teams, plus apps from Atlassian's Marketplace",
          valueNumber: null,
          winner: false,
        },
        Obsidian: { valueText: "More than 12,000 community plugins", valueNumber: null, winner: false },
      },
      "maximum-daily-active-users-free-tier-": {
        Confluence: { valueText: "10 users", valueNumber: 10, winner: false },
        Obsidian: { valueText: "No limit: the app is free for everyone", valueNumber: null, winner: true },
      },
    },

    entityText: {
      Confluence: {
        shortDesc: "Atlassian's online wiki where a team writes, organizes and finds its shared documents.",
        bestFor: "Teams that need one shared place for documents, with live editing and control over access.",
      },
      Obsidian: {
        shortDesc: "A free notes app that keeps your notes as Markdown files on your own device.",
        bestFor: "Your own notes, offline work and keeping your files, for students, researchers, writers and developers.",
      },
    },

    prosCons: {
      Confluence: {
        "Real-time collaborative editing with multiple team members simultaneously":
          "Up to 30 people can edit a page together live",
        "Advanced permission and access control for enterprise compliance":
          "Control over who can view, edit or comment, from the Standard plan",
        "Native integrations with Jira, Slack, Teams, and 1000+ other apps":
          "Works with Jira, Figma, GitHub, Google Drive and Microsoft Teams",
        "Full-text search across entire knowledge base with AI-powered discovery":
          "Rovo, Atlassian's AI, searches and answers questions from the Standard plan",
        "Audit logs and version history for regulatory and governance requirements":
          "Version history on every plan, and audit logs from Standard",
        "Requires active internet connection; no true offline mode":
          "Offline, you can only edit pages you opened while online",
        "Data stored on third-party servers with potential vendor lock-in concerns":
          "Your pages live in Atlassian's cloud, though you can export them",
        "Per-user pricing becomes expensive at scale; 50-person team costs $287.50/month minimum":
          "Past 10 users you pay for every person, and the rate changes with team size",
      },
      Obsidian: {
        "Free core app with optional paid sync; cost-effective for individuals and small teams":
          "Free, including for work, with no account needed",
        "100% data ownership; all notes stored locally on your device by default":
          "Notes are plain files on your own device",
        "Robust linking and backlinking system for creating personal knowledge graphs":
          "Links between notes, and a graph that shows them",
        "Offline-first architecture; works completely without internet connection": "Works fully offline",
        "Extensive plugin ecosystem (1000+) for customization without vendor dependency":
          "More than 12,000 community plugins to add features",
        "Minimal native team collaboration; requires external tools or plugins for shared editing":
          "Sharing stops at 20 people, with no live editing of the same note",
        "Steep initial setup for power features; requires familiarity with markdown and plugin management":
          "You format notes with Markdown and choose your own plugins",
        "Limited enterprise features; no built-in permission controls or audit logging for compliance":
          "No access levels: you can't limit what someone sees or edits in a shared vault",
      },
    },

    faqAnswers: {
      "Can I use Obsidian for team collaboration like Confluence?":
        "Only for a small group. Obsidian Sync lets up to 20 people share a vault, and each person needs their own Sync plan, from $4 a month billed yearly. Two people can't edit the same note together live, and everyone has the same access. Confluence lets up to 30 people edit a page at once and, from its Standard plan, lets you set who can view, edit or comment.",
      "Is my data safe and private in Confluence?":
        "Atlassian lists SOC 2 and ISO/IEC 27001 for Confluence and encrypts data both on the way to its servers and on them. Your pages still sit in Atlassian's cloud. From the Standard plan you can choose the region where they are kept. Obsidian keeps notes on your own device. If you buy Obsidian Sync, end-to-end encryption is the default, and Obsidian says its own team can't read those notes.",
      "Can I work offline with Confluence or Obsidian?":
        "Obsidian works fully offline, because your notes are files on your device. Confluence works offline in part: you can edit pages, live docs, blog posts and slides that you opened while online, and your changes sync when the connection returns. You can't create anything new offline, and Atlassian clears offline copies after 30 days, or 7 days in Safari.",
      "How much does it cost to scale each platform to 100 users?":
        "Obsidian's app costs $0 for 100 people. Sync is extra, at $4 per user a month billed yearly, so $400 a month if all 100 want it, but one shared vault holds 20 people at most. For Confluence, 100 users need a paid plan. Standard is $7.15 per user a month at that size, so $715 a month billed monthly. Atlassian says yearly billing saves up to 17%.",
      "Which platform is better for SEO documentation or developer wikis?":
        "For a team's internal wiki, Confluence, because everyone can search and edit the same pages. Both can publish to the web. On a paid Confluence plan, an admin can open a space to anonymous visitors, and search engines can then index it. Obsidian Publish turns notes into a website for $8 per site a month billed yearly.",
    },

    fanoutFaqs: [
      {
        question: "Is Confluence free?",
        answer:
          "Yes, for up to 10 users, with 2 GB of file storage. On the Free plan you can't change who sees or edits a page. Standard adds that, along with 250 GB of storage.",
      },
      {
        question: "Can I still buy Confluence to run on my own servers?",
        answer:
          "No, not as a new customer. Atlassian stopped selling Confluence Data Center to new customers on March 30, 2026, and it reaches end of life on March 28, 2029. New customers use Confluence Cloud.",
      },
    ],

    sources: [
      { claim: "Confluence: Standard $7.15 per user a month for up to 100 users, billed monthly ($5.78 at 300); version history on every plan; Rovo; audit logs from Standard", url: CONFLUENCE_PRICING },
      { claim: "Confluence: volume discounts as you add people", url: CONFLUENCE_LICENSING },
      { claim: "Confluence: Free for up to 10 users with 2 GB and fixed permissions; Standard with 250 GB, permissions, audit logs, data residency and Rovo", url: CONFLUENCE_PLANS },
      { claim: "Confluence: what you can edit offline and for how long", url: CONFLUENCE_OFFLINE },
      { claim: "Confluence: 30 people editing a page together", url: CONFLUENCE_PAGES },
      { claim: "Confluence: 40 people editing a live doc together", url: CONFLUENCE_LIVE_DOCS },
      { claim: "Confluence: comments, @mentions and spaces", url: CONFLUENCE_OVERVIEW },
      { claim: "Confluence: site, space and page permissions", url: CONFLUENCE_PERMISSIONS },
      { claim: "Confluence: SOC 2, ISO/IEC 27001 and encryption", url: CONFLUENCE_SECURITY },
      { claim: "Confluence: public spaces and search engines", url: CONFLUENCE_PUBLIC },
      { claim: "Confluence: export to Word, PDF, HTML, CSV and XML", url: CONFLUENCE_EXPORT },
      { claim: "Confluence: Jira, Figma, GitHub, Google Drive and Microsoft Teams", url: CONFLUENCE_PRODUCT },
      { claim: "Confluence Data Center: closed to new customers on March 30, 2026, ends March 28, 2029", url: DATA_CENTER },
      { claim: "Obsidian: free app; Sync from $4 per user a month and Publish $8 per site a month, both billed yearly", url: OBSIDIAN_PRICING },
      { claim: "Obsidian: free for work, no account needed", url: OBSIDIAN_LICENSE },
      { claim: "Obsidian Sync: Standard and Plus prices", url: OBSIDIAN_SYNC },
      { claim: "Obsidian: shared vaults for up to 20 people, no live editing, same access for all", url: OBSIDIAN_TOGETHER },
      { claim: "Obsidian Sync: end-to-end encryption", url: OBSIDIAN_SECURITY },
      { claim: "Obsidian: notes are Markdown files in a folder on your device", url: OBSIDIAN_FILES },
      { claim: "Obsidian: links between notes and the graph view", url: OBSIDIAN_LINKS },
      { claim: "Obsidian: 12,542 community plugins", url: OBSIDIAN_COMMUNITY },
    ],
    retiredClaims: [
      "$5.75",
      "$14.99",
      "$119/year",
      "$69/year",
      "$287.50",
      "$575/month",
      "$17,988",
      "60-80%",
      "1000+",
      "50-100 community",
      "7+ granular",
      "5-10 practical",
      "no free tier",
      "read-only",
      "third-party cloud services",
      "requires third-party plugins",
      "500-1000ms",
    ],
  },
};
