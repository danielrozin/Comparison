import type { UxProfile } from "./types";

/**
 * Mattermost's press kit offers a brand guide, logos and an overview PDF, but no
 * product screens (read 30 December 2026). So this uses our own drawing plus
 * Mattermost's own video.
 *
 * Its pages disagree on whether playbooks work in the phone app, so the phone
 * note leaves that out.
 */
export const MATTERMOST_UX: UxProfile = {
  slug: "mattermost",
  aliases: ["mattermost-licensing", "mattermost-focus"],
  name: "Mattermost",
  feel: "Organized: conversations sit in channels inside teams, and replies stay in threads under the first message.",
  media: {
    kind: "drawing-video",
    drawing: "chat-threads",
    youtubeId: "szfZfQFUSnU",
    videoTitle: "Mattermost Product Overview",
    alt: "Simple drawing of a chat window with channel categories on the left and, on the right, messages with their replies folded under them",
    caption: "Our drawing of the layout. Press play for Mattermost's own product overview.",
    credit: { name: "Video: Mattermost on YouTube", url: "https://www.youtube.com/watch?v=szfZfQFUSnU" },
  },
  notes: {
    setup: {
      text: "Your organization installs it on its own server, using Linux, Kubernetes or containers. A version hosted by Mattermost is offered to Enterprise customers on request. Users then open the server's address and log in.",
      sources: ["deployment", "pricing", "access"],
    },
    learning: {
      text: "Teams are the top level, and each team has its own members and channels. Replies are collapsed under the first message of a thread.",
      sources: ["organization", "threads"],
    },
    daily: {
      text: "In a browser or the desktop app, you can drag channels into your own categories, which only you see. The Threads view lists the threads you follow in a team. Of its two free versions, Entry shows only the latest 10,000 channel messages.",
      sources: ["sidebar", "threads", "editions"],
    },
    phone: {
      text: "iPhone and Android. You can use threads, join calls and switch teams. Sharing your screen, creating a team and managing its members need a browser or the desktop app.",
      sources: ["mobile", "clients"],
    },
    accessibility: {
      text: "Mattermost says it is committed to following WCAG 2.1 AA, and shares its accessibility reports on request. It says it works with most popular screen readers, such as VoiceOver and JAWS. Shortcuts let you use the web and desktop apps without a mouse.",
      sources: ["accessibility", "keyboard"],
    },
  },
  sources: {
    deployment: {
      name: "Mattermost Docs: Deployment guide",
      url: "https://docs.mattermost.com/deployment-guide/deployment-guide-index",
    },
    pricing: { name: "Mattermost: Pricing", url: "https://mattermost.com/pricing/" },
    access: {
      name: "Mattermost Docs: Access your workspace",
      url: "https://docs.mattermost.com/end-user-guide/access/access-your-workspace",
    },
    organization: {
      name: "Mattermost Docs: Workspace organization",
      url: "https://docs.mattermost.com/administration-guide/manage/admin/workspace-organization",
    },
    threads: {
      name: "Mattermost Docs: Threaded discussions",
      url: "https://docs.mattermost.com/end-user-guide/collaborate/organize-conversations",
    },
    sidebar: {
      name: "Mattermost Docs: Customize your channel sidebar",
      url: "https://docs.mattermost.com/end-user-guide/preferences/customize-your-channel-sidebar",
    },
    editions: {
      name: "Mattermost Docs: Editions and offerings",
      url: "https://docs.mattermost.com/product-overview/editions-and-offerings",
    },
    mobile: { name: "Mattermost Docs: Mobile app", url: "https://docs.mattermost.com/product-overview/mobile" },
    clients: {
      name: "Mattermost Docs: Client availability",
      url: "https://docs.mattermost.com/end-user-guide/access/client-availability",
    },
    accessibility: {
      name: "Mattermost Docs: Accessibility compliance policy",
      url: "https://docs.mattermost.com/product-overview/accessibility-compliance-policy.html",
    },
    keyboard: {
      name: "Mattermost Docs: Keyboard accessibility",
      url: "https://docs.mattermost.com/end-user-guide/collaborate/keyboard-accessibility",
    },
  },
  checkedOn: "2026-11-26",
};
