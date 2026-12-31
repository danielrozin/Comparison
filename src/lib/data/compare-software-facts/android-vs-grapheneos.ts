// Android vs GrapheneOS (/compare/android-vs-grapheneos), checked Dec 31, 2026.
//
// The page listed eight Pixels up to the Pixel 9 Pro, said GrapheneOS was limited to about
// 30,000 apps (it can run Google Play), and gave shares, user numbers, app counts and setup
// minutes without a source. "2025" stood in the title. New since then: support for the
// Pixel 10 and 10a, experimental support for the Pixel 11 phones, and Motorola's
// Signature 27 announced for early 2027.
//
// Read https://grapheneos.org/faq#supported-devices again when the page is refreshed, and
// once Motorola's phone is out.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const GRAPHENE_FAQ = "https://grapheneos.org/faq";
const GRAPHENE_FEATURES = "https://grapheneos.org/features";
const GRAPHENE_USAGE = "https://grapheneos.org/usage";
const GRAPHENE_INSTALL = "https://grapheneos.org/install/web";
const GRAPHENE_MOTOROLA = "https://grapheneos.social/@GrapheneOS/117809974755322940";
const GRAPHENE_MOTOROLA_YEARS = "https://grapheneos.social/@GrapheneOS/117702965639991975";
const ANDROID_SWITCH = "https://support.google.com/android/answer/6193424?hl=en";
const ANDROID_AROUND = "https://support.google.com/android/answer/9079644?hl=en";
const ANDROID_BULLETIN = "https://source.android.com/docs/security/bulletin/2026/2026-12-01";
const ANDROID_PROTECTION = "https://support.google.com/android/answer/16339980?hl=en";
const ANDROID_DIAGNOSTICS = "https://support.google.com/accounts/answer/6078260?hl=en";
const PIXEL_UPDATES = "https://support.google.com/pixelphone/answer/4457705?hl=en";
const GOOGLE_APPS = "https://wiki.lineageos.org/gapps/";

const ANDROID_APPS = "Google Play, which comes with most Android phones";
const GRAPHENE_APPS = "Its own App Store, which can install Google Play; some banking apps may not work";
const ANDROID_PATCHES = "Google publishes the fixes; each phone maker sends them to its own phones";
const GRAPHENE_PATCHES = "Sent by the project itself and installed in the background, then a restart";
const ANDROID_DEVICES = "Phones and tablets from many makers";
const GRAPHENE_DEVICES = "Google Pixels only: 19 models from Pixel 6a to Pixel 10a, with the Pixel 11 phones experimental";
const ANDROID_MTE = "For supported apps, once you turn on Advanced Protection";
const GRAPHENE_MTE = "On by default for the base system, on Pixel 8 and newer";

export const ANDROID_VS_GRAPHENEOS: Record<string, CompareContentOverride> = {
  "android-vs-grapheneos": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaTitle: "Android vs GrapheneOS 2026: Phones, Apps and Privacy",
    metaDescription:
      "GrapheneOS is Android without Google built in, for Pixel phones. Supported models, apps, banking, updates and privacy compared with regular Android.",
    shortAnswer:
      "Android comes ready on phones from many makers, usually with Google's apps. GrapheneOS is a version of Android with stronger protection and nothing from Google built in, which you install yourself on a Google Pixel. You can still add Google Play, and it then runs like any other app, without special access. The price is a smaller choice of phones, an installation that wipes the phone, and some banking apps that may not work.",
    verdict:
      "Choose regular Android if you want a phone that works from the box, any brand you like, and the fewest surprises with banking apps. Choose GrapheneOS if privacy and security come first, and you own or would buy a Pixel. The project recommends the Pixel 8 and newer, which get seven years of updates and have hardware memory tagging, a chip feature that helps stop attacks through memory errors. Check your banking apps before you switch.",
    quickAnswerTldr:
      "Regular Android suits most people: any phone, Google's apps included, nothing to install. GrapheneOS suits Pixel owners who want no Google services built in, extra switches for every app and stronger protection by default.",
    quickAnswerKeyFact:
      "On December 30, 2026 GrapheneOS fully supported 19 Pixel models, from the Pixel 6a to the Pixel 10a, and had experimental support for the four Pixel 11 phones.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason: "It depends: Android for the choice of phones and apps, GrapheneOS for privacy and security.",

    keyDifferences: {
      "Market Share": {
        label: "Getting Started",
        entityAValue: "Already on the phone; sign in and copy your data",
        entityBValue: "You install it yourself, which wipes the phone",
        winner: "a",
      },
      "Default Google Integration": {
        label: "Google Services",
        entityAValue: "Google's apps come with most Android phones",
        entityBValue: "None built in; Google Play can be added and runs without special access",
        winner: "tie",
      },
      "Security Patching Cycle": { label: "Security Updates", entityAValue: ANDROID_PATCHES, entityBValue: GRAPHENE_PATCHES, winner: "tie" },
      "App Ecosystem Size": { label: "Where Apps Come From", entityAValue: ANDROID_APPS, entityBValue: GRAPHENE_APPS, winner: "a" },
      "Device Compatibility": { entityAValue: ANDROID_DEVICES, entityBValue: GRAPHENE_DEVICES, winner: "a" },
      "Memory Tagging Extension (MTE)": { entityAValue: ANDROID_MTE, entityBValue: GRAPHENE_MTE, winner: "b" },
      "User Base Size": {
        label: "A Locked Phone Restarts by Itself",
        entityAValue: "After 72 hours, if you turn on Advanced Protection",
        entityBValue: "After 18 hours by default; you can set 10 minutes to 72 hours, or turn it off",
        winner: "b",
      },
    },

    keepAttributeSlugs: [
      "available-apps",
      "security-update-frequency",
      "compatible-devices",
      "default-data-collection",
      "memory-tagging-extension-enforcement",
    ],
    attributeUnits: {
      "available-apps": null,
      "security-update-frequency": null,
      "compatible-devices": null,
      "default-data-collection": null,
      "memory-tagging-extension-enforcement": null,
    },
    attributes: {
      "available-apps": {
        Android: { valueText: ANDROID_APPS, valueNumber: null, winner: true },
        GrapheneOS: { valueText: GRAPHENE_APPS, valueNumber: null, winner: false },
      },
      "security-update-frequency": {
        Android: { valueText: ANDROID_PATCHES, valueNumber: null, winner: false },
        GrapheneOS: { valueText: GRAPHENE_PATCHES, valueNumber: null, winner: false },
      },
      "compatible-devices": {
        Android: { valueText: ANDROID_DEVICES, valueNumber: null, winner: true },
        GrapheneOS: { valueText: GRAPHENE_DEVICES, valueNumber: null, winner: false },
      },
      "default-data-collection": {
        Android: { valueText: "Can send Google usage and diagnostics data; there is a switch to turn it off", winner: false },
        GrapheneOS: { valueText: "No analytics or telemetry in the system", winner: true },
      },
      "memory-tagging-extension-enforcement": {
        Android: { valueText: ANDROID_MTE, winner: false },
        GrapheneOS: { valueText: GRAPHENE_MTE, winner: true },
      },
    },

    entityText: {
      Android: {
        shortDesc: "Google's system for phones and tablets, which comes on devices from many makers",
        bestFor: "Most people: any phone, Google's apps included, and nothing to install",
      },
      GrapheneOS: {
        shortDesc: "A version of Android with stronger privacy and security, which you install on a Google Pixel",
        bestFor: "Pixel owners who put privacy and security first and don't mind installing the system themselves",
      },
    },
    prosCons: {
      Android: {
        "3.5+ million apps available on Google Play Store with instant updates": "Google Play comes with most Android phones",
        "Works on thousands of devices from Samsung, OnePlus, Xiaomi, Motorola, and other OEMs": "Comes on phones and tablets from many makers",
        "Regular monthly security patches with quarterly feature releases": "Long support on Google's own phones: seven years of updates from the Pixel 8 on",
        "Deep integration with Google services (Gmail, Drive, Photos, Maps) for seamless ecosystem":
          "A Google Account carries your apps and data to the next phone",
        "Robust developer tools and extensive documentation for app creators": "Advanced Protection turns on Google's strongest protections in one place",
        "Collects significant user data for advertising and analytics across the ecosystem":
          "Can send Google usage and diagnostics data, such as how often you use your apps, so check that setting",
        "Fragmented update delivery—many devices delayed or never receive latest patches": "When a security fix arrives depends on the phone's maker",
        "Limited customization of system-level privacy controls compared to hardened variants":
          "Its strongest protections are off until you turn them on yourself",
      },
      GrapheneOS: {
        "System-wide enforcement of Memory Tagging Extension (MTE) to prevent memory corruption exploits":
          "Memory tagging protects the base system by default on Pixel 8 and newer",
        "Google Play Services sandboxed and optional—can run Android without Google account":
          "Google Play is optional, and runs like any other app, without special access",
        "Minimal telemetry; system designed to minimize data collection and transmission": "No analytics or telemetry in the system",
        "Monthly security updates deployed rapidly to all supported devices simultaneously":
          "Updates come from the project itself and install in the background",
        "Hardened SELinux policies and reduced attack surface through stripped bloatware":
          "A network switch and a sensors switch for every app, and you can share only some files or contacts",
        "Only runs on Pixel 6a, 6 Pro, 7, 7 Pro, 8, 8 Pro, 9, and 9 Pro—no compatibility with other manufacturers":
          "Runs only on Google Pixels today, with Motorola's Signature 27 to follow in early 2027",
        "~30,000 apps available (primarily via F-Droid and optional Play Store sandboxing), compared to 3.5 million on stock Android":
          "Some banking apps may not work, because Google hasn't certified the system",
        "No official manufacturer support; community-driven project with smaller development team":
          "You install it yourself, and that wipes the phone",
      },
    },

    fanoutFaqs: [
      {
        question: "Which phones does GrapheneOS support?",
        answer:
          "Google Pixels. On December 30, 2026 the full list ran from the Pixel 6a to the Pixel 10a: the 6a, 7, 7 Pro, 7a, Fold, Tablet, 8, 8 Pro, 8a, 9, 9 Pro, 9 Pro XL, 9 Pro Fold, 9a, 10, 10 Pro, 10 Pro XL, 10 Pro Fold and 10a. The four Pixel 11 phones had experimental support. The Pixel 6 and 6 Pro only get stopgap updates, which can't include every security fix. If you are buying, the project recommends a Pixel 8 or newer, and not one sold by a carrier.",
      },
      {
        question: "Will GrapheneOS run on Motorola phones?",
        answer:
          "Not yet, but one is on its way. GrapheneOS said on December 18, 2026 that every Motorola Signature 27 will be able to install it, starting in early 2027. It expects seven years of updates for that phone.",
      },
    ],
    faqAnswers: {
      "Can I install GrapheneOS on my Samsung, OnePlus, or other non-Pixel phone?":
        "No. Today GrapheneOS supports Google Pixel phones and the Pixel Tablet only. It picks devices by the security features they offer, and doesn't aim to run on as many as possible. The first phone from another maker will be Motorola's Signature 27, with GrapheneOS due for it in early 2027.",
      "Will I lose access to essential apps if I switch to GrapheneOS?":
        "Most likely not many. You can install Google Play from GrapheneOS's own App Store and get your apps there. Banking apps are the exception: some work at once, many need Google Play added first, and some may refuse, because they ask whether Google has certified the system. GrapheneOS points to a list kept by volunteers of which banking apps work, but doesn't vouch for it.",
      "Does GrapheneOS have official updates and support?":
        "Yes, from the project itself, which is funded by donations. Updates download and install in the background, and you restart to finish. How long a phone is supported follows Google's own promise: seven years from launch for the Pixel 8 and newer, five years for the Pixel 6a to 7a, the Fold and the Tablet.",
      "How much data does Android collect by default?":
        "Google says an Android phone can send it usage and diagnostics data, such as the battery level, how often you use your apps and the quality of your connections. You can turn that off in Settings, under Google. The apps and services you sign in to have settings of their own. GrapheneOS has no analytics or telemetry, and by default uses its own servers for updates and checks, and your network's name servers.",
      "Is GrapheneOS harder to use than Android?":
        "Installing it is harder: you unlock a Pixel, copy the system over from a computer or another Android phone, and lock it again. After that it works like Android, with the same gestures or three buttons. The extra work is in the choices, such as adding Google Play and deciding which apps may use the network or the sensors.",
    },

    sources: [
      { claim: "GrapheneOS: supported, experimental and extended-support devices, support lengths, telemetry, connections, donations", url: GRAPHENE_FAQ },
      { claim: "GrapheneOS: Google Play without special access, network and sensors switches, Storage and Contact Scopes, automatic restart after 18 hours", url: GRAPHENE_FEATURES },
      { claim: "GrapheneOS: updates in the background, installing Google Play, banking apps, gestures", url: GRAPHENE_USAGE },
      { claim: "GrapheneOS: installing wipes the phone; avoid carrier versions", url: GRAPHENE_INSTALL },
      { claim: "GrapheneOS on the Motorola Signature 27, early 2027", url: GRAPHENE_MOTOROLA },
      { claim: "GrapheneOS: seven years of updates for the Signature 27", url: GRAPHENE_MOTOROLA_YEARS },
      { claim: "Android: setting up a phone and copying data with a Google Account", url: ANDROID_SWITCH },
      { claim: "Android: gestures and buttons; steps vary by phone maker", url: ANDROID_AROUND },
      { claim: "Android: how security fixes reach phone makers", url: ANDROID_BULLETIN },
      { claim: "Android: Advanced Protection, memory tagging and the restart after 72 hours", url: ANDROID_PROTECTION },
      { claim: "Android: usage and diagnostics data and how to turn it off", url: ANDROID_DIAGNOSTICS },
      { claim: "Pixel 8 and newer: seven years of updates", url: PIXEL_UPDATES },
      { claim: "Google's apps come with most Android phones", url: GOOGLE_APPS },
    ],
    retiredClaims: [
      "~71%",
      "<0.1%",
      "3.8 billion",
      "3.5+ million",
      "3.5 million",
      "3,500,000",
      "30,000",
      "100,000-200,000",
      "2,000+",
      "Pixel 9 Pro as of 2025",
      "(2025)",
      "20–30",
      "5–10",
      "F-Droid",
    ],
  },
};
