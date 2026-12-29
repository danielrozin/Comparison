/**
 * Microsoft To Do is retiring: where to move. New repo post, 29 December 2026 (trend log Dec 29 pick 1).
 * Sources:
 * - support.microsoft.com/planner/to-do-to-planner (updated Nov 18, 2026, read Dec 29): apps retire June
 *   30, 2027; no move to Planner; Planner not available to personal accounts; export promised, no
 *   date; retirement doesn't itself schedule deletion; classic Outlook Tasks keeps working.
 * - todoist.com/pricing and Todoist Help importer article (Dec 18, 2026): see the comparison page.
 * - ticktick.com/upgrade: free 9 lists and 99 tasks per list; Premium US$49.99 a year.
 * - help.ticktick.com "Import from Other Apps": importers chosen in TickTick Web settings; the text
 *   doesn't name Microsoft To Do, and it offers a CSV backup import as the fallback.
 * - support.google.com/tasks/answer/7675772: Tasks in Gmail, Calendar, Chat, Drive and Docs side
 *   panel, Android and iOS apps, subtasks.
 * - support.apple.com iCloud guide, Reminders on iCloud.com: create lists and reminders, share a list,
 *   use it in a browser.
 * No affiliate links.
 */

import type { BlogArticle } from "@/lib/services/blog-generator";

export const MS_TODO_ALTERNATIVES_BLOG_SLUG = "microsoft-to-do-alternatives";

const PUBLISHED_AT = "2026-12-29T00:00:00Z";

const MS_RETIRE = "https://support.microsoft.com/en-us/planner/to-do-to-planner";
const TODOIST_PRICE = "https://www.todoist.com/pricing";
const TODOIST_IMPORT =
  "https://www.todoist.com/help/todoist/get-started/import-your-tasks-from-microsoft-to-do-to-todoist-X3sj3sRcO";
const TICKTICK_PRICE = "https://ticktick.com/upgrade?language=en_us";
const TICKTICK_IMPORT = "https://help.ticktick.com/articles/7055781474263367680";
const GOOGLE_TASKS = "https://support.google.com/tasks/answer/7675772?hl=en";
const APPLE_REMINDERS = "https://support.apple.com/guide/icloud/reminders-on-icloudcom-overview-mmc0cd794a/icloud";

export const MS_TODO_ALTERNATIVES_FAQS = [
  {
    question: "When does Microsoft To Do stop working?",
    answer:
      "Microsoft retires the To Do apps on June 30, 2027, on the web, Windows, Mac, iOS and Android. Until then they work as normal.",
  },
  {
    question: "Can I use Microsoft Planner instead of To Do?",
    answer:
      "Only with a work or school account. Microsoft says Planner isn't available to personal accounts, including Microsoft 365 Personal and Family, and To Do tasks don't move to Planner automatically.",
  },
  {
    question: "What's the easiest app to move to from Microsoft To Do?",
    answer:
      "Todoist, because it has an importer built for Microsoft To Do. It brings over lists, steps, notes, due dates and repeating tasks, and works on its free plan within the plan's limits.",
  },
  {
    question: "Will I lose my tasks on June 30, 2027?",
    answer:
      "Microsoft says retiring the apps doesn't by itself schedule your data for deletion, but you won't be able to view or manage tasks in the apps after that date. It plans to publish an export before then.",
  },
  {
    question: "Is there a free alternative to Microsoft To Do?",
    answer:
      "Yes. Todoist's free plan holds 5 personal projects and TickTick's free plan holds 9 lists. Google Tasks is built into Gmail and Google Calendar, and Apple Reminders comes on iPhone, iPad and Mac.",
  },
];

const CONTENT = `**Updated December 29, 2026.** Microsoft retires the To Do apps on **June 30, 2027**. They keep working until then, so there's time, but your lists won't move anywhere on their own. For most personal users, **Todoist** is the easiest move, because it can import To Do lists directly.

## What Microsoft has said

- The apps retire on June 30, 2027 on the web, Windows, Mac, iOS and Android.
- Tasks won't move to Microsoft Planner, and Planner isn't available to personal accounts, including Microsoft 365 Personal and Family.
- An export is promised before the apps retire, with no date yet.
- Retiring the apps doesn't by itself delete your data, Microsoft says.
- Classic Outlook's own Tasks keep working.

Source: [Microsoft Support](${MS_RETIRE}), updated November 18, 2026.

## Where to move

| App | Free plan | Paid plan | Brings your To Do lists over |
| --- | --- | --- | --- |
| Todoist | 5 personal projects | Pro $60 a year, or $7 monthly | Yes, built-in importer |
| TickTick | 9 lists, 99 tasks each | Premium $49.99 a year | Not named; CSV import instead |
| Google Tasks | Built into Gmail and Google Calendar | n/a | No importer listed |
| Apple Reminders | Comes with Apple devices | n/a | No importer listed |
| Microsoft Planner | Work and school accounts only | Through your organization | No automatic move |

*Table: each app's own pricing and help pages, December 2026. U.S. prices.*

### Todoist: the easiest move

Todoist's [importer](${TODOIST_IMPORT}) turns each To Do list into a project and keeps steps (as sub-tasks), notes, due dates, future reminders and repeating tasks. Flagged emails stay in Outlook, and shared lists arrive as your own projects. The free plan holds 5 personal projects; Pro is $5 a month billed yearly or $7 monthly, with a 7-day trial ([pricing](${TODOIST_PRICE})). Full side-by-side: [Microsoft To Do vs Todoist](/compare/microsoft-to-do-vs-todoist).

### TickTick: more lists on the free plan

TickTick's free plan allows 9 lists of up to 99 tasks, and Premium is $49.99 a year ([pricing](${TICKTICK_PRICE})). Its [import help](${TICKTICK_IMPORT}) doesn't name Microsoft To Do; it suggests a CSV backup import if your app isn't listed and warns that converted data can come in wrong, so check dates and lists after importing.

### Google Tasks: if you live in Gmail

Google Tasks sits in the side panel of Gmail, Calendar, Drive and Docs, and has Android and iPhone apps, with subtasks ([Google Tasks Help](${GOOGLE_TASKS})). Google lists no importer, so you'd retype your lists.

### Apple Reminders: if everyone in the house has an iPhone

Reminders comes with iPhone, iPad and Mac, and you can share a list. It also works in a browser at [iCloud.com](${APPLE_REMINDERS}). There's no importer for To Do either.

## What to do before June 30, 2027

1. **Pick the app now,** while To Do still works as a backup.
2. **Move shared lists first,** and invite the same people again in the new app.
3. **Check repeating tasks** after any import, since not every schedule carries over exactly.
4. **Keep an eye out for Microsoft's export,** and save a copy when it arrives.

## Frequently asked questions

${MS_TODO_ALTERNATIVES_FAQS.map((f) => `### ${f.question}\n\n${f.answer}`).join("\n\n")}`;

export const MS_TODO_ALTERNATIVES_ARTICLE: BlogArticle = {
  id: "blog-microsoft-to-do-alternatives",
  slug: MS_TODO_ALTERNATIVES_BLOG_SLUG,
  title: "Microsoft To Do Is Retiring: Which App to Move To",
  excerpt:
    "Microsoft To Do apps retire on June 30, 2027. Todoist, TickTick, Google Tasks and Apple Reminders compared, and how to move your lists.",
  content: CONTENT,
  category: "software",
  tags: ["Microsoft To Do", "Todoist", "TickTick", "Google Tasks", "Apple Reminders", "to-do apps"],
  metaTitle: "Microsoft To Do Is Retiring: Where to Move",
  metaDescription:
    "Microsoft To Do apps retire on June 30, 2027 and personal accounts get no replacement. Compare Todoist, TickTick, Google Tasks and Apple Reminders.",
  relatedComparisonSlugs: ["microsoft-to-do-vs-todoist"],
  status: "published",
  publishedAt: PUBLISHED_AT,
  createdAt: PUBLISHED_AT,
  updatedAt: PUBLISHED_AT,
  viewCount: 0,
};
