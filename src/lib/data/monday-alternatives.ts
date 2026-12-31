import { SOURCES, type ClusterSource } from "@/lib/data/editorial-compares/monday-cluster";

/**
 * Content of /alternatives/monday. The table, the sections, the FAQ, the
 * structured data and the sources all read from here, so a price is written once.
 *
 * Refreshed 27 December 2026 from the makers' own pages (read dates in
 * monday-cluster.ts). The July version had Asana free for 15 people (it is 2),
 * ClickUp at $7 (new workspaces pay $9), Linear without a free plan (it has one)
 * and monthly prices beside yearly ones. ClickUp moved to first place because
 * Asana's free plan no longer covers a team.
 */
export const MONDAY_ALTERNATIVES_PUBLISHED = "2026-07-11";
export const MONDAY_ALTERNATIVES_UPDATED = "2026-12-30";

export interface MondayAlternative {
  name: string;
  url: string;
  category: string;
  systems: string;
  /** First paid plan per person a month, for the structured data. */
  price: string;
  heading: string;
  bestFor: string;
  freeTier: string;
  paidEntry: string;
  advantage: string;
  why: string;
  choose: string[];
  stay: string[];
  pricing: string;
  compareSlug: string;
  compareLabel: string;
}

export const MONDAY_ALTERNATIVES: MondayAlternative[] = [
  {
    name: "ClickUp",
    url: "https://clickup.com",
    category: "Project Management / All-in-one",
    systems: "Web, Windows, macOS, iOS, Android, Linux",
    price: "9",
    heading: "ClickUp: best for most teams",
    bestFor: "Teams that want tasks, docs and goals in one tool",
    freeTier: "Yes, unlimited members, 60 MB",
    paidEntry: "Core $9",
    advantage: "Gantt charts, goals and 1,000 automation actions at the price of Monday.com Basic",
    why: "ClickUp Core and Monday.com Basic both cost $9 per person a month, billed yearly. Core includes Gantt charts, goals, forms and 1,000 automation actions a month. Monday.com Basic has none of those, and you reach Gantt charts at $12. ClickUp is also the only tool of the two with a free plan for more than 2 people. The price for all that is more to set up and learn.",
    choose: [
      "You pay for tasks, docs and goals in separate tools today",
      "You are more than 2 people and want to start free",
      "You need Gantt charts for under $10 a person",
    ],
    stay: [
      "Your team wants a simple board and little setup",
      "You run more than 10,000 automation actions a month",
    ],
    pricing: "Free · Core $9 · Business $17 · Enterprise on request",
    compareSlug: "clickup-vs-monday",
    compareLabel: "ClickUp vs Monday.com",
  },
  {
    name: "Asana",
    url: "https://asana.com",
    category: "Project Management",
    systems: "Web, Windows, macOS, iOS, Android",
    price: "10.99",
    heading: "Asana: best for automated handoffs",
    bestFor: "Teams that run on rules and deadlines",
    freeTier: "Yes, 2 people",
    paidEntry: "Starter $10.99",
    advantage: "Unlimited automations, where Monday.com Standard stops at 250 a month",
    why: "Asana Starter is the closest match to Monday.com Standard, and it costs $1.01 less per person. Both have a timeline and Gantt charts. Starter has unlimited automations and unlimited free guests, while Standard allows 250 automation actions a month. Asana's free plan used to cover a small team. It is now for 2 people, the same as Monday.com's.",
    choose: [
      "Automations move work between people every day",
      "You invite clients or freelancers as free guests",
      "You want one plan with a timeline, forms and dashboards",
    ],
    stay: [
      "You need time tracking for under $20 (Asana puts it in Advanced, $24.99)",
      "You only need basic boards at $9",
    ],
    pricing: "Free for 2 · Starter $10.99 · Advanced $24.99 · Enterprise on request",
    compareSlug: "asana-vs-monday",
    compareLabel: "Asana vs Monday.com",
  },
  {
    name: "Trello",
    url: "https://trello.com",
    category: "Project Management / Kanban",
    systems: "Web, Windows, macOS, iOS, Android",
    price: "5",
    heading: "Trello: best for simple boards",
    bestFor: "Small teams that need cards and lists",
    freeTier: "Yes, 10 people and 10 boards",
    paidEntry: "Standard $5",
    advantage: "Free for 10 people, and less than half the price of Monday.com Standard after that",
    why: "Trello is a wall of cards that anyone can use in minutes. The free plan covers 10 people, 10 boards and unlimited cards, with 250 automation runs a month. If you later miss a calendar or a timeline, Premium adds both for $10, which is still under Monday.com Standard.",
    choose: [
      "Your work fits on one board with a few lists",
      "You are 10 people or fewer and have no budget",
      "You want everyone started today",
    ],
    stay: [
      "You need Gantt charts or time tracking",
      "You report on many projects at once",
    ],
    pricing: "Free · Standard $5 · Premium $10 · Enterprise $17.50",
    compareSlug: "monday-vs-trello",
    compareLabel: "Monday.com vs Trello",
  },
  {
    name: "Notion",
    url: "https://www.notion.com",
    category: "Docs + Project Management",
    systems: "Web, Windows, macOS, iOS, Android",
    price: "10",
    heading: "Notion: best for docs and tasks together",
    bestFor: "Teams whose work starts in documents",
    freeTier: "Yes, with a block limit",
    paidEntry: "Plus $10",
    advantage: "Notes, a wiki and task lists live in the same pages",
    why: "Notion keeps the brief, the meeting notes and the task list in one place. Its databases have subtasks and dependencies on every plan. The difference from Monday.com is that you build the tracker yourself, from a database or a template, and someone has to keep it tidy. Price is close: 10 people pay $100 a month on Notion Plus and $120 on Monday.com Standard.",
    choose: [
      "You would otherwise pay for a wiki and a task tool",
      "Your task lists are simple and your documents are not",
      "Someone on the team likes designing the setup",
    ],
    stay: [
      "You want project boards that work without building them",
      "You manage deadlines across many projects",
    ],
    pricing: "Free · Plus $10 · Business $20 · Enterprise on request",
    compareSlug: "monday-vs-notion",
    compareLabel: "Monday.com vs Notion",
  },
  {
    name: "Jira",
    url: "https://www.atlassian.com/software/jira",
    category: "Project Management / Agile",
    systems: "Web, Windows, macOS, iOS, Android",
    price: "9.70",
    heading: "Jira: best for software teams",
    bestFor: "Engineering teams with backlogs and releases",
    freeTier: "Yes, 10 people",
    paidEntry: "Standard $9.70, billed monthly",
    advantage: "Backlog, boards and timeline free for 10 people",
    why: "Jira is made for software work, and a team of 10 pays nothing for it. Monday.com sells its sprint tools as a separate product, monday dev, from $9 a seat with sprint management at $12. Jira's rate also drops as a team grows. People outside engineering usually find it harder to learn than Monday.com.",
    choose: [
      "You build software and are 10 people or fewer",
      "You plan work as a backlog with releases",
      "You already use Confluence or Bitbucket",
    ],
    stay: [
      "Marketing, operations or sales share the tool",
      "Nobody wants to look after the setup",
    ],
    pricing: "Free for 10 · Standard $9.70 · Premium $19.60 (billed monthly, up to 100 people) · Enterprise on request",
    compareSlug: "jira-vs-monday",
    compareLabel: "Jira vs Monday.com",
  },
  {
    name: "Linear",
    url: "https://linear.app",
    category: "Project Management / Product & Dev",
    systems: "Web, Windows, macOS, iOS, Android",
    price: "10",
    heading: "Linear: best for product teams that find Jira heavy",
    bestFor: "Product and engineering teams",
    freeTier: "Yes, unlimited members, 250 issues",
    paidEntry: "Basic $10",
    advantage: "Issues and cycles on every plan, with the whole team on the free one",
    why: "Linear does one job: tracking issues for teams that ship software. Cycles, its version of sprints, come with every plan. The free plan has no limit on members, but it stops at 250 issues and 2 teams. After that, Basic is $10 per person, against $12 for the monday dev plan with sprints.",
    choose: [
      "Everyone using the tool builds the product",
      "You want to start with the whole team for free",
      "Jira feels like too much",
    ],
    stay: [
      "Other departments need the same tool",
      "You want custom columns, calendars and dashboards for general work",
    ],
    pricing: "Free · Basic $10 · Business $16 · Enterprise on request",
    compareSlug: "linear-vs-monday",
    compareLabel: "Linear vs Monday.com",
  },
  {
    name: "Smartsheet",
    url: "https://www.smartsheet.com",
    category: "Project Management / Enterprise Grid",
    systems: "Web, Windows, macOS, iOS, Android",
    price: "9",
    heading: "Smartsheet: best for spreadsheet people",
    bestFor: "Up to 10 editors who plan in rows and formulas",
    freeTier: "No, free trial",
    paidEntry: "Pro $9",
    advantage: "Gantt charts, dashboards and formulas at $9, and free seats for people who only view or comment",
    why: "Smartsheet looks and works like a spreadsheet, with Gantt charts and dashboards built on the same rows. Pro costs $9 and only people who edit need a seat. The catch is team size: Pro stops at 10 members, and the next plan is $19. From 11 editors, Monday.com Standard at $12 is cheaper.",
    choose: [
      "Your team already plans in Excel or Google Sheets",
      "You have 10 or fewer editors and many readers",
      "You need unlimited automations (Business, $19)",
    ],
    stay: [
      "You have 11 or more editors and a tight budget",
      "Your team prefers cards and colors to a grid",
    ],
    pricing: "Pro $9 · Business $19 · Enterprise on request",
    compareSlug: "monday-vs-smartsheet",
    compareLabel: "Monday.com vs Smartsheet",
  },
];

/** One text for the visible FAQ and the FAQ structured data. */
export const MONDAY_ALTERNATIVES_FAQS: { question: string; answer: string }[] = [
  {
    question: "What is the best Monday.com alternative?",
    answer:
      "ClickUp, for most teams. Its $9 plan includes Gantt charts and 1,000 automation actions a month, and its free plan has no member limit. Choose Asana if automations run your work, Trello if you only need a board, and Jira or Linear if you build software.",
  },
  {
    question: "Is Asana cheaper than Monday.com?",
    answer:
      "For the plan with a timeline and Gantt charts, yes. Asana Starter is $10.99 per person a month and Monday.com Standard is $12, both billed yearly. For 10 people that is $109.90 against $120. Monday.com is cheaper at the entry level (Basic, $9) and for time tracking (Pro, $19, against Asana Advanced at $24.99).",
  },
  {
    question: "What is a free alternative to Monday.com?",
    answer:
      "ClickUp's free plan has unlimited members and 60 MB of storage. Trello is free for 10 people and 10 boards. Jira is free for 10 people, and Linear has unlimited members up to 250 issues. Asana's free plan is for 2 people, the same as Monday.com's.",
  },
  {
    question: "Which Monday.com alternative is best for developers?",
    answer:
      "Jira if you want a backlog and releases, free for up to 10 people. Linear if you want something lighter, free up to 250 issues. Monday.com's own answer is monday dev, a separate product with sprint management at $12 a seat.",
  },
  {
    question: "Why does Monday.com cost more than the price per seat suggests?",
    answer:
      "Paid seats are sold in steps: 3, then 5, 10, 15 and up. A team of 4 pays for 5 seats, and one or two people pay for 3. The prices it lists are for yearly billing, which is 18% off the month-to-month rate.",
  },
];

export const MONDAY_ALTERNATIVES_SOURCES: ClusterSource[] = [
  SOURCES.monday,
  SOURCES.mondayCost,
  SOURCES.mondayDev,
  SOURCES.clickup,
  SOURCES.asana,
  SOURCES.asanaPersonal,
  SOURCES.trello,
  SOURCES.notion,
  SOURCES.jira,
  SOURCES.linear,
  SOURCES.smartsheet,
];
