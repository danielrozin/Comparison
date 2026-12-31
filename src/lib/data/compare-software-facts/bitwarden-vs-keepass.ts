// Bitwarden vs KeePass (/compare/bitwarden-vs-keepass), checked Dec 31, 2026.
//
// The page priced Bitwarden Premium at $10 (now $19.80 a year), listed KeePassXC as a phone
// app (it is for Mac and Linux), named an old KeePass version, and said KeePass can only be
// synced by hand (it has a Synchronize command). Its answer on safety made claims about
// attacks that neither maker makes. Bitwarden's April 2026 incident was missing.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const BW_PRICING = "https://bitwarden.com/pricing/";
const BW_PREMIUM = "https://bitwarden.com/blog/bitwarden-launches-enhanced-premium-plan/";
const BW_OFFLINE = "https://bitwarden.com/blog/configuring-bitwarden-clients-for-offline-access/";
const BW_DOWNLOAD = "https://bitwarden.com/download/";
const BW_AUDITS = "https://bitwarden.com/help/is-bitwarden-audited/";
const BW_OPEN_SOURCE = "https://bitwarden.com/open-source/";
const BW_SELF_HOST = "https://bitwarden.com/help/self-host-an-organization/";
const BW_INCIDENT = "https://community.bitwarden.com/t/bitwarden-statement-on-checkmarx-supply-chain-incident/96127";
const KP_FEATURES = "https://keepass.info/features.html";
const KP_DOWNLOAD = "https://keepass.info/download.html";
const KP_SYNC = "https://keepass.info/help/v2/sync.html";
const KP_PLUGINS = "https://keepass.info/plugins.html";
const KP_FIRST_STEPS = "https://keepass.info/help/base/firststeps.html";

export const BITWARDEN_VS_KEEPASS: Record<string, CompareContentOverride> = {
  "bitwarden-vs-keepass": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaTitle: "Bitwarden vs KeePass 2026: Synced Vault or Your Own File",
    metaDescription:
      "Compare Bitwarden and KeePass: price, syncing between devices, offline use, phone apps, browser extensions, open source code and who keeps your data.",
    shortAnswer:
      "Bitwarden and KeePass are both open source password managers. Bitwarden keeps an encrypted vault on its servers and syncs it to all your devices. It has a free plan, and Premium costs $19.80 a year. KeePass is free and keeps your passwords in one encrypted file on your own computer, so you do the copying, syncing and backups.",
    verdict:
      "Choose Bitwarden if you use a phone and a computer and want your passwords on both without extra work. Choose KeePass if you mostly work on a Windows computer, want no account and no company's server involved, and don't mind looking after the password file yourself.",
    quickAnswerTldr:
      "Bitwarden syncs your passwords between devices for you, and its free plan has no limit on logins or devices. KeePass is free and keeps them in a file that you store, copy and back up yourself.",
    quickAnswerKeyFact:
      "Both are open source. Bitwarden stores an encrypted copy of your vault on its servers, and KeePass has no server at all.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason:
      "It depends on who should look after your passwords: Bitwarden does the syncing for you, and KeePass leaves the file in your hands.",

    keyDifferences: {
      "Storage Method": {
        label: "Where Your Passwords Are",
        entityAValue: "Encrypted on Bitwarden's servers, or on your own server, with a copy on each device",
        entityBValue: "In one encrypted file, wherever you put it",
        winner: "tie",
      },
      "Cross-Device Sync": {
        entityAValue: "Automatic, on all your devices",
        entityBValue: "You share the file through a folder such as Dropbox or OneDrive, or merge two copies with the Synchronize command",
        winner: "a",
      },
      "Cost (Premium Features)": {
        label: "Price",
        entityAValue: "Free, or Premium at $19.80 a year before tax",
        entityBValue: "Free, with no paid version",
        winner: "b",
      },
      "Offline Access": {
        entityAValue: "You can read your vault without internet, but not change it",
        entityBValue: "Works in full without internet",
        winner: "b",
      },
      "Browser Extension Support": {
        label: "Browser Extensions",
        entityAValue: "Its own, for Chrome, Edge, Firefox, Safari, Opera, Brave, Vivaldi, DuckDuckGo and Tor",
        entityBValue: "None of its own. Add-ons by other people link it to a browser, and Auto-Type fills in logins in any window",
        winner: "a",
      },
      "Zero-Knowledge Architecture": {
        label: "Encryption",
        entityAValue: "AES-256, encrypted before it leaves your device",
        entityBValue: "AES, ChaCha20 or Twofish, for the password file",
        winner: "tie",
      },
      "Open Source": {
        entityAValue: "Yes: the server and all the apps",
        entityBValue: "Yes",
        winner: "tie",
      },
    },

    keepAttributeSlugs: ["number-of-supported-browsers", "server-side-data-storage", "zero-knowledge-encryption"],
    attributeUnits: {
      "number-of-supported-browsers": null,
      "server-side-data-storage": null,
      "zero-knowledge-encryption": null,
    },
    attributeNames: {
      "number-of-supported-browsers": "Phone Apps",
      "server-side-data-storage": "Account Needed",
      "zero-knowledge-encryption": "Computers",
    },
    attributes: {
      "number-of-supported-browsers": {
        Bitwarden: { valueText: "Its own, for iPhone and Android", valueNumber: null, winner: true },
        KeePass: { valueText: "None of its own. Its site lists unofficial ones, such as KeePassDX and Strongbox", valueNumber: null, winner: false },
      },
      "server-side-data-storage": {
        Bitwarden: { valueText: "Yes", winner: false },
        KeePass: { valueText: "No", winner: true },
      },
      "zero-knowledge-encryption": {
        Bitwarden: { valueText: "Windows, Mac and Linux", winner: true },
        KeePass: { valueText: "Windows. Runs on Mac and Linux through extra software called Mono", winner: false },
      },
    },

    entityText: {
      Bitwarden: {
        shortDesc: "Open source password manager with a free plan for unlimited passwords.",
        bestFor: "People who want the same passwords on their phone and computer without doing the syncing themselves",
      },
      KeePass: {
        shortDesc: "Free, open source password manager for Windows that keeps your passwords in one encrypted file.",
        bestFor: "People who want no account, no company's server and full control of their password file",
      },
    },
    prosCons: {
      Bitwarden: {
        "Automatic real-time synchronization across all devices (phone, desktop, tablet)":
          "Syncs your passwords between all your devices for you",
        "Zero-knowledge encryption: servers cannot decrypt your data":
          "Your vault is encrypted before it leaves your device",
        "Native applications for Windows, macOS, Linux, iOS, Android":
          "Has its own apps for Windows, Mac, Linux, iPhone and Android",
        "Browser extensions for Chrome, Firefox, Safari, Edge, and Opera":
          "Has its own extensions for Chrome, Firefox, Safari, Edge, Opera and more",
        "Free tier includes core password management and unlimited device sync":
          "The free plan has no limit on logins or devices",
        "Requires internet connection for initial setup and regular syncs":
          "Without an internet connection you can read your vault, but not change it",
        "Data stored on Bitwarden servers (though encrypted end-to-end)":
          "You need an account, and your encrypted vault is on Bitwarden's servers unless you run your own",
      },
      KeePass: {
        "100% free with no premium tier or subscription costs": "Free, with no paid version and no subscription",
        "Complete offline access to all passwords without internet": "Works in full without an internet connection",
        "No server infrastructure: passwords never leave your device":
          "No account and no server: your passwords stay where you put the file",
        "Full control over database file location and backups": "You choose a master password, a key file or both to lock the file",
        "Portable version runs from USB drive without installation (v2.61 as of 2026)":
          "The portable version runs from a USB stick without being installed",
        "Manual synchronization across devices via file transfers or plugins":
          "Syncing and backups are your job, through a shared folder or the Synchronize command",
        "Steeper learning curve for typical users compared to modern cloud managers":
          "G2 reviewers rate it lower than Bitwarden for ease of use, and you have to save the file after each change",
        "Mobile support limited (requires third-party apps like KeePassXC or Keepass2Android)":
          "No phone app of its own, only unofficial ones by other people",
      },
    },
    faqAnswers: {
      "Is my data safe with Bitwarden if I use cloud storage?":
        "Bitwarden encrypts your vault on your device, so its servers hold only the encrypted copy. That makes your master password the part to protect: make it long, use it nowhere else, and switch on two-step login. Bitwarden lists several outside tests in 2025, by Cure53 and ETH Zurich among others. In April 2026, a harmful copy of Bitwarden's command-line tool, version 2026.4.0, was handed out through npm for about an hour and a half. Bitwarden says it found no evidence that vault data was accessed.",
      "Can I use KeePass on my phone?":
        "Yes, but not with an app from KeePass itself. Its website lists unofficial versions made by other people, such as KeePass2Android and KeePassDX for Android, and Strongbox and KeePassium for iPhone. You also need a way to get your password file onto the phone, such as a cloud folder. Bitwarden has its own apps for iPhone and Android.",
      "What happens if I lose internet with Bitwarden?":
        "You can still open and read your vault in the browser extension, the desktop app and the phone app, as long as you stay logged in. Bitwarden's guide from 2022 says this lasts 30 days on a computer and 60 days in the phone app. You can't add or change anything until you're online again. If you log out, the copy on that device is deleted and you need the internet to log in. KeePass works from a file on your computer, so nothing changes when you're offline.",
      "How do I sync KeePass across devices?":
        "KeePass keeps your passwords in one file. The simplest way is to put that file in a folder that syncs, such as Dropbox, OneDrive or Google Drive. KeePass also has a Synchronize command that merges two copies, entry by entry, on a disk, a network folder or a web address. If the file was changed elsewhere while you worked, KeePass asks when you save whether to merge or overwrite. Bitwarden does all of this for you.",
      "Which is more secure: Bitwarden or KeePass?":
        "Both are open source and use strong encryption, so the difference is where your passwords are and who takes care of them. Bitwarden keeps an encrypted copy on its servers, lists several outside tests in 2025, and copies the vault to all your devices for you. KeePass uses no server, so there is no company account to break into, but a lost file without a backup means lost passwords. With both, a weak master password is the biggest risk you can control yourself.",
    },

    sources: [
      { claim: "Bitwarden: free plan, and Premium at $19.80 a year", url: BW_PRICING },
      { claim: "Bitwarden's free plan: unlimited logins and devices", url: BW_PREMIUM },
      { claim: "Bitwarden offline: read-only, and logging out deletes the copy on the device", url: BW_OFFLINE },
      { claim: "Bitwarden's apps and browser extensions", url: BW_DOWNLOAD },
      { claim: "Bitwarden's outside security tests in 2025", url: BW_AUDITS },
      { claim: "Bitwarden's public code and AES-256 encryption", url: BW_OPEN_SOURCE },
      { claim: "Bitwarden on your own server", url: BW_SELF_HOST },
      { claim: "Bitwarden's statement on the npm incident of April 22, 2026", url: BW_INCIDENT },
      { claim: "KeePass: free, open source, AES, ChaCha20 and Twofish, key files, runs without being installed", url: KP_FEATURES },
      { claim: "KeePass for Windows, through Mono on Mac and Linux, and the unofficial phone versions", url: KP_DOWNLOAD },
      { claim: "KeePass's Synchronize command and cloud folders", url: KP_SYNC },
      { claim: "Add-ons by other people that link KeePass to a browser", url: KP_PLUGINS },
      { claim: "KeePass: the database file, saving and Auto-Type", url: KP_FIRST_STEPS },
      { claim: "G2 reviewers on ease of use", url: "https://www.g2.com/compare/bitwarden-vs-keepass" },
    ],
    retiredClaims: ["$10/year", "v2.61", "KeePassXC", "23+ years", "local device compromise", "manual sync only", "CloudSync", "Windows-only", "real-time"],
  },
};
