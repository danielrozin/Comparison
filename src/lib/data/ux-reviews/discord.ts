import type { UxProfile } from "./types";

/**
 * Discord's brand page covers its logos and symbols and says nothing that clears
 * product screens (read 30 December 2026). So this uses our own drawing plus
 * Discord's own video, the one embedded in its help center.
 *
 * Its help pages disagree on the file size limits and on the phone app's tabs,
 * so the notes leave both out.
 */
export const DISCORD_UX: UxProfile = {
  slug: "discord",
  name: "Discord",
  feel: "Grouped by community: each server has its own text channels for writing and voice channels for talking.",
  media: {
    kind: "drawing-video",
    drawing: "chat-voice",
    youtubeId: "j1aUDPcxxKQ",
    videoTitle: "How to Set Up a Discord Server",
    alt: "Simple drawing of a chat window with a row of servers on the left edge, then text channels and voice channels, then a conversation",
    caption: "Our drawing of the layout. Press play for Discord's own video on setting up a server.",
    credit: { name: "Video: Discord on YouTube", url: "https://www.youtube.com/watch?v=j1aUDPcxxKQ" },
  },
  notes: {
    setup: {
      text: "You can register in the desktop app, on a phone or in a browser. To make your own server, press Add a Server, choose a template or Create My Own, and name it. Then invite people with a link.",
      sources: ["beginner", "serverSetup"],
    },
    learning: {
      text: "A server is made up of text channels and voice channels, which can be grouped into categories. Whoever runs it also needs to learn roles, which give members different permissions.",
      sources: ["beginner", "serverSetup"],
    },
    daily: {
      text: "You write in text channels. To talk, you click a voice channel and join it, with no call to place. A voice channel with video holds up to 25 people, and a message can have 2,000 characters, or 4,000 with the paid Nitro plan.",
      sources: ["beginner", "limits"],
    },
    phone: {
      text: "iPhone and Android. You can join servers, make voice calls and share your screen. Screen sharing is not available on Xiaomi phones that run MIUI.",
      sources: ["mobile", "mobileScreenshare"],
    },
    accessibility: {
      text: "Discord's own pages differ: one says it is compliant with WCAG 2.1, another that it is still working toward level AA. We found no public report. You can move around the desktop and browser versions with only a keyboard, but not the phone app. There are settings for screen readers, motion and text size.",
      sources: ["accessibilityStatement", "accessibility", "keyboard"],
    },
  },
  sources: {
    beginner: {
      name: "Discord Help: Beginner's guide",
      url: "https://support.discord.com/hc/en-us/articles/360045138571-Beginner-s-Guide-to-Discord",
    },
    serverSetup: {
      name: "Discord Help: Server setup guide",
      url: "https://support.discord.com/hc/en-us/articles/33023827550359-Discord-Server-Setup-Guide",
    },
    limits: {
      name: "Discord Help: Account and server caps",
      url: "https://support.discord.com/hc/en-us/articles/33694251638295-Discord-Account-Caps-Server-Caps-and-More",
    },
    mobile: {
      name: "Discord Help: Getting started on mobile",
      url: "https://support.discord.com/hc/en-us/articles/360046618751-Getting-Started-on-Mobile",
    },
    mobileScreenshare: {
      name: "Discord Help: Mobile screen share",
      url: "https://support.discord.com/hc/en-us/articles/360058862134--Mobile-Screenshare-FAQ",
    },
    accessibilityStatement: {
      name: "Discord: Accessibility statement",
      url: "https://discord.com/accessibility-statement",
    },
    accessibility: { name: "Discord: Accessibility", url: "https://discord.com/accessibility" },
    keyboard: {
      name: "Discord Help: Keyboard navigation",
      url: "https://support.discord.com/hc/en-us/articles/1500000056121-Keyboard-Navigation-FAQ",
    },
  },
  checkedOn: "2026-11-25",
};
