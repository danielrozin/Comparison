import type { UxProfile } from "./types";

/**
 * Microsoft allows screenshots on websites only under conditions: whole and
 * unaltered, no third-party content, no identifiable people, and its permission
 * line (copy of 27 October 2026). So this uses our own drawing plus Microsoft's
 * own video.
 *
 * Microsoft's report finder needs a browser, so we have not read the report for
 * Teams. The accessibility note says only where to look it up.
 */
export const MICROSOFT_TEAMS_UX: UxProfile = {
  slug: "microsoft-teams",
  name: "Microsoft Teams",
  feel: "Broad: chats, channels, meetings and a calendar share one app, so it covers more than messaging.",
  media: {
    kind: "drawing-video",
    drawing: "chat-apps",
    youtubeId: "xgJbO8HmYWo",
    videoTitle: "Introducing the new chat and channels experience in Microsoft Teams",
    alt: "Simple drawing of a window with buttons for chat, calendar and calls on the left edge, then a list of chats, then a conversation",
    caption: "Our drawing of the layout. Press play for the real screen in Microsoft's own video about chats and channels.",
    credit: {
      name: "Video: Microsoft Community Learning on YouTube",
      url: "https://www.youtube.com/watch?v=xgJbO8HmYWo",
    },
  },
  notes: {
    setup: {
      text: "With a work or school account, choose New team, name it, make it private or public, and name its first channel. Your organization can limit who creates teams. The free plan for personal use has communities instead of teams.",
      sources: ["createTeam", "freePlan"],
    },
    learning: {
      text: "A team holds channels, and each channel is a conversation about one topic, department or project. Channels can be standard, private or shared, and that decides who gets in.",
      sources: ["channels"],
    },
    daily: {
      text: "Chats and channels can share one list or sit in separate tabs. You join meetings from the calendar, a chat or a link. Meetings on the free plan can run for up to 60 minutes.",
      sources: ["chatAndChannels", "joinMeeting", "freePlan"],
    },
    phone: {
      text: "iPhone and Android. You can manage chats, and join a meeting from your calendar, a chat or a channel. If the organizer allows it, you can join as a guest without a Teams account.",
      sources: ["mobileApp", "mobileChats", "joinMeeting"],
    },
    accessibility: {
      text: "Microsoft assesses its products against WCAG levels A and AA, and publishes its reports in a search tool, where we couldn't open the one for Teams. Its help has a guide for screen readers such as Narrator, JAWS and NVDA, and Teams has live captions and a high contrast mode.",
      sources: ["reports", "screenReader", "accessibilityTools"],
    },
  },
  sources: {
    createTeam: {
      name: "Microsoft Support: Create a team from scratch",
      url: "https://support.microsoft.com/en-us/office/create-a-team-from-scratch-in-microsoft-teams-174adf5f-846b-4780-b765-de1a0a737e2b",
    },
    freePlan: {
      name: "Microsoft Support: Subscriptions for Microsoft Teams Free",
      url: "https://support.microsoft.com/en-us/office/learn-more-about-subscriptions-for-microsoft-teams-free-1061bbd0-6d97-46a6-8ca0-21059be3eee3",
    },
    channels: {
      name: "Microsoft Support: Standard, private and shared channels",
      url: "https://support.microsoft.com/en-us/office/first-things-to-know-about-channels-in-microsoft-teams-8e7b8f6f-0f0d-41c2-9883-3dc0bd5d4cda",
    },
    chatAndChannels: {
      name: "Microsoft Support: The new chat and channels experience",
      url: "https://support.microsoft.com/en-us/office/the-new-chat-and-channels-experience-in-microsoft-teams-c6f38016-d59c-4226-b0f3-caef4e60f91e",
    },
    joinMeeting: {
      name: "Microsoft Support: Join a meeting",
      url: "https://support.microsoft.com/en-us/teams/meetings/join-a-meeting-in-microsoft-teams",
    },
    mobileApp: {
      name: "Microsoft Support: Download the mobile app",
      url: "https://support.microsoft.com/en-us/teams/platform/download-the-mobile-app-for-microsoft-teams",
    },
    mobileChats: {
      name: "Microsoft Support: Manage chats with the mobile app",
      url: "https://support.microsoft.com/en-us/office/manage-chats-with-the-teams-mobile-app-d84baf4c-6d76-4628-ac39-e97bae9a28a8",
    },
    reports: {
      name: "Microsoft: Accessibility conformance reports",
      url: "https://www.microsoft.com/en-us/accessibility/conformance-reports",
    },
    screenReader: {
      name: "Microsoft Support: Teams with a screen reader",
      url: "https://support.microsoft.com/en-US/accessibility/teams/quick-start-guide-using-microsoft-teams-with-a-screen-reader",
    },
    accessibilityTools: {
      name: "Microsoft Support: Accessibility tools for Teams",
      url: "https://support.microsoft.com/en-us/accessibility/teams/accessibility-tools-for-microsoft-teams",
    },
  },
  checkedOn: "2026-12-10",
};
