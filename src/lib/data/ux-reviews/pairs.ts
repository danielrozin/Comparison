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
      text: "Reviewers on G2 rate Zoom Workplace higher than Microsoft Teams for ease of use and administration, and rate the two the same for setup (December 2026).",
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
  "webflow-vs-squarespace": {
    databaseProducts: ["webflow", "squarespace"],
    summary:
      "Squarespace is the easier start: you pick a design, add sections and drag blocks around a grid. Webflow asks you to learn ideas from web code, such as classes, flexbox and grid, and gives a designer more control in return.",
    reviewers: {
      text: "Reviewers on G2 rate Squarespace higher than Webflow for ease of use and setup, and the two nearly level for administration (October 2026).",
      source: { name: "G2: Squarespace vs Webflow", url: "https://www.g2.com/compare/squarespace-vs-webflow" },
    },
  },
  "squarespace-vs-wix": {
    summary:
      "Both build a page from sections that you fill by dragging things in. Wix can start you off with an AI assistant that asks questions and has a free plan, while Squarespace has one set of features for every design and a 14-day trial.",
    reviewers: {
      text: "Reviewers on G2 rate Wix slightly higher for ease of use, the same for setup, and Squarespace slightly higher for administration (December 2026).",
      source: { name: "G2: Squarespace vs Wix", url: "https://www.g2.com/compare/squarespace-vs-wix" },
    },
  },
  "framer-vs-wix": {
    databaseProducts: ["framer", "wix"],
    summary:
      "Wix will feel easier if you have never designed a page: its assistant can build a first version, and you change it by clicking and dragging. Framer will feel familiar if you know design tools, with an open canvas, layers on the left and settings on the right.",
    reviewers: {
      text: "Reviewers on G2 rate Wix slightly higher for ease of use, the same for setup, and Framer slightly higher for administration (November 2026).",
      source: { name: "G2: Framer vs Wix", url: "https://www.g2.com/compare/framer-vs-wix" },
    },
  },
  "webflow-vs-wix": {
    databaseProducts: ["webflow", "wix"],
    summary:
      "Wix is the easier start for someone who has never built a site, because its assistant can make a first version to change. Webflow suits people who know, or want to learn, how web pages are built, and it needs a computer with a mouse and a wide screen.",
    reviewers: {
      text: "Reviewers on G2 rate Wix higher than Webflow for ease of use, slightly higher for setup, and the two level for administration (November 2026).",
      source: { name: "G2: Webflow vs Wix", url: "https://www.g2.com/compare/webflow-vs-wix" },
    },
  },
  "wordpress-vs-wix": {
    databaseProducts: ["wordpress", "wix"],
    summary:
      "Wix is the quicker start: an AI assistant can build a first version, and there is no host to choose. WordPress asks you to pick a host, a theme and plugins, and lets you change more in return.",
    reviewers: {
      text: "Reviewers on G2 rate Wix higher than WordPress.org for ease of use, setup and administration (November 2026).",
      source: { name: "G2: Wix vs WordPress.org", url: "https://www.g2.com/compare/wix-vs-wordpress-org" },
    },
  },
  "shopify-vs-wordpress": {
    databaseProducts: ["shopify", "wordpress"],
    summary:
      "Shopify starts with the shop: add a product, choose a theme and connect a domain. WordPress starts with a website, and the shop comes from a plugin that you add and look after.",
    reviewers: {
      text: "Reviewers on G2 rate Shopify slightly higher than WordPress.org for ease of use, setup and administration (December 2026).",
      source: { name: "G2: Shopify vs WordPress.org", url: "https://www.g2.com/compare/shopify-vs-wordpress-org" },
    },
  },
  "shopify-vs-woocommerce": {
    summary:
      "Shopify keeps orders, products and customers in one sidebar, with no server to set up. WooCommerce puts the shop inside WordPress, which feels familiar if you already use it and is more to learn if you don't.",
    reviewers: {
      text: "Reviewers on G2 rate Shopify slightly higher than WooCommerce for ease of use, setup and administration (December 2026).",
      source: { name: "G2: Shopify vs WooCommerce", url: "https://www.g2.com/compare/shopify-vs-woocommerce" },
    },
  },
  "prestashop-vs-woocommerce": {
    databaseProducts: ["prestashop", "woocommerce"],
    summary:
      "WooCommerce is a plugin you add to a WordPress site, with a wizard to guide you. PrestaShop is separate software, and its free version needs a database, a file upload and an installer before you see the shop.",
    reviewers: {
      text: "Reviewers on G2 rate WooCommerce higher than PrestaShop for ease of use and administration, and slightly higher for setup (December 2026).",
      source: { name: "G2: PrestaShop vs WooCommerce", url: "https://www.g2.com/compare/prestashop-vs-woocommerce" },
    },
  },
  "amazon-vs-shopify": {
    databaseProducts: ["amazon", "shopify"],
    summary:
      "On Amazon you add offers to Amazon's own product pages, and run your sales from Seller Central. On Shopify you build your own store, and you decide how it looks.",
  },
  "hostinger-vs-wix": {
    summary:
      "Both can build a first version with AI. Hostinger asks you to choose between chatting and dragging, while Wix's assistant builds the site and you then edit it on the page.",
  },
  "hostinger-vs-squarespace": {
    summary:
      "Hostinger lets you build by chatting or by dragging things around a page. In Squarespace you start from a ready-made design, or one its AI makes, then add sections and drag blocks around a grid.",
  },
  "hostinger-vs-shopify": {
    summary:
      "Hostinger's builder starts from the website, and the store is one of its tools. Shopify starts from products and orders, so it suits people whose main job is selling.",
  },
  "hostinger-vs-lovable": {
    summary:
      "In Lovable you build by chatting and watching the app change. Hostinger offers that too, plus a mode where you drag things around a page yourself.",
  },
  "base44-vs-lovable": {
    summary:
      "Both put a chat on the left and your app on the right. Base44 adds a mode that only plans and lets you click text and colors to change them. Lovable gives you tabs for the code and files.",
  },
  "chatgpt-vs-gemini": {
    databaseProducts: ["chatgpt-gpt-5-2", "gemini-3-0-pro"],
    summary:
      "Both start with a question in a text box, and both let you pick a stronger model or setting when you need it. ChatGPT groups related chats and files into projects, while Gemini opens its source links in a panel beside the answer.",
    reviewers: {
      text: "Reviewers on G2 rate ChatGPT slightly higher than Gemini for ease of use, setup and administration (December 2026).",
      source: { name: "G2: ChatGPT vs Google Gemini", url: "https://www.g2.com/compare/chatgpt-vs-google-gemini" },
    },
  },
  "chatgpt-vs-copilot": {
    databaseProducts: ["chatgpt", "microsoft-copilot"],
    summary:
      "ChatGPT is one place to chat, with projects that keep related chats and files together. It has an add-in for Word, Excel and PowerPoint that you install. Copilot has Chat, and on some plans Cowork for longer jobs. With a Microsoft 365 plan for individuals, or a paid Copilot plan at work, it is built into Word, Excel, PowerPoint and Outlook, so it will feel closer if you already work there.",
  },
  "claude-vs-perplexity": {
    databaseProducts: ["claude-by-anthropic", "perplexity-ai"],
    summary:
      "Perplexity works like a search page: you ask, and each answer comes with numbered links to its sources. Claude is a chat that opens longer results in a window beside it, so there is a little more to learn if you mainly want to look things up.",
    reviewers: {
      text: "Reviewers on G2 rate Claude slightly higher than Perplexity for ease of use and higher for administration, and rate the two the same for setup (December 2026).",
      source: { name: "G2: Claude vs Perplexity", url: "https://www.g2.com/compare/claude-vs-perplexity" },
    },
  },
  "elevenlabs-vs-murf": {
    databaseProducts: ["elevenlabs-cloning", "murf"],
    summary:
      "ElevenLabs starts from one text box and a voice, with a separate Studio for longer projects. Murf opens as an editor with the script in paragraphs and a timeline below, which is closer to how a video voiceover is put together.",
    reviewers: {
      text: "Reviewers on G2 rate Murf higher than ElevenLabs for ease of use, setup and administration (November 2026).",
      source: { name: "G2: ElevenLabs vs Murf AI", url: "https://www.g2.com/compare/elevenlabsio-vs-murf-ai" },
    },
  },
  "cursor-vs-copilot": {
    databaseProducts: ["cursor", "github-copilot"],
    summary:
      "GitHub Copilot is added to the editor you already use, so there is less to change at the start. Cursor, now Grok Build, is mainly an editor of its own, which will feel familiar if you know VS Code, and adds a separate window for running AI agents.",
    reviewers: {
      text: "Reviewers on G2 rate GitHub Copilot slightly higher than Cursor (listed there as Grok Build) for ease of use and higher for administration, and rate the two the same for setup (December 2026).",
      source: { name: "G2: GitHub Copilot vs Grok Build, formerly Cursor", url: "https://www.g2.com/compare/github-copilot-vs-grok-build-formerly-cursor" },
    },
  },
  "cursor-vs-claude-code": {
    databaseProducts: ["cursor", "claude-code"],
    summary:
      "Cursor, now Grok Build, will feel familiar if you know VS Code, and you can write code yourself or hand tasks to agents. Claude Code is a conversation in the terminal, so it is easier if you are used to one, though there is also a desktop app and an extension for VS Code.",
  },
  "claude-vs-cursor": {
    databaseProducts: ["claude", "cursor"],
    summary:
      "Claude is a chat where you ask in plain words, so it needs no technical background. Cursor, now Grok Build, is a code editor, and suits people who already work with code.",
  },
  "cursor-vs-jetbrains": {
    databaseProducts: ["cursor", "jetbrains-ides"],
    summary:
      "Cursor, now Grok Build, is one editor for many languages, and familiar if you know VS Code. A JetBrains IDE is made for one main language and has more panels and commands to learn, with refactoring built in.",
  },
  "microsoft-planner-vs-project": {
    databaseProducts: ["microsoft-planner", "microsoft-project"],
    summary:
      "Planner is easier to start with: tasks sit in columns on a board, in the browser or in Teams. Project asks you to link tasks and set how long they take first, and gives whoever runs the schedule more control over dates and costs.",
    reviewers: {
      text: "Reviewers on G2 rate Planner higher than Microsoft Project for ease of use, setup and administration (November 2026).",
      source: { name: "G2: Microsoft Planner vs Microsoft Project & Portfolio Management", url: "https://www.g2.com/compare/microsoft-planner-vs-microsoft-microsoft-project-portfolio-management" },
    },
  },
  "google-workspace-vs-notion": {
    databaseProducts: ["google-workspace-collaboration", "notion"],
    summary:
      "Google Workspace is a set of familiar apps, each with one job, so there is little to design. Notion starts as a blank page: you shape the wiki and databases yourself, which takes longer and fits your team more closely.",
    reviewers: {
      text: "Reviewers on G2 rate Google Workspace higher than Notion for ease of use, setup and administration (August 2026).",
      source: { name: "G2: Google Workspace vs Notion", url: "https://www.g2.com/compare/google-workspace-vs-notion" },
    },
  },
  "coda-vs-google-docs": {
    databaseProducts: ["google-docs-collaboration", "coda"],
    summary:
      "Google Docs will feel familiar to anyone who has used a word processor. Coda, now called Superhuman Docs, also starts as a page, but its tables, views and formulas take longer to learn.",
  },
  "coda-vs-quip": {
    databaseProducts: ["coda", "quip"],
    summary:
      "Quip has fewer ideas to learn, but it is closed to new customers and is being retired. Coda, now called Superhuman Docs, takes longer to learn because of its tables and formulas, and it is the one you can still sign up for.",
  },
  "confluence-vs-obsidian": {
    databaseProducts: ["confluence", "obsidian"],
    summary:
      "Obsidian is the simpler start for one person: you pick a folder and write, with Markdown and links to learn. Confluence asks a team to set up spaces, invite people and publish pages, and in return everyone can edit the same page together.",
    reviewers: {
      text: "Reviewers on G2 rate Obsidian higher than Confluence for ease of use and setup, going by only a few answers about Obsidian (December 2026).",
      source: { name: "G2: Confluence vs Obsidian", url: "https://www.g2.com/compare/confluence-vs-obsidian" },
    },
  },
  "notion-vs-obsidian": {
    summary:
      "Obsidian gives you plain notes in a folder, with links between them to learn first. Notion starts as a blank page too, but its databases take longer to learn and suit people who want tables, dates and projects next to their notes.",
    reviewers: {
      text: "Reviewers on G2 rate Obsidian higher than Notion for ease of use and setup, going by only a few answers about Obsidian (October 2026).",
      source: { name: "G2: Notion vs Obsidian", url: "https://www.g2.com/compare/notion-vs-obsidian" },
    },
  },
  "microsoft-to-do-vs-todoist": {
    summary:
      "Microsoft To Do has less to learn: lists, tasks, steps and a My Day list that starts empty each day, but its apps retire on June 30, 2027. Todoist adds projects, sections, labels and filters, which you can leave alone at first and simply type tasks with their dates.",
    reviewers: {
      text: "Reviewers on G2 rate Microsoft To Do higher than Todoist for setup, and the two about level for ease of use and administration (December 2026).",
      source: { name: "G2: Microsoft To Do vs Todoist", url: "https://www.g2.com/compare/microsoft-to-do-vs-todoist" },
    },
  },
  "airtable-vs-clickup": {
    databaseProducts: ["airtable-power", "clickup"],
    summary:
      "Airtable opens as a grid you fill in, and gets harder when you link tables. ClickUp gives you task lists and boards from the start, but asks you to arrange Spaces and Lists first.",
    reviewers: {
      text: "Reviewers on G2 rate Airtable slightly higher than ClickUp for ease of use, setup and administration (October 2026).",
      source: { name: "G2: Airtable vs ClickUp", url: "https://www.g2.com/compare/airtable-vs-clickup" },
    },
  },
  "airtable-vs-monday": {
    databaseProducts: ["airtable-workflows", "monday-com"],
    summary:
      "Both start as rows and columns. Monday.com stays with one idea, the board, while Airtable lets you link tables, which gives more freedom and takes more planning.",
    reviewers: {
      text: "Reviewers on G2 rate Monday.com higher than Airtable for ease of use, setup and administration (November 2026).",
      source: { name: "G2: Airtable vs Monday.com", url: "https://www.g2.com/compare/airtable-vs-monday-com-monday-com" },
    },
  },
  "azure-devops-vs-jira": {
    databaseProducts: ["azure-devops", "jira"],
    summary:
      "Jira is about planning alone, and has phone apps. Azure DevOps has five sections to find your way around, which pays off if your code and builds live there too.",
    reviewers: {
      text: "G2 compares Jira only with Azure Boards, the planning part of Azure DevOps. Reviewers rate Azure Boards higher for ease of use, setup and administration (December 2026).",
      source: { name: "G2: Azure Boards vs Jira", url: "https://www.g2.com/compare/azure-boards-vs-jira" },
    },
  },
  "basecamp-vs-notion": {
    databaseProducts: ["basecamp", "notion"],
    summary:
      "In Basecamp you add ready-made tools to a project. Notion starts from a page and you build the setup yourself, which gives more freedom and takes more time.",
    reviewers: {
      text: "Reviewers on G2 rate Basecamp higher than Notion for ease of use, setup and administration (October 2026).",
      source: { name: "G2: Basecamp vs Notion", url: "https://www.g2.com/compare/basecamp-vs-notion" },
    },
  },
  "linear-vs-shortcut": {
    databaseProducts: ["linear", "shortcut"],
    summary:
      "Both are made for software teams and open a command bar with Cmd or Ctrl K. Linear also has phone apps, while Shortcut runs in the phone's browser.",
    reviewers: {
      text: "Reviewers on G2 rate Linear higher than Shortcut for ease of use, the two nearly level for setup, and Shortcut higher for administration (November 2026).",
      source: { name: "G2: Linear vs Shortcut", url: "https://www.g2.com/compare/linear-vs-shortcut" },
    },
  },
  "monday-vs-zoho": {
    databaseProducts: ["monday-com", "zoho-projects"],
    summary:
      "Monday.com asks you to learn one thing, a board with rows and columns. Zoho Projects follows classic planning with phases, task lists and Gantt charts, which suits people who have planned projects that way before.",
    reviewers: {
      text: "Reviewers on G2 rate Monday.com higher than Zoho Projects for ease of use, setup and administration (December 2026).",
      source: { name: "G2: Zoho Projects vs Monday.com", url: "https://www.g2.com/compare/zoho-projects-vs-monday-com" },
    },
  },
  "brave-vs-duckduckgo": {
    databaseProducts: ["brave-browser", "duckduckgo-search-engine"],
    summary:
      "DuckDuckGo asks less of you: its search works in the browser you have, and its own browser has few settings and one button that clears your tracks. Brave feels like Chrome with the ad blocker already on. There is more to explore, and more that you can simply ignore.",
  },
  "chrome-vs-firefox": {
    databaseProducts: ["google-chrome", "mozilla-firefox"],
    summary:
      "Both work much the same way, with tabs on top or down the side. Chrome is easier to carry between devices if you already have a Google Account. Firefox gives you a sidebar to arrange and blocks trackers from the start, but neither takes extensions on an iPhone.",
    reviewers: {
      text: "G2 lists Chrome as Chrome Enterprise. Its reviewers rate it higher than Firefox for ease of use, and slightly higher for setup and administration (December 2026).",
      source: { name: "G2: Chrome Enterprise vs Mozilla Firefox", url: "https://www.g2.com/compare/chrome-vs-mozilla-firefox" },
    },
  },
  "firefox-vs-safari": {
    databaseProducts: ["firefox", "safari"],
    summary:
      "Safari is ready on every Apple device, and your tabs follow you through iCloud. Firefox has to be installed and needs its own account to sync, but works the same way on Windows, Linux and Android. On an iPhone, Safari takes extensions and Firefox doesn't.",
    reviewers: {
      text: "Reviewers on G2 rate Firefox higher than Safari for ease of use and administration, and slightly higher for setup (December 2026).",
      source: { name: "G2: Safari vs Firefox", url: "https://www.g2.com/compare/apple-safari-vs-mozilla-firefox" },
    },
  },
  "edge-vs-safari": {
    summary:
      "On Apple devices Safari needs no setup, and iCloud keeps your tabs and bookmarks the same on iPhone and Mac. Edge has to be installed there, but feels the same on Windows and Android, and Copilot gives you more to learn. Both can show tabs down the side on a Mac.",
    reviewers: {
      text: "Reviewers on G2 rate Microsoft Edge higher than Safari for ease of use and administration, and slightly higher for setup (December 2026).",
      source: { name: "G2: Safari vs Microsoft Edge", url: "https://www.g2.com/compare/apple-safari-vs-microsoft-edge" },
    },
  },
  "outlook-vs-gmail": {
    summary:
      "Outlook shows folders, messages and the open email side by side, close to a classic mail program. Gmail opens as one list that is sorted into tabs for you, and asks you to get used to labels in place of folders.",
    reviewers: {
      text: "G2 has no page for the free versions. It compares Outlook with Google Workspace, the paid suite with Gmail in it: reviewers rate Google Workspace higher for ease of use and administration, and the two about level for setup (December 2026).",
      source: { name: "G2: Google Workspace vs Microsoft Outlook", url: "https://www.g2.com/compare/google-workspace-vs-microsoft-outlook" },
    },
  },
  "proton-mail-vs-gmail": {
    summary:
      "Gmail sorts new mail into tabs by itself, so there is little to set up. Proton Mail works like an ordinary mailbox with folders and labels, but its free plan allows three of each, and its phone apps don't support screen readers yet.",
    reviewers: {
      text: "G2 compares the business versions only. Reviewers rate Google Workspace slightly higher than Proton Mail for Business for ease of use and setup, and Proton slightly higher for administration, going by far fewer answers (August 2026).",
      source: { name: "G2: Google Workspace vs Proton Mail for Business", url: "https://www.g2.com/compare/google-workspace-vs-proton-mail-for-business" },
    },
  },
  "fastmail-vs-proton-mail": {
    summary:
      "Both read like ordinary mail programs and work without a connection on a phone. Fastmail has calendar, contacts, files and notes one menu away. Proton Mail has one more thing to learn: when a message is end-to-end encrypted and when you have to add a password.",
  },
  "google-workspace-vs-hostinger-email": {
    summary:
      "Hostinger Email is the simpler of the two: one mailbox and a calendar, connected with one button if your domain uses Hostinger's nameservers. Google Workspace asks for more at the start and gives you a set of apps to find your way around.",
  },
  "zoho-mail-vs-google-workspace": {
    summary:
      "Both ask you to prove that you own your domain and change its mail settings first. Google Workspace will feel familiar if you have used Gmail. Zoho Mail puts more on one screen, with app icons, folders, tags, Streams and tabs to get used to.",
    reviewers: {
      text: "Reviewers on G2 rate Google Workspace higher than Zoho Mail for ease of use, setup and administration (August 2026).",
      source: { name: "G2: Google Workspace vs Zoho Mail", url: "https://www.g2.com/compare/google-workspace-vs-zoho-mail" },
    },
  },
  "google-workspace-vs-microsoft-365": {
    summary:
      "Both are sets of separate apps, so the one your team already knows is the easier one. Google Workspace runs in the browser. Microsoft 365 also has programs to install from Business Standard up, which gives you more to set up and more ways to open a file.",
    reviewers: {
      text: "Reviewers on G2 rate Google Workspace higher than Microsoft 365 for ease of use, setup and administration (August 2026).",
      source: { name: "G2: Google Workspace vs Microsoft 365", url: "https://www.g2.com/compare/google-workspace-vs-microsoft365" },
    },
  },
  "dropbox-vs-onedrive": {
    databaseProducts: ["dropbox", "microsoft-onedrive"],
    summary:
      "On Windows 11, OneDrive asks for less at the start: it is already installed, and you only sign in. Dropbox is an app you add, and then works much the same way on Windows, on a Mac and on some versions of Linux. In both, the thing to learn is which files are on your computer and which are only online.",
    reviewers: {
      text: "Reviewers on G2 rate Dropbox higher than OneDrive for Business for ease of use, setup and administration (December 2026).",
      source: { name: "G2: Dropbox vs OneDrive for Business", url: "https://www.g2.com/compare/dropbox-vs-microsoft-onedrive-for-business" },
    },
  },
  "dropbox-vs-pcloud": {
    databaseProducts: ["dropbox", "pcloud"],
    summary:
      "Dropbox has one folder that stays in sync, where files can also be online-only. pCloud has three parts: a virtual drive for files that stay online, Sync for folders you also want on the computer, and a paid Crypto folder for private files. That gives more choice, and more to learn at the start.",
  },
  "nextcloud-vs-opencloud": {
    summary:
      "Both need someone to run a server. For the people who use it, OpenCloud keeps to files and shared Spaces, so there is less to find your way around. Nextcloud opens on a Dashboard and can hold more apps, such as a calendar, contacts and mail.",
  },
  "microsoft-word-vs-libreoffice": {
    summary:
      "If you know one word processor, you will find your way in the other. Word groups its buttons in tabs, runs in a browser and on phones, and lets several people write at once. Writer has menus and rows of buttons, and is made for a computer, with no full phone version.",
    reviewers: {
      text: "Reviewers on G2 rate Microsoft Word higher than LibreOffice Writer for ease of use and setup. G2 has too few answers to compare them on administration (December 2026).",
      source: { name: "G2: LibreOffice Writer vs Microsoft Word", url: "https://www.g2.com/compare/libreoffice-writer-vs-microsoft-word" },
    },
  },
  "linux-vs-windows": {
    databaseProducts: ["linux", "windows-ecosystem"],
    summary:
      "Windows 11 guides you through its setup and puts apps, files and settings in one Start menu. Ubuntu, the Linux version described here, lets you try it from a USB stick first, but asks you to install it yourself and get used to new names.",
    reviewers: {
      text: "Reviewers on G2 rate Windows 11 higher than Ubuntu for ease of use and administration, and slightly higher for setup (December 2026).",
      source: { name: "G2: Ubuntu vs Windows 11", url: "https://www.g2.com/compare/ubuntu-vs-windows-11" },
    },
  },
  "android-vs-grapheneos": {
    databaseProducts: ["android-worldwide", "grapheneos"],
    summary:
      "Android is ready when you turn the phone on. GrapheneOS has to be installed first, which wipes the phone, and then leaves more choices to you: whether to add Google Play, and which apps may use the network. Getting around the screen is the same on both.",
  },
  "android-vs-lineageos": {
    summary:
      "Android comes with the phone, so you sign in and copy your data. With LineageOS you follow a guide for your exact model, reset the phone and decide about Google's apps before the first start. After that it is Android again, with fewer extras.",
  },
  "apple-maps-vs-waze": {
    databaseProducts: ["apple-maps-watch", "waze-hazards"],
    summary:
      "Both start the same way: search for a place and follow the directions. Waze is for driving only, and asks you to sign up or continue as a guest and to learn its Report button. Apple Maps needs no sign-in, but has more to choose from, with walking, cycling and transit as well as driving.",
  },
  "chrome-vs-edge": {
    summary:
      "The two will feel alike, because they are built on the same base and both let you move your tabs to the side. The difference is what sits around the page: Google's account and Gemini in Chrome, Copilot and Workspaces in Edge. Whichever account you already use will be the easier start.",
    reviewers: {
      text: "Reviewers on G2 rate Chrome, listed there as Chrome Enterprise, higher than Edge for ease of use. They rate Edge higher for administration and slightly higher for setup (December 2026).",
      source: { name: "G2: Chrome Enterprise vs Microsoft Edge", url: "https://www.g2.com/compare/chrome-vs-microsoft-edge" },
    },
  },
  "adobe-xd-vs-figma": {
    databaseProducts: ["adobe-xd", "figma"],
    summary:
      "Adobe XD splits the work into three tabs, for drawing screens, linking them and sharing them, and has to be installed. Figma keeps the work on one canvas and opens in a web browser. Learning Figma pays off for longer, because XD gets no new features.",
    reviewers: {
      text: "Reviewers on G2 rate Figma slightly higher than Adobe XD for ease of use, setup and administration (December 2026).",
      source: { name: "G2: Adobe XD vs Figma", url: "https://www.g2.com/compare/adobe-xd-vs-figma" },
    },
  },
  "adobe-xd-vs-framer": {
    databaseProducts: ["adobe-xd", "framer"],
    summary:
      "In Adobe XD you draw screens, link them and share a prototype. In Framer you also need to learn stacks and breakpoints, because what you design is a real website that has to fit every screen size.",
    reviewers: {
      text: "Reviewers on G2 rate Adobe XD slightly higher for ease of use, and Framer slightly higher for setup and higher for administration (December 2026).",
      source: { name: "G2: Adobe XD vs Framer", url: "https://www.g2.com/compare/adobe-xd-vs-framer" },
    },
  },
  "dall-e-vs-midjourney": {
    databaseProducts: ["dall-e-3", "midjourney"],
    summary:
      "ChatGPT Images is the easier start: you describe a picture and ask for changes in the same chat, also on the free plan. Midjourney shows four pictures at a time and has a menu of settings, so there is more to learn and more to control.",
  },
};
