import type { UxProfile } from "./types";

/**
 * Slack's media kit offers screenshots, but its brand terms set conditions: only
 * instructive, educational or illustrative use, no changes except resizing, and
 * Slack can ask for them to come down (read 30 December 2026). So this uses our
 * own drawing plus Slack's own video.
 *
 * Its pages differ on whether a free plan huddle can start in a channel or only
 * in a direct message, so the daily note gives just the two person limit.
 */
export const SLACK_UX: UxProfile = {
  slug: "slack",
  name: "Slack",
  feel: "Quick and conversational: you move between channels and direct messages in a sidebar, and replies can sit in threads.",
  media: {
    kind: "drawing-video",
    drawing: "chat-channels",
    youtubeId: "FTuOS8E1LZk",
    videoTitle: "How to use Slack | Your quick start guide | Slack 101",
    alt: "Simple drawing of a chat window with channels and direct messages listed on the left and a conversation on the right",
    caption: "Our drawing of the layout. Press play for the real screen in Slack's own quick start video from September 2023.",
    credit: { name: "Video: Slack on YouTube", url: "https://www.youtube.com/watch?v=FTuOS8E1LZk" },
  },
  notes: {
    setup: {
      text: "Enter your email address, confirm it, and create a workspace. Then you add channels and invite people. You can start channels from a template.",
      sources: ["createWorkspace", "creators"],
    },
    learning: {
      text: "Channels are shared spaces for messages and files. Direct messages are for one person or a small group. A thread keeps the replies to one message together.",
      sources: ["quickStart", "threads"],
    },
    daily: {
      text: "Your channels and direct messages are in the sidebar, and you can start a live call, called a huddle, from a conversation. On the free plan you can see the last 90 days of messages, anything over a year old is deleted, and a huddle holds two people.",
      sources: ["sidebar", "huddles", "freeLimits"],
    },
    phone: {
      text: "iPhone and Android. You can send and schedule messages, reply in threads and join huddles with video. You choose which items, such as Threads and Drafts, sit at the top of the Home tab.",
      sources: ["createWorkspace", "messages", "threads", "huddles", "customizeMobile"],
    },
    accessibility: {
      text: "We found no public accessibility report for Slack itself. Its help covers NVDA, JAWS and VoiceOver, and advises screen reader users to choose the desktop app over a browser. The phone apps have a high contrast mode.",
      sources: ["reports", "screenReader", "accessibilityChangelog"],
    },
  },
  sources: {
    createWorkspace: {
      name: "Slack Help: Create a Slack workspace",
      url: "https://slack.com/help/articles/206845317-Create-a-Slack-workspace",
    },
    creators: {
      name: "Slack Help: Getting started for workspace creators",
      url: "https://slack.com/help/articles/217626298-Getting-started-for-workspace-creators",
    },
    quickStart: {
      name: "Slack Help: Your quick start guide",
      url: "https://slack.com/intl/en-in/help/articles/360047133173-The-Slack-experience-for-mobile",
    },
    threads: {
      name: "Slack Help: Use threads",
      url: "https://slack.com/help/articles/115000769927-Use-threads-to-organize-discussions",
    },
    sidebar: {
      name: "Slack Help: Sidebar preferences",
      url: "https://slack.com/help/articles/212596808-Adjust-your-sidebar-preferences",
    },
    huddles: {
      name: "Slack Help: Use huddles",
      url: "https://slack.com/help/articles/4402059015315-Use-huddles-in-Slack",
    },
    freeLimits: {
      name: "Slack Help: Usage limits for free workspaces",
      url: "https://slack.com/help/articles/115002422943-Usage-limits-for-free-workspaces",
    },
    messages: {
      name: "Slack Help: Send, schedule and draft messages",
      url: "https://slack.com/help/articles/201457107-Send-and-read-messages",
    },
    customizeMobile: {
      name: "Slack Help: Customize the mobile app",
      url: "https://slack.com/help/articles/29788684062739-Customize-the-Slack-mobile-app",
    },
    reports: {
      name: "Salesforce (Slack's owner): Accessibility conformance reports",
      url: "https://www.salesforce.com/company/legal/508_accessibility/",
    },
    screenReader: {
      name: "Slack Help: Use Slack with a screen reader",
      url: "https://slack.com/help/articles/360000411963-Use-Slack-with-a-screen-reader",
    },
    accessibilityChangelog: {
      name: "Slack Help: Accessibility changelog",
      url: "https://slack.com/help/articles/50668520513939-Accessibility-changelog",
    },
  },
  checkedOn: "2026-12-25",
};
