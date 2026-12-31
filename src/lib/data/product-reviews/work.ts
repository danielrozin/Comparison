import type { ProductReview } from "./types";

export const MONDAY_COM_REVIEW: ProductReview = {
  slug: "monday-com",
  verdict:
    "Monday.com is easy to read and quick to start: a board is rows, columns and colored statuses, whatever the work is. The catch is how it is sold. Paid plans start at three seats, and timelines, Gantt charts and automations only begin at Standard, $12 a seat. It suits a mixed team that wants one visual board. One or two people can use the small free plan, but moving to a paid one means buying three seats.",
  goodFit: [
    "Marketing, operations and sales share the work and want to see its status at a glance",
    "Many people only need to look: viewers are free from Basic",
    "Automations run your day: Pro allows 25,000 actions a month",
  ],
  lookElsewhere: [
    "You are one or two people and need more than the free plan's 3 boards, because the smallest paid purchase is three seats",
    "You build software: sprint tools are in monday dev, a separate product",
    "You need to edit dashboards on a phone, where you can only view them",
  ],
  beforeYouStart: [
    {
      title: "Seats come in steps",
      text: "You buy 3 seats, then 5, 10, 15 and up. A team of four pays for five: $60 a month on Standard instead of $48, billed for the whole year.",
      sources: ["cost"],
    },
    {
      title: "The $9 plan leaves out the planning tools",
      text: "Basic has no timeline, Gantt chart or automations. Standard adds them, with 250 automation actions a month for the whole account.",
      sources: ["pricing", "cost", "actions"],
    },
    {
      title: "Time tracking is on Pro",
      text: "Time tracking and private boards start at Pro, $19 a seat.",
      sources: ["pricing"],
    },
  ],
  plans: [
    { name: "Free", price: "$0", gets: "2 seats, 3 boards, 3 docs, 200 items (rows)" },
    { name: "Basic", price: "$9", gets: "Unlimited items, free viewers" },
    { name: "Standard", price: "$12", gets: "Timeline, Gantt and calendar views, guests, 250 automation actions a month" },
    { name: "Pro", price: "$19", gets: "Time tracking, private boards, 25,000 automation actions a month" },
  ],
  plansNote:
    "Per seat a month, billed yearly, from 3 seats, before tax. Paying month to month costs more: the yearly price is 18% off.",
  plansSources: ["pricing", "cost", "actions"],
  versus: {
    "jira-vs-monday":
      "Choose Monday.com if most of the people using it don't build software. Choose Jira if they do: it is free for up to 10 people and made for backlogs.",
    "monday-vs-trello":
      "Choose Monday.com for Gantt charts, from $12, or time tracking, from $19. Choose Trello if one board of cards is enough: it is free for 10 people.",
    "clickup-vs-monday": "Choose Monday.com for less to set up. Choose ClickUp for Gantt charts at $9 instead of $12.",
    "asana-vs-monday":
      "Choose Monday.com if your team thinks in tables. Choose Asana if automations run all day: its Starter plan doesn't limit them.",
    "monday-vs-notion":
      "Choose Monday.com to track work on a ready-made board. Choose Notion if your documents matter more than your task list.",
    "monday-vs-smartsheet":
      "Choose Monday.com if more than 10 people need to edit: Smartsheet's cheapest plan stops at 10. Choose Smartsheet if your team already plans in spreadsheets.",
    "linear-vs-monday":
      "Choose Monday.com if several departments share the tool. Choose Linear if everyone using it builds the product.",
  },
  sources: {
    pricing: { name: "monday.com: Pricing", url: "https://monday.com/pricing" },
    cost: {
      name: "monday.com: How much does monday.com cost?",
      url: "https://monday.com/blog/updates/how-much-does-monday-com-cost/",
    },
    actions: {
      name: "monday.com: Limits of its plans",
      url: "https://monday.com/blog/project-management/monday-com-limitations/",
    },
    dev: { name: "monday dev: Pricing", url: "https://monday.com/dev/pricing" },
    asana: { name: "Asana: Pricing", url: "https://asana.com/pricing" },
    jira: { name: "Atlassian: Jira pricing", url: "https://www.atlassian.com/software/jira/pricing" },
    trello: { name: "Trello: Pricing", url: "https://trello.com/pricing" },
    clickup: { name: "ClickUp: Pricing", url: "https://clickup.com/pricing" },
    smartsheet: { name: "Smartsheet: Pricing", url: "https://www.smartsheet.com/pricing" },
  },
  checkedOn: "2026-12-31",
  publishedAt: "2026-12-31",
  updatedAt: "2026-12-31",
  metaDescription:
    "Monday.com review: what it's like to use, what each plan adds, why a team of four pays for five seats, and how it compares with seven rivals.",
};

export const CLICKUP_REVIEW: ProductReview = {
  slug: "clickup",
  verdict:
    "ClickUp gives you a lot for $9 a person: Gantt charts, goals, time tracking, docs and chat in one app. You pay for it in setup: someone has to decide how to arrange the work into Spaces and Lists, though templates help. Take it to replace several tools with one, and skip it if all you need is a board.",
  goodFit: [
    "You pay for tasks, docs and goals in separate tools today: Core has all three",
    "Your team is large and has no budget: the free plan has no limit on members",
    "Someone on the team likes setting things up, and will look after it",
  ],
  lookElsewhere: [
    "You want a board that everyone understands on the first day",
    "You keep files with your tasks and want to stay on the free plan",
    "You plan on a phone: Gantt charts, whiteboards and templates aren't in the app",
  ],
  beforeYouStart: [
    {
      title: "The free plan runs out on storage, not people",
      text: "Members and tasks are unlimited, but the whole workspace shares 60 MB of files and 5 Spaces. A few videos can fill that.",
      sources: ["pricing", "storage"],
    },
    {
      title: "Some features are only a trial on the lower plans",
      text: "Gantt charts, goals and time tracking are a trial on the free plan. Timeline and dashboards are a trial until Business.",
      sources: ["pricing"],
    },
    {
      title: "Many price lists online are out of date",
      text: "The old Unlimited plan at $7 is gone from ClickUp's price list. New workspaces see Core at $9 and Business at $17. ClickUp is moving some older workspaces over step by step. Prices change for some of them, at renewal and no earlier than January 2027.",
      sources: ["pricing", "pricingIntro", "oldPlans"],
    },
    {
      title: "Offline, you can add but not edit",
      text: "Without a connection you can create new tasks. Changing the ones you have waits until you are back online.",
      sources: ["offline"],
    },
  ],
  plans: [
    { name: "Free Forever", price: "$0", gets: "Unlimited members and tasks, 60 MB, 5 Spaces, 100 automation actions a month" },
    { name: "Core", price: "$9", gets: "Unlimited storage, Gantt charts, goals, time tracking, 1,000 automation actions a month" },
    { name: "Business", price: "$17", gets: "Timeline, workload and dashboards, 10,000 automation actions a month" },
    { name: "Enterprise", price: "On request", gets: "SAML sign-in, HIPAA support" },
  ],
  plansNote: "US prices per user a month, billed yearly. Tax may be added. ClickUp's page crosses out $12 for Core and $25 for Business as the regular prices. A Max plan at $100 adds several AI tools.",
  plansSources: ["pricing"],
  versus: {
    "clickup-vs-monday":
      "Choose ClickUp for Gantt charts, goals and docs at $9. Choose Monday.com for a simpler board with less to arrange.",
    "asana-vs-clickup": "Choose ClickUp for more tools and more views. Choose Asana for a quicker start.",
    "clickup-vs-notion":
      "Choose ClickUp if tasks and deadlines lead. Choose Notion if your work lives in documents and a wiki.",
    "clickup-vs-trello":
      "Choose ClickUp for several views of the same work, or a free team of more than 10. Choose Trello for a simple board.",
  },
  sources: {
    pricing: { name: "ClickUp: Pricing", url: "https://clickup.com/pricing" },
    pricingIntro: {
      name: "ClickUp Help: Intro to pricing",
      url: "https://help.clickup.com/hc/en-us/articles/10129535087383-Intro-to-pricing",
    },
    storage: {
      name: "ClickUp Help: Workspace storage limits",
      url: "https://help.clickup.com/hc/en-us/articles/33463620625559-Workspace-storage-limits",
    },
    oldPlans: {
      name: "ClickUp Help: ClickUp vs Monday.com",
      url: "https://help.clickup.com/hc/en-us/articles/40980356364311-ClickUp-vs-Monday-com-Which-project-management-tool-fits-your-team",
    },
    offline: {
      name: "ClickUp Help: Offline Mode",
      url: "https://help.clickup.com/hc/en-us/articles/6308895791127-Offline-Mode",
    },
    monday: { name: "monday.com: Pricing", url: "https://monday.com/pricing" },
    trello: { name: "Trello: Pricing", url: "https://trello.com/pricing" },
  },
  checkedOn: "2026-12-31",
  publishedAt: "2026-12-31",
  updatedAt: "2026-12-31",
  metaDescription:
    "ClickUp review: what setup involves, what the $9 Core plan includes, where the free plan runs out, and how it compares with four rivals.",
};

export const NOTION_REVIEW: ProductReview = {
  slug: "notion",
  verdict:
    "Notion is a home for your team's documents that can also track work. Its strength is freedom: pages hold other pages, and one database can be a table, a board or a calendar. That freedom has a price: there is no task system waiting for you. You start from a template or build your own.",
  goodFit: [
    "Your work lives in notes, guides and a shared wiki",
    "You are one person who wants notes and a light task list in one place",
    "You share pages with clients: guests are free, up to 10 on the free plan, and see only the pages you invite them to and what is inside those",
  ],
  lookElsewhere: [
    "You mainly track deadlines, and nobody wants to build the setup",
    "You work offline in a browser: saved pages need the desktop or phone app",
    "You want more than a trial of its AI for under $20 a seat",
  ],
  beforeYouStart: [
    {
      title: "The free plan has more limits than it seems",
      text: "The number of blocks (a paragraph, a checkbox, a picture) is limited, even if you work alone, and deleting them doesn't give you space back. Files stop at 5 MB each and 512 MB in total, and page history goes back 7 days.",
      sources: ["pricing", "blocks"],
    },
    {
      title: "AI comes with Business",
      text: "Free and Plus have a limited trial of Notion AI. Business, at $20 a seat, adds a monthly allowance of AI credits.",
      sources: ["pricing"],
    },
    {
      title: "Automations need a paid plan",
      text: "You can't create database automations on the free plan.",
      sources: ["automations"],
    },
    {
      title: "Big databases can slow down",
      text: "Notion says a database with a lot of pages might be slower to load, and has a guide on speeding it up.",
      sources: ["performance"],
    },
  ],
  plans: [
    { name: "Free", price: "$0", gets: "A limited number of blocks, 5 MB a file, 512 MB in total, 7 days of page history" },
    { name: "Plus", price: "$10", gets: "Files up to 5 GB, 256 GB or more in total, 30 days of page history, database automations" },
    { name: "Business", price: "$20", gets: "AI credits, SAML sign-in, 90 days of page history" },
    { name: "Enterprise", price: "On request", gets: "Audit log, automatic user setup (SCIM), HIPAA agreement" },
  ],
  plansNote:
    "US prices per seat a month, billed yearly. Billed monthly, Plus is $12 and Business $24. Tax may be added, depending on your address.",
  plansSources: ["pricing", "automations", "saml", "hipaa"],
  versus: {
    "monday-vs-notion":
      "Choose Notion if documents come first. Choose Monday.com for a board that is ready to fill in.",
    "clickup-vs-notion":
      "Choose Notion for a wiki with linked databases. Choose ClickUp for task lists, Gantt charts and time tracking without building them.",
    "notion-vs-smartsheet":
      "Choose Notion for pages and notes with tables inside. Choose Smartsheet if your team plans in spreadsheets.",
  },
  sources: {
    pricing: { name: "Notion: Pricing", url: "https://www.notion.com/pricing" },
    blocks: { name: "Notion Help: Understanding block usage", url: "https://www.notion.com/help/understanding-block-usage" },
    automations: { name: "Notion Help: Database automations", url: "https://www.notion.com/help/database-automations" },
    guests: {
      name: "Notion Help: Members and guests",
      url: "https://www.notion.com/help/guides/who-should-be-a-workspace-member-who-should-be-a-guest",
    },
    tax: { name: "Notion Help: Sales tax", url: "https://www.notion.com/help/sales-tax" },
    performance: {
      name: "Notion Help: Database load times and performance",
      url: "https://www.notion.com/help/optimize-database-load-times-and-performance",
    },
    saml: { name: "Notion Help: SAML single sign-on", url: "https://www.notion.com/help/saml-sso-configuration" },
    hipaa: { name: "Notion Help: HIPAA", url: "https://www.notion.com/help/hipaa" },
    clickup: { name: "ClickUp: Pricing", url: "https://clickup.com/pricing" },
  },
  checkedOn: "2026-12-31",
  publishedAt: "2026-12-31",
  updatedAt: "2026-12-31",
  metaDescription:
    "Notion review: what you have to build yourself, the free plan's limits, which plan includes AI, and how it compares with three task tools.",
};

export const TRELLO_REVIEW: ProductReview = {
  slug: "trello",
  verdict:
    "Trello does one thing that anyone understands: cards move across a board as work gets done. Ten people can use it for nothing, and automation comes with every plan. It stops being enough when you need to plan a whole project by date: a board's built-in calendar and timeline views start at Premium, $10 a person.",
  goodFit: [
    "You are 10 people or fewer, and your work fits on a few boards",
    "You want automation without paying: 250 runs a month are free",
    "People on the team have never used a project tool",
  ],
  lookElsewhere: [
    "You need Gantt charts or time tracking built in: on Trello they come from other companies' add-ons, and some cost extra",
    "You want a timeline, or a calendar of the whole board, for less than $10 a person",
    "You need single sign-on without paying for Enterprise or a separate Atlassian Guard subscription",
  ],
  beforeYouStart: [
    {
      title: "The free limit is ten and ten",
      text: "Free covers up to 10 collaborators and 10 boards in a workspace. To add an eleventh of either, everyone moves to Standard, $5 a person. Guests and people you have invited count toward the ten.",
      sources: ["pricing", "userLimit"],
    },
    {
      title: "Large files need a paid plan",
      text: "Storage is unlimited, but each file can be 10 MB at most on Free and 250 MB on Standard.",
      sources: ["pricing"],
    },
    {
      title: "The free calendar is personal, and only for looking",
      text: "Planner shows your scheduled cards on a calendar. On Free you can only view it. From Standard you can drag cards onto it.",
      sources: ["pricing"],
    },
    {
      title: "Automation has a monthly count",
      text: "Free includes 250 runs a month and Standard 1,000. A run is one time an automation does its work. Premium doesn't limit runs, only the number of steps in them, from 150,000 a month.",
      sources: ["automation"],
    },
  ],
  plans: [
    { name: "Free", price: "$0", gets: "10 collaborators, 10 boards, 250 automation runs a month" },
    { name: "Standard", price: "$5", gets: "Unlimited boards, 250 MB files, 1,000 automation runs a month" },
    { name: "Premium", price: "$10", gets: "Calendar, timeline, table, dashboard and map views, unlimited automation runs" },
    { name: "Enterprise", price: "$17.50", gets: "Single sign-on and user provisioning with Atlassian Guard" },
  ],
  plansNote: "US prices per user a month, billed yearly, before tax. Billed monthly, Standard is $6 and Premium $12.50.",
  plansSources: ["pricing", "automation"],
  versus: {
    "monday-vs-trello":
      "Choose Trello if a board of cards is all you need. Choose Monday.com for Gantt charts, time tracking and reports.",
    "clickup-vs-trello":
      "Choose Trello to start today without a manual. Choose ClickUp if one board has become too small for your projects.",
  },
  sources: {
    pricing: { name: "Trello: Pricing", url: "https://trello.com/pricing" },
    userLimit: {
      name: "Atlassian Support: The 10-user limit of free workspaces",
      url: "https://support.atlassian.com/trello/docs/workspace-user-limit/",
    },
    views: {
      name: "Atlassian Support: Calendar view",
      url: "https://support.atlassian.com/trello/docs/calendar-view/",
    },
    tax: { name: "Atlassian: Customer agreement", url: "https://www.atlassian.com/legal/atlassian-customer-agreement" },
    automation: {
      name: "Atlassian Support: Automation quotas and limits",
      url: "https://support.atlassian.com/trello/docs/butler-quotas-and-limits/",
    },
    monday: { name: "monday.com: Pricing", url: "https://monday.com/pricing" },
  },
  checkedOn: "2026-12-31",
  publishedAt: "2026-12-31",
  updatedAt: "2026-12-31",
  metaDescription:
    "Trello review: what 10 people get for free, which views need the $10 Premium plan, file and automation limits, and when a board stops being enough.",
};
