import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Microsoft To Do vs Todoist, new page, 29 December 2026 (trend log Dec 29 pick 1).
 * Why now: Microsoft announced on November 18, 2026 that the To Do apps retire on June 30, 2027.
 * Demand: not measured (Semrush had no units). No page of ours existed (live address 404, Dec 29).
 * Sources:
 * - support.microsoft.com/planner/to-do-to-planner (updated Nov 18, 2026, read Dec 29): apps retire
 *   June 30, 2027 on web, Windows, Mac, iOS and Android, for work, school and personal accounts;
 *   tasks don't move to Planner; Planner isn't available to personal accounts (including Microsoft
 *   365 Personal and Family); an export is promised before the apps retire, no date yet; retirement
 *   doesn't itself schedule data for deletion; classic Outlook Tasks keeps working.
 * - microsoft.com To Do page (copy of Oct 2026): free; My Day, steps, shared lists, due dates and
 *   reminders; works with Outlook tasks.
 * - todoist.com/pricing (copy of Dec 28): Beginner free (5 personal projects, 5 people per project,
 *   3 filters, 1 calendar); Pro $5 a month yearly ($60) or $7 monthly, 7-day trial; Business $8 or $10
 *   per user a month.
 * - Todoist Help, Microsoft To Do importer (updated Dec 18, 2026): lists become projects, steps
 *   sub-tasks, notes descriptions, due dates, future reminders and repeats, Important p1, categories
 *   labels, files comments, completed tasks with dates; shared lists arrive as personal projects;
 *   flagged email stays in Outlook; web only; every plan, within its limits.
 * - Todoist Help, security incident in November 2026 (updated Dec 21, 2026, read Dec 31): an attacker
 *   reached production systems on Nov 23; e-mail addresses, password hashes and account creation dates
 *   for about 6% of users, more for far fewer; those affected were e-mailed.
 * winnerName null. No affiliate links.
 */

const PUBLISHED = "2026-12-29T00:00:00Z";

const TODO = "microsoft-to-do";
const TODOIST = "todoist";

const MS_RETIRE = "https://support.microsoft.com/en-us/planner/to-do-to-planner";
const MS_TODO = "https://www.microsoft.com/en-us/microsoft-365/microsoft-to-do-list-app";
const TODOIST_PRICE = "https://www.todoist.com/pricing";
const TODOIST_IMPORT =
  "https://www.todoist.com/help/todoist/get-started/import-your-tasks-from-microsoft-to-do-to-todoist-X3sj3sRcO";
const TODOIST_INCIDENT =
  "https://www.todoist.com/help/todoist/get-started/security-incident-in-november-2026-cG0EIACNU";
const TODOIST_CSV = "https://www.todoist.com/help/articles/import-or-export-a-project-as-a-csv-file-in-todoist-YC8YvN";

const SHORT_ANSWER =
  "Microsoft To Do keeps working until June 30, 2027, when Microsoft retires its apps, so there's no rush, but there's no future in it either. Todoist is the easiest place to move: its importer brings over your lists, steps, due dates and repeating tasks, and its free plan holds 5 personal projects. Pro is $60 a year if you have more lists than that.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Microsoft To Do apps retire on **June 30, 2027** on the web, Windows, Mac, iPhone and Android. Until then they work as normal.
- Your lists won't move anywhere on their own. Microsoft Planner is the replacement for work and school accounts only; personal Microsoft accounts, including Microsoft 365 Personal and Family, can't use it.
- Microsoft says it will publish an export before the apps retire, but hasn't said when.
- Todoist's importer works on every plan and copies lists, steps, notes, due dates and repeating tasks, plus future reminders within your plan's limits. Flagged emails stay in Outlook, and shared lists arrive as your own projects.
- Todoist is free for up to 5 personal projects. Pro costs $5 a month billed yearly, or $7 a month.

## What happens to Microsoft To Do

| | Date or answer |
| --- | --- |
| Apps stop | June 30, 2027 |
| Platforms affected | Web, Windows, Mac, iOS, Android |
| Tasks moved to Planner | No |
| Planner for personal accounts | Not available |
| Export from Microsoft | Promised, no date yet |
| Your data deleted on that date | Not by the retirement itself, Microsoft says |

*Table: Microsoft's own retirement notice, updated November 18, 2026.*

## What each one costs

| | Microsoft To Do | Todoist |
| --- | --- | --- |
| Free plan | Free, until June 30, 2027 | Beginner: 5 personal projects |
| Paid plan | None | Pro: $5 a month billed yearly ($60), or $7 monthly |
| Team plan | Planner (work and school accounts) | Business: $8 per user a month yearly, or $10 monthly |
| Free trial | n/a | 7 days of Pro |

*Table: U.S. prices, December 2026.*

## Moving your tasks to Todoist

Todoist's importer runs in a web browser. Each To Do list becomes a Todoist project, and your Tasks list goes to the Inbox if it fits.

- **Comes over:** steps (as sub-tasks), notes, due dates, repeating tasks, Important (as top priority), categories (as labels) and completed tasks with their dates. Future reminders and files (as comments) come over within your plan's limits, which is 5 MB a file on the free plan. A repeat that Todoist can't match becomes a one-time task.
- **Stays behind:** the flagged email list, past reminders and files on completed tasks.
- **Shared lists:** arrive as your own projects. Nobody is invited, so share them again in Todoist.
- **More lists than the free plan holds:** Todoist tells you how many projects you need before it starts. Import fewer lists, archive some, or try Pro free for 7 days.

## What you'd miss from To Do

To Do's **My Day** list maps to Todoist's Today view, Todoist says. Flagged Outlook emails are the bigger loss: they stay in Outlook.

## Todoist's security incident in November 2026

Todoist says an attacker got into its systems in late November 2026 and took some customer information. For about 6% of users, that was their email address, a scrambled form of their password and the date they made the account. For a far smaller group, some task data, connection keys or email previews were taken too. Todoist emailed everyone affected and says there is nothing to do if you didn't get an email.

If you open an account now, use a password you don't use anywhere else.

## Who should do what

- **Personal account, under 6 lists:** move to Todoist's free plan now and keep To Do as a backup until June.
- **Personal account, many lists:** start Todoist's 7-day Pro trial, import everything, and decide before it ends.
- **Work or school account:** ask your admin about Planner first, since it's included and Microsoft is building it as the replacement.

For more options, see [where Microsoft To Do users can move](/blog/microsoft-to-do-alternatives).`;

const BUILT = buildEditorialComparison({
  slug: "microsoft-to-do-vs-todoist",
  title: "Microsoft To Do vs Todoist",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "Todoist is the better long-term choice, because Microsoft retires the To Do apps on June 30, 2027 and personal accounts have no Microsoft replacement. Todoist's importer moves lists, steps, due dates and repeats, and its free plan holds 5 personal projects. There's no rush: To Do works normally until June 2027.\n\nPrices and dates as of December 2026.",
  category: "software",
  publishedAt: PUBLISHED,
  updatedAt: "2026-12-31T00:00:00Z",
  entities: [
    {
      id: TODO,
      slug: TODO,
      name: "Microsoft To Do",
      shortDesc: "Microsoft's free to-do app with My Day and shared lists. Its apps retire on June 30, 2027.",
      imageUrl: null,
      entityType: "software",
      position: 0,
      pros: ["Free with a Microsoft account", "My Day planning list", "Works with Outlook tasks"],
      cons: ["Apps retire on June 30, 2027", "No Planner for personal accounts", "Export not available yet"],
      bestFor: "Staying put until your export is ready",
    },
    {
      id: TODOIST,
      slug: TODOIST,
      name: "Todoist",
      shortDesc: "To-do app for phones, computers and the web, with a free plan and an importer for Microsoft To Do lists.",
      imageUrl: null,
      entityType: "software",
      position: 1,
      pros: ["Imports To Do lists, steps and repeats", "Free plan with 5 personal projects", "Pro is $60 a year", "Business plan for teams, $8 a user a month yearly"],
      cons: ["Flagged emails don't come over", "Shared lists must be shared again", "Free plan limits lists to 5"],
      bestFor: "Moving off To Do with your tasks intact",
    },
  ],
  keyDifferences: [
    { label: "Future", entityAValue: "Apps retire June 30, 2027", entityBValue: "Actively sold", winner: "b" },
    { label: "Price", entityAValue: "Free", entityBValue: "Free, or $60 a year for Pro", winner: "a" },
    { label: "Moving your tasks", entityAValue: "Export promised, no date", entityBValue: "Importer for To Do lists", winner: "b" },
    { label: "Outlook flagged email", entityAValue: "Built in", entityBValue: "Not imported", winner: "a" },
  ],
  attributes: [
    textAttr("status", "Status", "Basics", TODO, TODOIST, "Apps retire June 30, 2027", "Available"),
    textAttr("free", "Free plan", "Price", TODO, TODOIST, "Free", "5 personal projects"),
    textAttr("paid", "Paid plan", "Price", TODO, TODOIST, "None", "$5 a month yearly, $7 monthly"),
    textAttr("platforms", "Apps", "Basics", TODO, TODOIST, "Web, Windows, Mac, iOS, Android", "Web, Windows, Mac, iOS, Android"),
    textAttr("subtasks", "Sub-steps", "Features", TODO, TODOIST, "Steps", "Sub-tasks"),
    textAttr("sharing", "Shared lists", "Features", TODO, TODOIST, "Yes", "Yes, up to 5 people per project on the free plan"),
    textAttr("import", "Import from the other", "Moving", TODO, TODOIST, "No", "Yes, lists, steps, dates and repeats"),
    textAttr("export", "Export", "Moving", TODO, TODOIST, "Promised before June 30, 2027", "CSV per project"),
  ],
  faqs: [
    {
      question: "When is Microsoft To Do shutting down?",
      answer:
        "Microsoft retires the To Do apps on June 30, 2027, on the web, Windows, Mac, iOS and Android. They keep working normally until then.",
    },
    {
      question: "Will my Microsoft To Do tasks move to Planner?",
      answer:
        "No. Microsoft says To Do tasks won't migrate to Planner, and Planner isn't available to personal Microsoft accounts, including Microsoft 365 Personal and Family. Work and school accounts can use Planner but have to move their tasks themselves.",
    },
    {
      question: "Can I export my Microsoft To Do tasks?",
      answer:
        "Not yet. Microsoft says it will provide an export before the apps retire but hasn't given a date. Todoist's importer can copy your lists directly in the meantime.",
    },
    {
      question: "Is Todoist free?",
      answer:
        "Yes. The Beginner plan is free with 5 personal projects. Pro costs $5 a month billed yearly ($60) or $7 billed monthly, with a 7-day free trial.",
    },
    {
      question: "Was Todoist hacked?",
      answer:
        "Yes, in November 2026. Todoist says an attacker took some customer information, which for about 6% of users was an email address, a scrambled form of the password and the date the account was made. Todoist emailed those affected and says there is nothing to do if you didn't get an email.",
    },
    {
      question: "What doesn't come over from Microsoft To Do to Todoist?",
      answer:
        "The flagged email list, past reminders and files on completed tasks. Todoist also skips reminders and files over your plan's limits. Shared lists arrive as your own projects, so you need to share them again.",
    },
  ],
  relatedComparisons: [
    { slug: "notion-vs-obsidian", title: "Notion vs Obsidian", category: "software" },
    { slug: "monday-vs-asana", title: "Monday vs Asana", category: "software" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "Todoist for anyone leaving To Do before its apps retire on June 30, 2027; To Do is fine until then.",
    keyFact: "Microsoft To Do apps retire June 30, 2027. Todoist imports To Do lists free; Pro is $60 a year.",
  },
  citationStats: {
    sourceCount: 6,
    dataPointCount: 26,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-31",
    sources: [
      { name: "Microsoft Support: moving from To Do to Planner", url: MS_RETIRE },
      { name: "Microsoft: To Do", url: MS_TODO },
      { name: "Todoist: pricing", url: TODOIST_PRICE },
      { name: "Todoist Help: import from Microsoft To Do", url: TODOIST_IMPORT },
      { name: "Todoist Help: export a project as CSV", url: TODOIST_CSV },
      { name: "Todoist Help: security incident in November 2026", url: TODOIST_INCIDENT },
    ],
  },
  resources: [
    { type: "external", label: "Microsoft Support: moving from To Do to Planner", url: MS_RETIRE, description: "To Do apps retire June 30, 2027; no move to Planner; no Planner for personal accounts; export promised." },
    { type: "external", label: "Microsoft: To Do", url: MS_TODO, description: "Free; My Day, steps, shared lists, due dates and reminders." },
    { type: "external", label: "Todoist: pricing", url: TODOIST_PRICE, description: "Beginner free, Pro $5 a month yearly or $7 monthly, Business $8 or $10 per user." },
    { type: "external", label: "Todoist Help: import from Microsoft To Do", url: TODOIST_IMPORT, description: "What the importer brings over and what stays behind, updated December 18, 2026." },
    { type: "external", label: "Todoist Help: export a project as CSV", url: TODOIST_CSV, description: "Export or import a Todoist project as a CSV file." },
    { type: "external", label: "Todoist Help: security incident in November 2026", url: TODOIST_INCIDENT, description: "What was taken, who was affected and what to do, updated December 21, 2026." },
  ],
  metaTitle: "Microsoft To Do vs Todoist: Switch Before 2027?",
});

BUILT.metadata.metaDescription =
  "Microsoft To Do apps retire on June 30, 2027. Compare it with Todoist on price, what Todoist's importer brings over, and when to switch.";

export const MICROSOFT_TO_DO_VS_TODOIST: EditorialComparison = BUILT;
