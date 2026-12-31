import type { UxPair } from "./types";

/**
 * Comparisons that show the user experience section, by comparison slug.
 *
 * Review sites: describe the result in words and link to it. G2's terms don't
 * allow its scores to be republished without written permission.
 */
export const UX_PAIRS: Readonly<Record<string, UxPair>> = {
  "jira-vs-monday": {
    summary:
      "Going by their own guides, Monday.com looks quicker to pick up: a board is rows and columns, whatever the work is. Jira asks you to learn its terms first, and gives a software team more structure in return.",
    reviewers: {
      text: "Reviewers on G2 also rate Monday.com higher than Jira for ease of use, setup and administration (November 2026).",
      source: { name: "G2: Jira vs monday", url: "https://www.g2.com/compare/jira-vs-monday-com" },
    },
  },
  "monday-vs-trello": {
    summary:
      "Trello keeps to a board, lists and cards. Monday.com puts more in front of you, because each task is a row with columns for its status, owner and dates. That can take longer to set up, and lets you sort and filter by any of those columns.",
    reviewers: {
      text: "Reviewers on G2 rate the two level for ease of use. Trello is slightly ahead for setup, and Monday.com for administration (December 2026).",
      source: { name: "G2: Trello vs monday", url: "https://www.g2.com/compare/trello-vs-monday-com-monday-com" },
    },
  },
  "clickup-vs-monday": {
    summary:
      "On Monday.com you work in a board and fill in its rows and columns. ClickUp suggests arranging your Spaces and Lists before you bring work in, and puts tasks, docs and chat in one place, so there is more to take in at the start.",
    reviewers: {
      text: "Reviewers on G2 rate Monday.com higher than ClickUp for ease of use, setup and administration (October 2026).",
      source: { name: "G2: ClickUp vs monday", url: "https://www.g2.com/compare/clickup-vs-monday-com" },
    },
  },
  "asana-vs-monday": {
    summary:
      "Both can show the same work in several views. Asana's projects read as tasks under headings, while Monday.com's boards put each item in a row with columns for its details. If your team thinks in to-do lists, Asana will feel closer; if it thinks in tables, Monday.com will.",
    reviewers: {
      text: "Reviewers on G2 rate Monday.com higher than Asana for ease of use and administration, and the two nearly equal for setup (October 2026).",
      source: { name: "G2: Asana vs monday", url: "https://www.g2.com/compare/asana-vs-monday-com" },
    },
  },
  "monday-vs-notion": {
    summary:
      "Monday.com gives you a board to fill in, your own or from a template. Notion starts from a page, blank or from a template, and you shape the structure yourself. That gives you more freedom, and asks more of whoever sets it up.",
    reviewers: {
      text: "Reviewers on G2 rate Monday.com higher than Notion for ease of use and administration, and G2 calls the two level for setup (December 2026).",
      source: { name: "G2: Notion vs monday", url: "https://www.g2.com/compare/notion-vs-monday-com-monday-com" },
    },
  },
  "monday-vs-smartsheet": {
    summary:
      "Both are built on rows and columns. Smartsheet stays close to a spreadsheet, which helps if your team already plans in one. Monday.com leans on colored status columns, so you can read a board at a glance.",
    reviewers: {
      text: "Reviewers on G2 rate Monday.com higher than Smartsheet for ease of use, setup and administration (December 2026).",
      source: { name: "G2: monday vs Smartsheet", url: "https://www.g2.com/compare/monday-com-vs-smartsheet" },
    },
  },
  "linear-vs-monday": {
    summary:
      "Linear is made for product teams: an issue needs little filling in, and most actions can be done from the keyboard. Monday.com's boards work the same way whether they hold tasks, projects or clients, so they also fit teams whose work isn't software.",
    reviewers: {
      text: "Reviewers on G2 rate the two level for ease of use. Linear is ahead for setup, and Monday.com slightly ahead for administration (August 2026).",
      source: { name: "G2: Linear vs monday", url: "https://www.g2.com/compare/linear-vs-monday-com" },
    },
  },
  "asana-vs-clickup": {
    databaseProducts: ["asana", "clickup"],
    summary:
      "In Asana you start with a project, its sections and its tasks. ClickUp puts tasks, docs and chat in one place and offers more kinds of view, but suggests arranging your Spaces and Lists before you bring work in.",
    reviewers: {
      text: "Reviewers on G2 rate Asana higher than ClickUp for setup, and the two nearly level for ease of use and administration (December 2026).",
      source: { name: "G2: Asana vs ClickUp", url: "https://www.g2.com/compare/asana-vs-clickup" },
    },
  },
  "clickup-vs-notion": {
    databaseProducts: ["notion", "clickup"],
    summary:
      "ClickUp starts with tasks: Lists come with a list and a board view from the first day. Notion starts from a page, and you add a database when you want to track work. Choose by what your team uses most, task lists or documents.",
    reviewers: {
      text: "Reviewers on G2 rate the two nearly level. ClickUp is slightly ahead for ease of use and administration, and Notion for setup (December 2026).",
      source: { name: "G2: ClickUp vs Notion", url: "https://www.g2.com/compare/clickup-vs-notion" },
    },
  },
  "clickup-vs-trello": {
    databaseProducts: ["clickup", "trello"],
    summary:
      "Trello keeps to a board, lists and cards. ClickUp has a board too, inside a larger set of Spaces, Lists, docs and chat, so there is more to arrange and learn at the start.",
    reviewers: {
      text: "Reviewers on G2 rate Trello higher than ClickUp for ease of use, setup and administration (December 2026).",
      source: { name: "G2: ClickUp vs Trello", url: "https://www.g2.com/compare/clickup-vs-trello" },
    },
  },
  "notion-vs-smartsheet": {
    databaseProducts: ["notion", "smartsheet"],
    summary:
      "Notion is a set of pages that can hold tables. Smartsheet is a grid first, and its other views are drawn from that grid. If your team writes and plans in the same place, Notion is the closer fit; if it already plans in spreadsheets, Smartsheet is.",
    reviewers: {
      text: "Reviewers on G2 rate the two nearly level for ease of use, setup and administration (December 2026).",
      source: { name: "G2: Notion vs Smartsheet", url: "https://www.g2.com/compare/notion-vs-smartsheet" },
    },
  },
  "slack-vs-microsoft-teams": {
    databaseProducts: ["slack", "microsoft-teams"],
    summary:
      "Slack is mostly about messages: channels, direct messages and threads, with calls you start from a conversation. Microsoft Teams adds scheduled meetings and a calendar to the same app, so there is more to find your way around, and more of the work happens in one place.",
    reviewers: {
      text: "Reviewers on G2 rate Slack higher than Microsoft Teams for ease of use and administration, and slightly higher for setup (December 2026).",
      source: { name: "G2: Microsoft Teams vs Slack", url: "https://www.g2.com/compare/microsoft-teams-vs-slack" },
    },
  },
  "zoom-vs-microsoft-teams": {
    databaseProducts: ["zoom", "microsoft-teams"],
    summary:
      "Both can call and chat, so the difference is what comes first. Zoom is built around the meeting, with chat and calendar in tabs outside it. Microsoft Teams is built around your chats and channels, and meetings are one part of it. Go by what fills your team's day, calls or messages.",
    reviewers: {
      text: "Reviewers on G2 rate Zoom Workplace higher than Microsoft Teams for ease of use and administration, and the two level for setup (December 2026).",
      source: { name: "G2: Microsoft Teams vs Zoom Workplace", url: "https://www.g2.com/compare/microsoft-teams-vs-zoom-workplace" },
    },
  },
  "mattermost-vs-slack": {
    databaseProducts: ["mattermost-licensing", "slack"],
    summary:
      "Day to day the two work alike: channels, direct messages and threads. The difference comes earlier. With Slack you sign up and start, while Mattermost is usually installed on your organization's own server first.",
    reviewers: {
      text: "Reviewers on G2 rate Slack easier to use, set up and administer, and say Mattermost can take more effort when you host it yourself (November 2026).",
      source: { name: "G2: Mattermost vs Slack", url: "https://www.g2.com/compare/mattermost-vs-slack" },
    },
  },
  "google-meet-vs-microsoft-teams": {
    databaseProducts: ["google-meet", "microsoft-teams"],
    summary:
      "Google Meet does one thing, meetings, and on a computer they open in the browser. Microsoft Teams puts meetings beside chats, channels and a calendar. If you only need calls, Meet has less to learn; if you want your team's messages in the same app, that is what Teams is for.",
  },
  "discord-vs-microsoft-teams": {
    databaseProducts: ["discord", "microsoft-teams"],
    summary:
      "On Discord you click a voice channel and you are talking, with no meeting to set up. Microsoft Teams is arranged around work: teams, scheduled meetings and a calendar. Discord suits communities and informal groups; Teams suits a company that plans its calls.",
  },
  "mattermost-vs-microsoft-teams": {
    databaseProducts: ["mattermost-focus", "microsoft-teams"],
    summary:
      "Mattermost centers on channels and threads, and usually runs on your organization's own server, so someone has to install it first. Microsoft Teams has no server to run, and adds scheduled meetings and a calendar.",
    reviewers: {
      text: "Reviewers on G2 rate the two almost level for ease of use, and Microsoft Teams easier to set up and administer (December 2026).",
      source: { name: "G2: Mattermost vs Microsoft Teams", url: "https://www.g2.com/compare/mattermost-vs-microsoft-teams" },
    },
  },
  "discord-vs-telegram": {
    databaseProducts: ["discord", "telegram"],
    summary:
      "Telegram is one list of chats: open the app, pick a chat, write. Discord is built from servers, each with its own text and voice channels, so there is more to learn and more room to keep a big community's topics apart.",
  },
  "canva-vs-photoshop": {
    databaseProducts: ["canva", "photoshop"],
    summary:
      "Canva hands you a finished template and you change it. Photoshop opens on an empty canvas or your own photo, and expects you to learn layers and tools first. If you want a post or flyer today, Canva is the easier start; if you need close control over one picture, the time spent on Photoshop pays back.",
    reviewers: {
      text: "Reviewers on G2 rate Canva higher than Photoshop for ease of use, setup and administration (December 2026).",
      source: { name: "G2: Adobe Photoshop vs Canva", url: "https://www.g2.com/compare/adobe-photoshop-vs-canva" },
    },
  },
  "figma-vs-sketch": {
    databaseProducts: ["figma", "sketch"],
    summary:
      "The two work much alike: a large canvas, layers on the left, settings on the right. The difference is where. Figma opens in a web browser on any computer, while designing in Sketch needs its Mac app.",
    reviewers: {
      text: "Reviewers on G2 rate Figma slightly higher than Sketch for ease of use, the two about level for setup, and Sketch higher for administration (December 2026).",
      source: { name: "G2: Figma vs Sketch", url: "https://www.g2.com/compare/figma-vs-sketch" },
    },
  },
  "canva-vs-figma": {
    databaseProducts: ["canva", "figma"],
    summary:
      "Canva is quicker for a one-off design, because you start from a template. Figma asks you to learn frames and components first, and that work helps you later, when many screens have to stay alike.",
    reviewers: {
      text: "Reviewers on G2 rate Canva higher than Figma for ease of use, setup and administration (December 2026).",
      source: { name: "G2: Figma vs Canva", url: "https://www.g2.com/compare/figma-vs-canva" },
    },
  },
  "figma-vs-photoshop": {
    databaseProducts: ["figma", "adobe-photoshop-2026"],
    summary:
      "Figma is laid out for designing many screens on one canvas, in a browser if you like. Photoshop is laid out for working on one picture, layer by layer. Go by what you make, screens or pictures.",
  },
  "adobe-express-vs-sketch": {
    databaseProducts: ["adobe-express", "sketch"],
    summary:
      "In Adobe Express you pick a template and change it, on the web or on a phone. Sketch starts from an empty canvas and needs a Mac, and gives you frames and reusable components for app and website screens.",
  },
  "penpot-vs-sketch": {
    databaseProducts: ["penpot", "sketch"],
    summary:
      "Penpot is the easier one to try: it opens in a browser and is free for a team of up to eight. Sketch has to be installed on a Mac, and designing in it is paid after 30 days.",
  },
  "kdenlive-vs-shotcut": {
    summary:
      "The two start much alike: each asks for a folder, and each can work out the video settings from your first clip. Kdenlive shows the original clip and your edit in two previews side by side, while Shotcut is built from panels that you switch on as you need them.",
  },
  "kdenlive-vs-davinci-resolve": {
    summary:
      "Kdenlive keeps the whole job in one window. DaVinci Resolve spreads it over eight pages, one for each kind of work, so there is more to find your way around and more room for color, effects and sound.",
  },
  "lucidchart-vs-miro": {
    databaseProducts: ["lucidchart-documentation", "miro"],
    summary:
      "Miro is easier to start with for notes and workshops, because you add things to an open board. Lucidchart is easier for flowcharts and other diagrams, because its shapes and connecting lines are made for that.",
    reviewers: {
      text: "Reviewers on G2 compare the whole Lucid suite with Miro. They rate the two level for ease of use, about level for setup, and Lucid higher for administration (December 2026).",
      source: { name: "G2: Lucid vs Miro", url: "https://www.g2.com/compare/lucidchart-vs-miro" },
    },
  },
};
