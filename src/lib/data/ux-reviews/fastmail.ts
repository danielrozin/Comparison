import type { UxProfile } from "./types";

/**
 * Fastmail's media kit (https://www.fastmail.com/media-kit/, read 31 December 2026)
 * offers logos only, no product pictures. So this uses our own drawing, with a link to
 * Fastmail's own guide for new users, which shows the real screen.
 */
export const FASTMAIL_UX: UxProfile = {
  slug: "fastmail",
  name: "Fastmail",
  feel: "Classic mail in three columns, with calendar, contacts, files and notes one menu away.",
  media: {
    kind: "drawing",
    drawing: "mail-three-panes",
    alt: "Simple drawing of a mail program in three columns, with folders on the left, a list of messages in the middle and the open message on the right",
    caption: "Our drawing of the layout. The real screen is in Fastmail's own guide for new users.",
    credit: { name: "Fastmail Help: Guide for new users", url: "https://www.fastmail.com/help/articles/360058753174/" },
  },
  notes: {
    setup: {
      text: "You start with a free trial of up to 30 days, as there is no free plan. If you come from Gmail, you sign in with Google once and choose to bring your mail, calendars and contacts across.",
      sources: ["pricing", "fromGmail"],
    },
    learning: {
      text: "Folders are on the left, the messages in the middle and the open one on the right. In the settings you choose between folders, where a message has one place, and labels, where it can have several.",
      sources: ["newUsers", "labels"],
    },
    daily: {
      text: "A menu at the top left leads to calendars, contacts, files and notes. You can keep mail on your device to read and search without a connection, in the browser as well as the app, once you turn that on.",
      sources: ["newUsers", "offline"],
    },
    phone: {
      text: "iPhone, iPad and Android, with a bar at the bottom for mail, calendar, contacts, files and settings. You choose which mail sends an alert: all of the inbox, important contacts only, or senders and labels you pick.",
      sources: ["phone"],
    },
    accessibility: {
      text: "Fastmail has text sizes from Small to XXXL, though its phone app follows your phone's setting, and keyboard shortcuts, and says Apple's VoiceOver can work well with it. Its help page names no accessibility standard, and we found no public report.",
      sources: ["accessibility"],
    },
  },
  sources: {
    pricing: { name: "Fastmail: Pricing", url: "https://www.fastmail.com/pricing" },
    fromGmail: { name: "Fastmail Help: Migrate from Gmail", url: "https://www.fastmail.com/help/articles/360058752414/" },
    newUsers: { name: "Fastmail Help: Guide for new users", url: "https://www.fastmail.com/help/articles/360058753174/" },
    labels: { name: "Fastmail Help: Setting up and using labels", url: "https://www.fastmail.com/help/articles/360058753554/" },
    offline: { name: "Fastmail Help: Offline support", url: "https://www.fastmail.com/help/articles/11517883953039/" },
    phone: { name: "Fastmail Help: The mobile app", url: "https://www.fastmail.com/help/articles/360060590873/" },
    accessibility: { name: "Fastmail Help: General accessibility", url: "https://www.fastmail.com/help/articles/7686985052559/" },
  },
  checkedOn: "2026-12-30",
};
