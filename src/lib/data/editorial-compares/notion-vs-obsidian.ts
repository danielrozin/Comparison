import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Notion vs Obsidian, rebuilt from the makers' own pages on 28 December 2026.
 * The repo copy replaces the DB row, which had no sources and said things that are no longer true:
 * Notion offline "Limited (~30%)", Obsidian sharing "requires third-party vault sharing", Obsidian
 * databases "via plugins only", Notion AI as a "$10/month add-on", Enterprise at "$24+". It also
 * gave two user counts for each app and unsourced scores (68%, 75%, 9/10). Those are left out.
 * Original publish date kept from the live page's metadata; only updatedAt moves.
 * Sources, read 28 December 2026 (US dollars):
 * - notion.com/pricing: $10/$20 per seat yearly, $12/$24 monthly, AI credits, file and history limits.
 * - notion.com/help/use-pages-offline: every plan, apps only, 50 database rows, what doesn't work.
 * - notion.com/help/collaborate-within-a-workspace: no limit on people editing at once.
 * - notion.com/help/sharing-and-permissions: permission levels.
 * - notion.com/help/intro-to-databases: database views.
 * - notion.com/help/export-your-content: PDF, HTML, Markdown and CSV.
 * - obsidian.md/pricing, /sync, /license: free for work too; Sync $4/$8 yearly, $5/$10 monthly;
 *   Publish $8 yearly, $10 monthly.
 * - obsidian.md/help/sync/collaborate: shared vaults, 20 people, no live editing of one file.
 * - obsidian.md/help/sync/security: end-to-end encryption is the default.
 * - obsidian.md/help/bases, /help/plugins, /help/data-storage, /help/import/notion, /roadmap.
 * winnerName null. No affiliate links.
 */

const PUBLISHED = "2026-08-06T13:27:43.752Z";
const UPDATED = "2026-12-28T00:00:00Z";

const NOTION = "notion";
const OBSIDIAN = "obsidian";

const NOTION_PRICE = "https://www.notion.com/pricing";
const NOTION_OFFLINE = "https://www.notion.com/help/use-pages-offline";
const NOTION_TOGETHER = "https://www.notion.com/help/collaborate-within-a-workspace";
const NOTION_SHARING = "https://www.notion.com/help/sharing-and-permissions";
const NOTION_DATABASES = "https://www.notion.com/help/intro-to-databases";
const NOTION_EXPORT = "https://www.notion.com/help/export-your-content";
const OBSIDIAN_PRICE = "https://obsidian.md/pricing";
const OBSIDIAN_LICENSE = "https://obsidian.md/license";
const OBSIDIAN_SYNC = "https://obsidian.md/sync";
const OBSIDIAN_TOGETHER = "https://obsidian.md/help/sync/collaborate";
const OBSIDIAN_SECURITY = "https://obsidian.md/help/sync/security";
const OBSIDIAN_FILES = "https://obsidian.md/help/data-storage";
const OBSIDIAN_BASES = "https://obsidian.md/help/bases";
const OBSIDIAN_PLUGINS = "https://obsidian.md/help/plugins";
const OBSIDIAN_IMPORT = "https://obsidian.md/help/import/notion";
const OBSIDIAN_ROADMAP = "https://obsidian.md/roadmap";

const SHORT_ANSWER =
  "Pick Notion if several people work on the same notes and projects, because any number of people can edit together live. Pick Obsidian if the notes are mostly yours, because it's free, works fully offline and keeps every note as a plain file on your device. Both now cover some of the other's ground: Notion's apps can edit downloaded pages offline on every plan, and Obsidian can share a vault with up to 20 people through its paid Sync service. Prices and features as of December 2026.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Live editing together: Notion has it, with no limit on people. Obsidian doesn't yet.
- Offline: Obsidian always works offline. Notion works offline in its desktop and mobile apps, for downloaded pages.
- Price: both start free. Obsidian is free for work too, and its paid extra is Sync, from $4 a month.
- AI: Notion's own AI comes with Business, at $20 per person a month billed yearly. Free and Plus get a limited trial.

## What each one costs

| | Billed yearly | Billed monthly |
| --- | --- | --- |
| Notion Free | $0 | $0 |
| Notion Plus | $10 | $12 |
| Notion Business | $20 | $24 |
| Obsidian app | $0 | $0 |
| Obsidian Sync Standard | $4 | $5 |
| Obsidian Sync Plus | $8 | $10 |

*Table: U.S. prices per person a month, December 2026. Notion Enterprise has custom pricing.*

Notion's plans cover the whole service, so your pages are on all your devices even on Free. Free limits each upload to 5 MB and keeps 7 days of page history.

Obsidian's app has no paid tier and needs no license at work. You pay only for extras: Sync to keep devices matched, or Publish to put notes on the web, at $8 a site a month billed yearly. An optional $50 yearly commercial license supports the company.

For five people sharing notes, Notion Plus comes to $50 a month and Obsidian Sync Standard to $20, both billed yearly.

## Working offline

**Obsidian** stores notes as Markdown files in a folder on your device, so nothing changes when the internet drops.

**Notion** lets everyone, on every plan, view, edit and create pages offline. The limits are worth knowing before a flight:

- It works in the desktop and mobile apps, not in a web browser.
- You download pages on each device. Paid plans also download recent and favorite pages by themselves.
- A downloaded database brings the first 50 rows of its first view.
- Embeds, forms, buttons and AI blocks need a connection.

## Working with other people

| | Notion | Obsidian |
| --- | --- | --- |
| People editing one note live | No limit | Not yet |
| Sharing | Any page, with a link or by invitation | Whole vaults, up to 20 people |
| Access levels | Full access, edit, comment or view | The same access for everyone |
| What each person needs | A Notion account, or only a link to view | A paid Sync plan |

*Table: sharing features, December 2026.*

Obsidian's shared vaults are part of Sync, so you don't need a third-party service. If two people change the same note at once, Sync merges their edits afterwards. Editing notes together is planned on Obsidian's roadmap, with no date.

## Databases and projects

Notion's databases are the stronger choice for team projects. They have subtasks, dependencies and custom properties on every plan, and charts, forms and automations grow with the paid plans.

Obsidian has databases of its own now. Bases is one of its core plugins, so it comes with the app, and it turns notes into tables, lists, cards and Kanban boards. The data stays in your Markdown files.

## AI

Notion has AI built in. Business includes Notion Agent, custom agents and 1,500 Standard plus 500 Select credits per person each month.

Obsidian has no AI assistant among its core plugins. You add one with a community plugin, such as Copilot, which comes from another company. Since November 2026 Obsidian also offers official skills that let AI agents work with your vault.

## Who owns the notes

Obsidian notes are plain files you can open in any text editor. If you use Sync, end-to-end encryption is the default, and Obsidian says its own team can't read those notes.

Notion keeps your pages in its online service. You can export them as Markdown and CSV, HTML or PDF.

## Moving from Notion to Obsidian

Obsidian's free Importer plugin connects to your Notion workspace and turns databases into Bases. Board views come across, but other views don't, and boards lose their filters and sorting.

Still deciding? See [Notion vs ClickUp](/compare/clickup-vs-notion) for team projects or [Apple Notes vs Obsidian](/compare/apple-notes-vs-obsidian) for personal notes.`;

const SOURCES = [
  { name: "Notion: pricing", url: NOTION_PRICE, description: "Free, Plus and Business prices, AI credits, and file and history limits by plan." },
  { name: "Notion Help Center: use pages offline", url: NOTION_OFFLINE, description: "Which plans and apps work offline, the 50-row limit and what needs a connection." },
  { name: "Notion Help Center: collaborate in a workspace", url: NOTION_TOGETHER, description: "No limit on people viewing and editing at the same time." },
  { name: "Notion Help Center: sharing and permissions", url: NOTION_SHARING, description: "Full access, edit, comment and view levels, and sharing to the web." },
  { name: "Notion Help Center: intro to databases", url: NOTION_DATABASES, description: "What a Notion database is and the ways to view one." },
  { name: "Notion Help Center: export your content", url: NOTION_EXPORT, description: "Export as PDF, HTML, or Markdown and CSV." },
  { name: "Obsidian: pricing", url: OBSIDIAN_PRICE, description: "The free app, Sync, Publish and the optional commercial license." },
  { name: "Obsidian: license overview", url: OBSIDIAN_LICENSE, description: "Free for personal, commercial and non-profit use." },
  { name: "Obsidian Sync", url: OBSIDIAN_SYNC, description: "Standard and Plus prices, storage and version history." },
  { name: "Obsidian Help: collaborate on a shared vault", url: OBSIDIAN_TOGETHER, description: "Up to 20 people, a Sync plan for each, and no live editing of one file." },
  { name: "Obsidian Help: Sync security and privacy", url: OBSIDIAN_SECURITY, description: "End-to-end encryption as the default." },
  { name: "Obsidian Help: how Obsidian stores data", url: OBSIDIAN_FILES, description: "Notes as Markdown text files in a local folder." },
  { name: "Obsidian Help: Bases", url: OBSIDIAN_BASES, description: "Database-like views of notes, as a core plugin." },
  { name: "Obsidian Help: core plugins", url: OBSIDIAN_PLUGINS, description: "Everything that comes with the app, including backlinks and graph view." },
  { name: "Obsidian Help: import from Notion", url: OBSIDIAN_IMPORT, description: "What the Importer plugin converts and what it leaves behind." },
  { name: "Obsidian: roadmap", url: OBSIDIAN_ROADMAP, description: "Multiplayer planned; official skills for AI agents launched in November 2026." },
];

const BUILT = buildEditorialComparison({
  slug: "notion-vs-obsidian",
  title: "Notion vs Obsidian",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "Choose Notion for a team that edits the same notes, databases and projects together. Choose Obsidian for your own notes, offline work and files you keep. Sharing an Obsidian vault works for small groups, but nobody can edit one note together live yet.\n\nPrices and features as of December 2026.",
  category: "software",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {
      id: NOTION,
      slug: NOTION,
      name: "Notion",
      shortDesc: "An online workspace for notes, databases and projects, free or from $10 a person a month.",
      imageUrl: null,
      entityType: "software",
      position: 0,
      pros: [
        "Any number of people can edit together live",
        "Databases with subtasks and dependencies on every plan",
        "Offline editing in its apps, on every plan",
        "Pages can be published to the web on every plan",
      ],
      cons: [
        "Offline covers only pages you've downloaded, not the web version",
        "Full Notion AI needs Business, $20 a month billed yearly",
        "Free limits each upload to 5 MB",
      ],
      bestFor: "Teams that share notes, databases and projects",
    },
    {
      id: OBSIDIAN,
      slug: OBSIDIAN,
      name: "Obsidian",
      shortDesc: "A free notes app that keeps your notes as Markdown files on your own device.",
      imageUrl: null,
      entityType: "software",
      position: 1,
      pros: [
        "Free, including for work",
        "Works fully offline",
        "Notes are plain files you keep",
        "Bases adds tables, cards and Kanban boards",
      ],
      cons: [
        "No live editing of the same note",
        "Syncing devices with Obsidian Sync costs from $4 a month",
        "AI needs a community plugin",
      ],
      bestFor: "Personal notes, offline work and keeping your own files",
    },
  ],
  keyDifferences: [
    { label: "Editing together", entityAValue: "Live, with no limit on people", entityBValue: "Shared vaults for up to 20, not live", winner: "a" },
    { label: "Offline", entityAValue: "Downloaded pages, in the apps", entityBValue: "Everything, always", winner: "b" },
    { label: "Price", entityAValue: "Free, or from $10 a month", entityBValue: "Free, Sync from $4 a month", winner: "tie" },
    { label: "Databases", entityAValue: "Built in, with subtasks and dependencies", entityBValue: "Bases: tables, lists, cards, Kanban", winner: "tie" },
    { label: "AI", entityAValue: "Built in, full use on Business", entityBValue: "Through community plugins", winner: "a" },
    { label: "Where notes live", entityAValue: "Notion's online service", entityBValue: "Markdown files on your device", winner: "b" },
  ],
  attributes: [
    textAttr("free-plan", "Free version", "Price", NOTION, OBSIDIAN, "Yes, with limits on storage", "Yes, for work too"),
    textAttr("paid-from", "Paid from, billed yearly", "Price", NOTION, OBSIDIAN, "$10 a month, Plus", "$4 a month, Sync Standard"),
    textAttr("paid-from-monthly", "Paid from, billed monthly", "Price", NOTION, OBSIDIAN, "$12 a month, Plus", "$5 a month, Sync Standard"),
    textAttr("next-tier", "Next plan, billed yearly", "Price", NOTION, OBSIDIAN, "$20 a month, Business", "$8 a month, Sync Plus"),
    textAttr("offline", "Works offline", "Features", NOTION, OBSIDIAN, "Downloaded pages, desktop and mobile apps", "Yes, all notes"),
    textAttr("live-editing", "Live editing together", "Sharing", NOTION, OBSIDIAN, "Yes, no limit on people", "No, planned"),
    textAttr("sharing", "Sharing", "Sharing", NOTION, OBSIDIAN, "Pages, with access levels", "Vaults for up to 20 people, each with Sync"),
    textAttr("database-views", "Ways to view a database", "Features", NOTION, OBSIDIAN, "Table, board, calendar, gallery, list, chart and more", "Table, list, cards, Kanban and map"),
    textAttr("ai-plans", "AI by plan", "Features", NOTION, OBSIDIAN, "Trial on Free and Plus, full on Business", "Community plugins, no plan needed"),
    textAttr("storage", "Where notes live", "Your data", NOTION, OBSIDIAN, "Notion's online service", "Markdown files on your device"),
    textAttr("export", "Taking notes with you", "Your data", NOTION, OBSIDIAN, "Export to Markdown and CSV, HTML or PDF", "Copy the folder"),
    textAttr("history", "Version history", "Features", NOTION, OBSIDIAN, "7 days on Free, 30 on Plus, 90 on Business", "1 month on Sync Standard, 12 on Sync Plus"),
  ],
  faqs: [
    {
      question: "Does Notion work offline?",
      answer:
        "Yes, on every plan, in the desktop and mobile apps. You can view, edit and create pages without internet, as long as you downloaded the ones you need first. It doesn't work offline in a web browser, and a downloaded database includes only the first 50 rows of its first view.",
    },
    {
      question: "Can you share an Obsidian vault with other people?",
      answer:
        "Yes. Shared vaults are built into Obsidian Sync, for up to 20 people, and each person needs their own Sync plan, from $4 a month billed yearly. Two people can't edit the same note together live. Sync merges their changes instead.",
    },
    {
      question: "Is Obsidian free for commercial use?",
      answer:
        "Yes. Obsidian is free for personal, commercial and non-profit use. Companies can buy an optional commercial license for $50 per user a year to support it.",
    },
    {
      question: "How much does Notion cost in December 2026?",
      answer:
        "Notion is free for basic use. Plus is $10 per person a month billed yearly, or $12 billed monthly. Business is $20 billed yearly, or $24 billed monthly. Enterprise has custom pricing.",
    },
    {
      question: "Does Obsidian have databases like Notion?",
      answer:
        "Yes, in a simpler form. Bases is a core plugin that shows your notes as tables, lists, cards or Kanban boards you can sort and filter. Notion still suits team projects better, with subtasks, dependencies and live editing.",
    },
    {
      question: "Can I move my notes from Notion to Obsidian?",
      answer:
        "Yes. Obsidian's Importer plugin connects to your Notion workspace, saves pages as Markdown and turns databases into Bases. Only board views come across, without their filters and sorting.",
    },
  ],
  relatedComparisons: [
    { slug: "clickup-vs-notion", title: "Notion vs ClickUp", category: "software" },
    { slug: "logseq-vs-obsidian", title: "Obsidian vs Logseq", category: "technology" },
    { slug: "apple-notes-vs-obsidian", title: "Apple Notes vs Obsidian", category: "software" },
    { slug: "confluence-vs-obsidian", title: "Confluence vs Obsidian", category: "software" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "Notion for people who edit together live. Obsidian for your own notes, offline and in files you keep.",
    keyFact: "Notion edits downloaded pages offline on every plan. Obsidian shares vaults with up to 20 people through Sync.",
  },
  citationStats: {
    sourceCount: SOURCES.length,
    dataPointCount: 30,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-28",
    sources: SOURCES.map(({ name, url }) => ({ name, url })),
  },
  resources: SOURCES.map(({ name, url, description }) => ({ type: "external" as const, label: name, url, description })),
  metaTitle: "Notion vs Obsidian: Price, Offline and Sharing",
});

BUILT.metadata.metaDescription =
  "Notion is better for teams that edit together live. Obsidian is free, fully offline and keeps notes as your own files. Compare prices, sharing and AI.";

export const NOTION_VS_OBSIDIAN: EditorialComparison = BUILT;
