import { buildMondayClusterPage, MONDAY, SOURCES } from "./monday-cluster";

/** Linear vs Monday.com. Facts and read dates: monday-cluster.ts. */
export const LINEAR_VS_MONDAY = buildMondayClusterPage({
  slug: "linear-vs-monday",
  a: {
    slug: "linear",
    name: "Linear",
    shortDesc: "Issue tracker for product and software teams, free up to 250 issues.",
    pros: [
      "Free plan has unlimited members",
      "Issues, projects and cycles on every plan",
      "No minimum number of paid seats listed",
    ],
    cons: [
      "Free plan stops at 250 issues and 2 teams",
      "Made for software work, not general projects",
    ],
    bestFor: "Product and engineering teams",
  },
  b: {
    ...MONDAY,
    shortDesc: "Visual work boards for any department, from $9 a seat and 3 seats.",
    pros: [
      "Boards suit marketing, operations and sales as well as product",
      "Timeline, Gantt and calendar views from Standard",
      "Unlimited free viewers from Basic",
    ],
    cons: [
      "Free plan stops at 2 seats",
      "Sprint tools are in monday dev, a separate product",
    ],
    bestFor: "Companies that want one tool across departments",
  },
  shortAnswer:
    "Pick Linear if you build software: it is free for unlimited members up to 250 issues, and Basic is $10 per person a month billed yearly. Pick Monday.com if other departments will share the tool, because Linear is made for issues and cycles rather than campaigns or hiring plans. Monday.com's match for Linear is monday dev, with sprints and GitHub sync at $12 a seat. Prices as of December 2026.",
  verdict:
    "Linear is the better tool for a product or engineering team, and the free plan lets the whole team try it. Monday.com is the better choice when the tool has to serve the rest of the company too. If you like Monday.com and need sprints, compare Linear with monday dev, not with the general product.\n\nPrices per person a month, billed yearly, as of December 2026.",
  winnerReason: "Linear for software teams; Monday.com when other departments share the tool.",
  keyFact: "Linear's free plan has unlimited members and 250 issues; Monday.com's has 2 seats and 3 boards.",
  body: `Key takeaways

- Linear's free plan has unlimited members, 2 teams and 250 issues. Monday.com's free plan has 2 seats and 3 boards.
- Linear Basic is $10 and Business is $16 per person a month billed yearly.
- Monday.com is $9, $12 or $19 a seat billed yearly. monday dev, its product for software teams, is $9, $12 or $20.
- Sprint management and GitHub sync start at monday dev Standard, $12. Linear has cycles, its version of sprints, on every plan.
- Monday.com paid plans start at 3 seats and go up in steps.

## What a team pays each month

| Team size | Linear Basic | monday dev Standard | Linear Business | monday dev Pro |
| --- | --- | --- | --- | --- |
| 3 people | $30 | $36 | $48 | $60 |
| 5 people | $50 | $60 | $80 | $100 |
| 10 people | $100 | $120 | $160 | $200 |
| 15 people | $150 | $180 | $240 | $300 |

*Table: our arithmetic from the yearly-billing prices in December 2026, before tax. monday dev is used because it is Monday.com's product for software teams.*

## How far the free plans go

Linear's 250-issue limit is the one that matters. A team that opens 10 issues a week reaches it in about 6 months. After that you can't create new issues until you upgrade, and every member becomes a paid seat.

Monday.com's free plan is for 2 seats, so it is a trial for most teams.

## What each is built for

| | Linear | Monday.com |
| --- | --- | --- |
| Basic unit | An issue, assigned to a team and a cycle | A row on a board, with columns you choose |
| Sprints | Cycles on every plan | monday dev, from Standard |
| Views across the company | Projects and initiatives | Timeline, Gantt and calendar from Standard |
| Private teams or boards | Business, $16 | Pro, $19 |

*Table: plan features, December 2026.*

## Who should pick which

- **Pick Linear Free if** you are starting a product and want everyone in from day one.
- **Pick Linear Basic if** you have up to 5 teams that all ship software.
- **Pick Monday.com if** marketing, operations or sales need the same tool as engineering.
- **Pick monday dev if** the company already runs on Monday.com and you want sprints beside it.

Need a tracker with a free plan for 10 people and no issue limit? See [Jira vs Monday.com](/compare/jira-vs-monday). For a closer rival to Linear, see [Linear vs Shortcut](/compare/linear-vs-shortcut). For the wider field, see all seven [Monday.com alternatives](/alternatives/monday).`,
  differences: [
    ["Free plan", "Unlimited members, 250 issues, 2 teams", "2 seats, 3 boards"],
    ["Sprints", "Cycles on every plan", "monday dev Standard: $12 a seat"],
    ["Made for", "Product and engineering teams", "Any department"],
  ],
  rows: [
    ["Pricing", "Free plan", "Unlimited members, 250 issues", "2 seats, 3 boards, 3 docs"],
    ["Pricing", "First paid plan (yearly billing)", "Basic: $10 a person a month", "Basic: $9 a seat a month"],
    ["Pricing", "Upper plan (yearly billing)", "Business: $16", "Pro: $19; monday dev Pro: $20"],
    ["Pricing", "Smallest paid purchase", "Billed per active member", "3 seats, then 5, 10, 15"],
    ["Features", "Sprints", "Cycles on every plan", "monday dev, from Standard"],
    ["Limits", "Teams", "2 free; 5 on Basic; unlimited on Business", "Not limited by team"],
  ],
  faqs: [
    [
      "Is Linear free?",
      "Yes, up to 250 issues. Linear's free plan has unlimited members and 2 teams. When you pass 250 issues you can't create new ones until you move to Basic, $10 per person a month billed yearly.",
    ],
    [
      "Is Linear cheaper than Monday.com?",
      "For software teams, yes. Linear Basic is $10 per person a month, and monday dev Standard, the Monday.com plan with sprints and GitHub sync, is $12 a seat. For 10 people that is $100 a month against $120, both billed yearly.",
    ],
    [
      "Can a marketing team use Linear?",
      "It can, but it isn't made for it. Linear is organized around issues, cycles and product projects. A marketing team will find calendars, timelines and custom columns easier in Monday.com.",
    ],
    [
      "What is monday dev?",
      "monday dev is Monday.com's separate product for software teams. It costs $9, $12 or $20 a seat a month billed yearly, from 3 seats. Sprint management with story points and two-way GitHub sync start at the $12 Standard plan.",
    ],
    [
      "Does Linear have a minimum number of seats?",
      "Linear bills for each active member and lists no minimum. Monday.com's paid plans start at 3 seats, then go to 5, 10 and 15, so a team of 4 pays for 5.",
    ],
  ],
  related: [
    ["jira-vs-monday", "Jira vs Monday.com"],
    ["linear-vs-shortcut", "Linear vs Shortcut"],
    ["clickup-vs-monday", "ClickUp vs Monday.com"],
  ],
  sources: [SOURCES.linear, SOURCES.linearBilling, SOURCES.monday, SOURCES.mondayCost, SOURCES.mondayDev],
  metaTitle: "Linear vs Monday.com for Software Teams",
  metaDescription:
    "Linear is free for unlimited members up to 250 issues, then $10. Monday.com keeps sprints in monday dev at $12. Team costs and who should pick which.",
});
