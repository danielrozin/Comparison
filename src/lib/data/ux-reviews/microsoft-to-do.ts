import type { UxProfile } from "./types";

/**
 * Microsoft retires the To Do apps on June 30, 2027 (its notice was updated on
 * 18 November 2026), so the first note says so.
 *
 * We found no page where Microsoft offers To Do's screens for publication, and no To Do
 * video on its YouTube channel that we could confirm. So this is our own drawing, with a
 * link to Microsoft's help page, which shows the real app.
 *
 * Microsoft's conformance report page has a search tool for reports by product, which our
 * reader can't use. So the note rests on its help page, not on a report.
 */
export const MICROSOFT_TO_DO_UX: UxProfile = {
  slug: "microsoft-to-do",
  name: "Microsoft To Do",
  feel: "Short and simple: a list for today that starts empty each day, next to lists you make yourself.",
  media: {
    kind: "drawing",
    drawing: "lists-and-task-detail",
    alt: "Simple drawing of a to-do app with My Day and other lists on the left, tasks with round checkboxes in the middle, and one task's steps in a panel on the right",
    caption: "Our drawing of the layout. The real screen is in Microsoft's own help.",
    credit: {
      name: "Microsoft Support: Welcome to Microsoft To Do",
      url: "https://support.microsoft.com/en-US/ToDo/welcome-to-microsoft-to-do",
    },
  },
  notes: {
    setup: {
      text: "You sign in with a Microsoft account, personal or from a work or school plan that includes To Do, and start adding tasks. Before you put much in: Microsoft retires the apps on June 30, 2027.",
      sources: ["requirements", "retire"],
    },
    learning: {
      text: "There are three things to know: lists, tasks, and the steps inside a task. You can put lists into groups, and My Day is a separate list for what you plan to do today.",
      sources: ["welcome", "groups", "myDay"],
    },
    daily: {
      text: "Each day My Day starts empty. You add tasks to it or pick from suggestions, which include what you didn't finish the day before. If you use the same account for Outlook, emails you flag there can show up as tasks.",
      sources: ["myDay", "connect"],
    },
    phone: {
      text: "iPhone and Android, until the apps retire on June 30, 2027. Sign in with the same account on your phone and computer to keep your lists matched.",
      sources: ["requirements", "sync", "retire"],
    },
    accessibility: {
      text: "Microsoft says it tests To Do with the Narrator, JAWS and NVDA screen readers, and has screen reader guides for the Windows, Mac, iPhone, Android and web versions.",
      sources: ["screenReader", "screenReaderTests"],
    },
  },
  sources: {
    screenReaderTests: {
      name: "Microsoft Support: Explore To Do with a screen reader",
      url: "https://support.microsoft.com/en-US/accessibility/todo/use-a-screen-reader-to-explore-and-navigate-to-do",
    },
    requirements: {
      name: "Microsoft Support: To Do requirements and accounts",
      url: "https://support.microsoft.com/en-us/todo/microsoft-to-do-system-requirements",
    },
    retire: {
      name: "Microsoft Support: From To Do to Planner",
      url: "https://support.microsoft.com/en-us/planner/to-do-to-planner",
    },
    welcome: {
      name: "Microsoft Support: Welcome to To Do",
      url: "https://support.microsoft.com/en-US/ToDo/welcome-to-microsoft-to-do",
    },
    groups: {
      name: "Microsoft Support: Organize your lists",
      url: "https://support.microsoft.com/en-us/ToDo/organize-your-lists",
    },
    myDay: {
      name: "Microsoft Support: My Day and suggestions",
      url: "https://support.microsoft.com/en-us/ToDo/my-day-and-suggestions",
    },
    connect: {
      name: "Microsoft Support: Plan and connect with To Do",
      url: "https://support.microsoft.com/en-us/todo/plan-and-connect-with-microsoft-to-do",
    },
    sync: {
      name: "Microsoft Support: Syncing your To Do account",
      url: "https://support.microsoft.com/ToDo/syncing-your-microsoft-to-do-account",
    },
    screenReader: {
      name: "Microsoft Support: Screen reader support for To Do",
      url: "https://support.microsoft.com/en-us/Accessibility/todo/screen-reader-support-for-microsoft-to-do",
    },
  },
  checkedOn: "2026-11-26",
};
