// Discord vs Telegram, checked Dec 31, 2026.
//
// The page said Telegram's private chats are end-to-end encrypted by default (only
// secret chats and calls are) and that Discord offers that for direct messages (it
// covers calls, not text). Limits were old or wrong: Discord files 8 / 100 MB,
// servers and video calls unlimited, search tied to Nitro; Telegram groups
// unlimited, video calls 30 people. Telegram's 64 kbps voice figure and the data
// use claims had no source.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const DISCORD_CAPS = "https://support.discord.com/hc/en-us/articles/33694251638295-Discord-Account-Caps-Server-Caps-and-More";
const DISCORD_FILES = "https://support.discord.com/hc/en-us/articles/25444343291031-File-Attachments-FAQ";
const DISCORD_NITRO = "https://support.discord.com/hc/en-us/articles/115000435108-What-are-Nitro-Nitro-Basic";
const DISCORD_BITRATE = "https://support.discord.com/hc/en-us/articles/11635925354775-Audio-Bitrate-FAQ";
const DISCORD_E2EE = "https://discord.com/blog/every-voice-and-video-call-on-discord-is-now-end-to-end-encrypted";
const DISCORD_SEARCH = "https://support.discord.com/hc/en-us/articles/115000468588-How-to-Use-Search-on-Discord";
const DISCORD_USERS = "https://discord.com/press-releases/discord-appoints-new-ceo-humam-sakhnini";
const DISCORD_PERMISSIONS = "https://discord.com/community/permissions-on-discord-discord";
const TELEGRAM_FAQ = "https://telegram.org/faq";
const TELEGRAM_PRESS = "https://telegram.org/press?setln=en";
const TELEGRAM_GROUPS = "https://telegram.org/tour/groups";
const TELEGRAM_SLOW_MODE = "https://telegram.org/blog/silent-messages-slow-mode";

export const DISCORD_VS_TELEGRAM: Record<string, CompareContentOverride> = {
  "discord-vs-telegram": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,

    shortAnswer:
      "Discord is built for communities: each server has its own text and voice channels, with roles that decide who can do what. Telegram is a messaging app with one list of chats, groups of up to 200,000 members and channels for any number of subscribers. Telegram sends much larger files. Normal text chats are not end-to-end encrypted on either app; on Telegram, only secret chats and calls are.",
    verdict:
      "Choose Discord if you run a gaming group or another community that needs separate channels, voice channels to drop into and detailed control over roles. Choose Telegram if you mainly message people, send large files, broadcast to a big audience, or want the option of an end-to-end encrypted secret chat.",
    quickAnswerTldr:
      "Discord suits communities that need organized channels, voice chat and moderation tools. Telegram suits everyday messaging, large files (2 GB free) and broadcasting, and offers end-to-end encrypted secret chats.",
    quickAnswerKeyFact:
      "Telegram passed 1 billion monthly active users in 2025, and Discord reported more than 200 million in April 2025. Calls are end-to-end encrypted on both, but normal text chats are not.",
    quickAnswerWinnerReason: "Different uses: Discord for communities, Telegram for messaging, large files and channels.",

    // Telegram publishes no bitrate; Discord's figures are in the bitrate row of the table.
    dropKeyDifferences: ["Voice Channel Quality"],
    keyDifferences: {
      "Monthly Active Users (2025)": {
        entityAValue: "More than 200 million (April 2025)",
        entityBValue: "Over 1 billion",
      },
      "Default Encryption": {
        entityAValue: "Calls are end-to-end encrypted; text messages are not",
        entityBValue: "Calls and secret chats are end-to-end encrypted; normal chats are not",
        winner: "tie",
      },
      "Server Capacity Per Community": {
        entityAValue: "Up to 25 million members per server",
        entityBValue: "Up to 200,000 members per group; unlimited subscribers per channel",
      },
      "File Upload Limit": {
        entityAValue: "10 or 20 MB free (its pages differ), up to 1 GB with Nitro",
        entityBValue: "2 GB per file free, 4 GB with Premium",
      },
      "Primary Use Case": {
        entityBValue: "Private messaging, groups and broadcast channels",
      },
    },

    keepAttributeSlugs: [
      "monthly-active-users",
      "voice-channel-bitrate",
      "max-file-upload-size",
      "end-to-end-encryption-by-default",
      "maximum-group-video-call-participants",
      "server-community-moderation-tools",
      "message-search-capability",
    ],
    attributeUnits: {
      "monthly-active-users": null,
      "voice-channel-bitrate": null,
      "max-file-upload-size": null,
      "maximum-group-video-call-participants": null,
    },
    attributes: {
      "monthly-active-users": {
        Discord: { valueText: "More than 200 million (April 2025)", valueNumber: 200, winner: false },
        Telegram: { valueText: "Over 1 billion (2025)", valueNumber: 1000, winner: true },
      },
      "voice-channel-bitrate": {
        Discord: { valueText: "Up to 96 kbps, or 384 kbps in boosted servers", valueNumber: 96, winner: false },
        Telegram: { valueText: "No figure published", valueNumber: null, winner: false },
      },
      "max-file-upload-size": {
        Discord: { valueText: "10 or 20 MB free (its pages differ), up to 1 GB with Nitro", valueNumber: 1000, winner: false },
        Telegram: { valueText: "2 GB free, 4 GB with Premium", valueNumber: 4000, winner: true },
      },
      "end-to-end-encryption-by-default": {
        Discord: { valueText: "Voice and video calls only, not text", winner: false },
        Telegram: { valueText: "Calls only; for text you have to start a secret chat", winner: false },
      },
      "maximum-group-video-call-participants": {
        Discord: { valueText: "25 people in a voice channel with video", valueNumber: 25, winner: false },
        Telegram: { valueText: "200 people in a group call; video chats in groups can hold thousands", valueNumber: 200, winner: true },
      },
      "server-community-moderation-tools": {
        Discord: { valueText: "Roles, channel permissions, audit log and bots", winner: true },
        Telegram: { valueText: "Admins with chosen privileges, member restrictions, slow mode and bots", winner: false },
      },
      "message-search-capability": {
        Discord: { valueText: "Full server history searchable, no Nitro needed", winner: false },
        Telegram: { valueText: "Full history searchable", winner: false },
      },
    },

    entityText: {
      Discord: {
        shortDesc: "Community chat app where each server has its own text and voice channels, with roles and moderation tools.",
      },
      Telegram: {
        shortDesc:
          "Messaging app with one list of chats that syncs across devices, large groups, channels and optional end-to-end encrypted secret chats.",
        bestFor: "People who message friends and groups, send large files, or broadcast to a big audience",
      },
    },
    prosCons: {
      Discord: {
        "Ultra HD voice channels with up to 128 kbps bitrate for superior audio quality":
          "Voice channels you can join at any time, with audio of up to 96 kbps, or 384 kbps in boosted servers",
        "Limited message search without Discord Nitro subscription":
          "Text messages are not end-to-end encrypted, and Discord says it has no current plans to change that",
        "Smaller global user base (150-200M vs 900M+) limits reach for public communities":
          "Fewer users than Telegram: more than 200 million a month (April 2025) against over 1 billion",
        "File upload capped at 8 MB free tier (100 MB with paid Nitro)":
          "Files are limited to 10 or 20 MB on the free plan (Discord's pages differ) and up to 1 GB with Nitro",
      },
      Telegram: {
        "End-to-end encryption enabled by default for all private chats (Secret Chats)":
          "Secret chats, voice and video calls, and group calls of up to 200 people are end-to-end encrypted",
        "Supports 2 GB file uploads, ideal for sharing large media and documents":
          "Files of up to 2 GB each, or 4 GB with the paid Premium plan",
        "900+ million users provides significantly larger potential audience": "Over 1 billion monthly active users (2025)",
        "Lightweight client with minimal resource consumption":
          "Apps for phones, computers and the web, with normal chats synced across them",
        "Voice quality at 64 kbps bitrate is noticeably lower than Discord's 128 kbps":
          "Normal chats, including all group chats, are not end-to-end encrypted",
        "Less sophisticated community management tools compared to Discord servers":
          "Fewer tools for organizing a community than Discord's servers, categories and roles",
        "Group video calls limited to 30 participants (vs Discord's theoretical unlimited)":
          "You need a mobile phone number to sign up",
      },
    },

    faqAnswers: {
      "Is Telegram more secure than Discord?":
        "Only if you use its secret chats. On Telegram, secret chats are end-to-end encrypted, while normal private and group chats are encrypted between you and Telegram's servers. Discord's text messages are not end-to-end encrypted, and it has no option like a secret chat. Voice and video calls are end-to-end encrypted on both: on Discord everywhere except stage channels, and on Telegram in calls of up to 200 people.",
      "Why would I choose Discord over Telegram?":
        "Choose Discord if your group needs more structure than one conversation. A server can hold many text and voice channels, and roles decide who can see and do what in each. You can join a voice channel without calling anyone, share your screen and add bots. A voice channel with video holds up to 25 people, against 200 in a Telegram group call.",
      "Can I use Telegram for gaming communities like Discord?":
        "Yes, for chat and announcements. A Telegram group holds up to 200,000 members, can be split into topics, and supports bots and admins with chosen privileges. What it lacks is Discord's structure of separate text and voice channels with their own permissions. If your players talk while they play, Discord fits better.",
      "How much data does each app use?":
        "Neither company publishes a figure that we could find, so we can't say which uses less. Calls, video and large files use the most on either app. Telegram says it makes photos smaller before sending them so they use less mobile data. Discord says that raising the bitrate of a voice channel needs more bandwidth.",
      "Which has better channel/group organization?":
        "Discord has more ways to organize a community. A server holds separate text and voice channels, which can be grouped into categories, and roles and channel permissions control access. Telegram lets you split a group into topics and sort your own chats into folders. That is simpler to learn, and enough for many groups.",
    },

    sources: [
      {
        claim: "Discord: 25 million members per server, 25 people in a voice channel with video, 96 kbps audio, 10 MB files on the free plan",
        url: DISCORD_CAPS,
      },
      { claim: "Discord's file page gives 20 MB on the free plan", url: DISCORD_FILES },
      { claim: "Discord Nitro: files of up to 1 GB (its limits page says 500 MB)", url: DISCORD_NITRO },
      { claim: "Discord audio of up to 384 kbps in boosted servers", url: DISCORD_BITRATE },
      { claim: "Discord calls are end-to-end encrypted, except stage channels; no current plans for text", url: DISCORD_E2EE },
      { claim: "Discord search covers a server's messages from the first one", url: DISCORD_SEARCH },
      { claim: "Discord: more than 200 million monthly active users (April 23, 2025)", url: DISCORD_USERS },
      { claim: "Discord roles, channel permissions and audit log", url: DISCORD_PERMISSIONS },
      {
        claim: "Telegram: encryption of normal and secret chats, 200,000 members per group, files of 2 GB or 4 GB, group calls of up to 200, topics, and sign-up with a mobile number",
        url: TELEGRAM_FAQ,
      },
      { claim: "Telegram passed 1 billion monthly active users in 2025", url: TELEGRAM_PRESS },
      { claim: "Telegram admins with chosen privileges and partial bans", url: TELEGRAM_GROUPS },
      { claim: "Telegram slow mode for groups", url: TELEGRAM_SLOW_MODE },
      { claim: "Telegram chat folders", url: "https://telegram.org/tour/chat-folders" },
    ],

    retiredClaims: [
      "150-200 million",
      "150+ million",
      "150-200M",
      "900+ million",
      "900M+",
      "128 kbps",
      "64 kbps",
      "8 MB",
      "100 MB",
      "30 participants",
      "Unlimited members",
      "unlimited participants",
      "Unlimited in voice channels",
      "with Nitro)",
      "encryption by default and",
      "lightweight",
    ],
  },
};
