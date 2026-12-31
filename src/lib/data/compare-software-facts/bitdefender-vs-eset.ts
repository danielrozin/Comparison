// Bitdefender vs ESET (/compare/bitdefender-vs-eset), checked Dec 31, 2026. US prices.
//
// The page gave ESET a free VPN with 500 MB a day (its VPN starts with the Premium plan),
// around-the-clock chat (US support is open on weekdays) and a $39.99 price we can't find;
// it called Bitdefender's firewall basic and its support limited to office hours, and quoted
// detection rates and slowdowns with no source. ESET Internet Security is now the Windows app
// inside the ESET HOME Security plans. ESET's US prices are filled in by script and couldn't
// be read. Bitdefender's first-year price is an offer: it was $49.99 on December 9, 2026.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const BITDEFENDER_TS = "https://www.bitdefender.com/en-us/consumer/total-security";
const BITDEFENDER_PLANS = "https://www.bitdefender.com/en-us/consumer/individual";
const BITDEFENDER_FEATURES = "https://www.bitdefender.com/consumer/support/answer/121668/";
const BITDEFENDER_SUPPORT = "https://www.bitdefender.com/consumer/support/";
const ESET_PLANS = "https://www.eset.com/us/home/protection-plans/";
const ESET_PRICE_NOTE = "https://www.eset.com/us/shopping-ads-essential-v2/";
const ESET_PORTAL = "https://help.eset.com/home_eset/en-US/products_features.html";
const ESET_PASSWORDS = "https://support-eol.eset.com/en/pwm_discontinuing.html";
const ESET_SUPPORT = "https://www.eset.com/us/support/contact/";
const AVTEST = "https://www.av-test.org/en/antivirus/home-windows/";
const AVC_REAL = "https://av-comparatives.org/tests/real-world-protection-test-july-october-2026/";
const AVC_SPEED = "https://av-comparatives.org/tests/performance-test-september-2026/";

export const BITDEFENDER_VS_ESET: Record<string, CompareContentOverride> = {
  "bitdefender-vs-eset": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    entityNames: { "ESET Internet Security": "ESET" },
    metaTitle: "Bitdefender vs ESET 2026: Lab Tests, Plans and Extras",
    metaDescription:
      "Bitdefender Total Security or ESET? Lab results from fall 2026, first-year and renewal prices, VPN, password manager and support compared.",
    shortAnswer:
      "Bitdefender Total Security and ESET did about equally well in the labs in fall 2026, so choose by what comes with the plan. Bitdefender includes a password manager and a small VPN allowance, for $109.99 a year for five devices after a $59.99 first year. ESET keeps its Essential plan to antivirus, a firewall and banking protection, and lets you pay for exactly the number of devices you have, from 1 to 10. ESET Internet Security is no longer sold by itself: it is now the Windows app in the ESET HOME Security plans.",
    verdict:
      "Choose Bitdefender Total Security if you want a password manager and one app for five devices, and support at any hour. Choose ESET if you have one or two devices, or prefer an antivirus with fewer extras around it. If you want a VPN without a data limit, neither plan compared here has one: you need Bitdefender Premium Security or ESET HOME Security Premium. Both offer 30 days to try it without a card. Look at the renewal price before you pay, because the first year is an offer.",
    quickAnswerTldr:
      "The lab results are nearly the same. Bitdefender Total Security includes more, such as a password manager. ESET's basic plan is simpler, and you choose how many devices to pay for.",
    quickAnswerKeyFact:
      "Both blocked 396 of 400 attacks in AV-Comparatives' July to October 2026 test, and both scored 18 out of 18 at AV-TEST in September and October 2026.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason:
      "Protection is level in both labs. It depends on the extras you want, the number of devices and the renewal price.",

    keyDifferences: {
      "Malware Detection Rate": {
        label: "False Alarms (AV-Comparatives, July to October 2026)",
        entityAValue: "1, with 396 of 400 attacks blocked (ADVANCED+ award)",
        entityBValue: "None, with 396 of 400 attacks blocked (ADVANCED+ award)",
        winner: "tie",
      },
      "System Performance Impact": {
        label: "Impact on PC Speed, Lower Is Better (AV-Comparatives, September 2026)",
        entityAValue: "Score of 8.7 (ADVANCED+ award)",
        entityBValue: "Score of 9.5 (ADVANCED+ award)",
        winner: "tie",
      },
      "Annual Premium Price (Single Device)": {
        label: "Yearly Price",
        entityAValue: "$109.99 a year for 5 devices, first year $59.99",
        entityBValue: "Essential: $49.99 for 1 device, $69.99 for 5, for the first year. No renewal price given",
        winner: "tie",
      },
      "24/7 Live Chat Support": {
        label: "Customer Support",
        entityAValue: "Day and night, according to Bitdefender",
        entityBValue: "US phone and chat on weekdays, 6am to 5pm Pacific time",
        winner: "a",
      },
      "VPN Data Limit (Free Tier)": {
        label: "VPN in the Plan Compared Here",
        entityAValue: "Total Security: 200 MB a day on each device",
        entityBValue: "Essential: none",
        winner: "a",
      },
      "Firewall Management Features": {
        label: "Password Manager",
        entityAValue: "Included (SecurePass)",
        entityBValue: "None for new customers; ESET stopped selling its own in October 2025",
        winner: "a",
      },
      "Number of Simultaneous Device Licenses": {
        label: "Devices per Plan",
        entityAValue: "5 for one person, or 25 for a family of five",
        entityBValue: "1 to 10, as you choose",
        winner: "tie",
      },
    },

    keepAttributeSlugs: ["free-vpn-daily-data-limit", "firewall-capability-level"],
    attributeNames: {
      "free-vpn-daily-data-limit": "VPN Without a Data Limit",
      "firewall-capability-level": "Firewall",
    },
    attributeUnits: { "free-vpn-daily-data-limit": null, "firewall-capability-level": null },
    attributes: {
      "free-vpn-daily-data-limit": {
        "Bitdefender Total Security": {
          valueText: "On Premium Security: $129.99 a year for 5 devices, first year $79.99",
          valueNumber: null,
          winner: false,
        },
        "ESET Internet Security": {
          valueText: "On the Premium plan: first year $49.59 for 1 device or $61.99 for 5, on offer. Works on 3 devices at a time if you cover up to 10",
          valueNumber: null,
          winner: false,
        },
      },
      "firewall-capability-level": {
        "Bitdefender Total Security": {
          valueText: "In the Windows app: watches what your apps connect to",
          valueNumber: null,
          winner: false,
        },
        "ESET Internet Security": { valueText: "From the Essential plan", valueNumber: null, winner: false },
      },
    },

    entityText: {
      "Bitdefender Total Security": {
        shortDesc: "Security suite for Windows, Mac, Android and iPhone, with a password manager and a small VPN allowance.",
        bestFor: "People with up to five devices who want a password manager and support at any hour in one plan.",
      },
      "ESET Internet Security": {
        shortDesc: "Antivirus with a firewall and banking protection. ESET Internet Security is now the Windows app in the ESET HOME Security plans.",
        bestFor: "People with one or two devices, and anyone who wants antivirus and a firewall without many extras.",
      },
    },
    prosCons: {
      "Bitdefender Total Security": {
        "99.7% malware detection rate (2025 AV-TEST certification)":
          "18 out of 18 points at AV-TEST (September and October 2026)",
        "Only 3-5% system performance impact during scans":
          "ADVANCED+ award for speed from AV-Comparatives (September 2026)",
        "Advanced ransomware protection with behavioral analysis": "Password manager included",
        "Included VPN with 200 MB daily allowance and no ad tracking":
          "VPN included, for up to 200 MB a day on each device",
        "Autopilot mode for hands-off security management": "Support day and night, according to Bitdefender",
        "Premium pricing at $59.99/year for single device (20% more expensive than ESET)":
          "Price nearly doubles: $59.99 in the first year, then $109.99",
        "24/7 live chat support limited to 9 AM - 9 PM EST, not truly round-the-clock":
          "No plan for one device: the smallest, Antivirus Plus, covers up to three, and parental control needs the Family plan",
      },
      "ESET Internet Security": {
        "Most affordable premium option at $39.99/year for single device":
          "You choose how many devices to pay for, from 1 to 10",
        "Genuine 24/7 live chat support across all time zones and regions":
          "18 out of 18 points at AV-TEST (September and October 2026)",
        "Advanced bidirectional firewall with network-layer protection":
          "Firewall and banking protection from the Essential plan",
        "Superior VPN with 500 MB daily allowance on free tier": "Free for 30 days without a card",
        "Stronger privacy controls including webcam protection and anti-tracking":
          "No false alarms in AV-Comparatives' July to October 2026 test",
        "98.2% malware detection rate (1.5 percentage points lower than Bitdefender)":
          "No VPN in the Essential plan, and no password manager for new customers",
        "7-9% system performance impact during full scans (higher than Bitdefender)":
          "ESET's US plan page gives no renewal price, and US phone support is closed at weekends",
      },
    },

    faqAnswers: {
      "Which antivirus is better for gaming?":
        "Neither has a clear lead. In AV-Comparatives' September 2026 speed test, Bitdefender had an impact score of 8.7 and ESET 9.5. Lower is better, and both earned the top award, ADVANCED+. AV-TEST gave both 6 out of 6 for performance in September and October 2026. These scores don't show frame rates in games.",
      "Is ESET cheaper than Bitdefender?":
        "It depends on the plan. For the first year, ESET Essential costs $49.99 for one device and $69.99 for five. Bitdefender Total Security costs $59.99 for five devices, then $109.99 a year. Its smaller Antivirus Plus covers up to three devices for $39.99, then $69.99. If you want a VPN without a data limit, ESET is cheaper for now: Premium is on offer at $61.99 for five devices (regular price $99.99), against $79.99 for Bitdefender Premium Security, which then costs $129.99. ESET gives no renewal figure. We read ESET's prices on December 31, 2026.",
      "Which has better customer support?":
        "Bitdefender's hours are longer. It says it's there to help day and night. ESET's US support answers by phone and chat on weekdays, from 6am to 5pm Pacific time, and by email.",
      "Does either include a VPN?":
        "Bitdefender Total Security includes one with a limit of 200 MB a day on each device, enough for light browsing. For no limit, you need Premium Security, at $129.99 a year after a $79.99 first year. ESET's Essential plan has no VPN. ESET HOME Security Premium has one without a data limit, for three devices at a time if the plan covers up to 10.",
      "Which is better for privacy?":
        "It depends on what you mean by privacy. Bitdefender Total Security warns you if your details turn up in a leak, guards your webcam and microphone, and stores passwords. ESET puts encryption of your files and its VPN in the Premium plan, and identity protection in Ultimate. Both have a firewall.",
    },

    sources: [
      { claim: "Bitdefender: Total Security at $59.99 for the first year, $109.99 without the offer, 5 or 25 devices, 200 MB a day of VPN, password manager, 30-day trial", url: BITDEFENDER_TS },
      { claim: "Bitdefender: the crossed-out price is the renewal price; Premium Security at $79.99, then $129.99, with unlimited VPN", url: BITDEFENDER_PLANS },
      { claim: "Bitdefender: firewall and what else is in the Windows app", url: BITDEFENDER_FEATURES },
      { claim: "Bitdefender: support day and night", url: BITDEFENDER_SUPPORT },
      { claim: "ESET: plans and US prices for one year on December 31, 2026, 1 to 10 devices, VPN and its connections, 30-day trial without a card", url: ESET_PLANS },
      { claim: "ESET: the price is valid for the first term only, and what each plan adds", url: ESET_PRICE_NOTE },
      { claim: "ESET: ESET Internet Security is the Windows app of ESET HOME Security Essential; VPN from Premium", url: ESET_PORTAL },
      { claim: "ESET: sale of its password manager ended on October 21, 2025, with no replacement", url: ESET_PASSWORDS },
      { claim: "ESET: US support by phone and chat, weekdays from 6am to 5pm Pacific time", url: ESET_SUPPORT },
      { claim: "AV-TEST: 6 of 6 for protection, performance and usability for Bitdefender Total Security and ESET Security Ultimate, September and October 2026", url: AVTEST },
      { claim: "AV-Comparatives: attacks blocked and false alarms, July to October 2026 (tested: Total Security and ESET HOME Security Essential)", url: AVC_REAL },
      { claim: "AV-Comparatives: impact on PC speed, September 2026 (the same two products)", url: AVC_SPEED },
    ],
    retiredClaims: ["99.7%", "98.2%", "3-5%", "7-9%", "$39.99/year", "500 MB", "9 AM", "33%", "$20 less", "application-level", "network-layer", "Autopilot"],
  },
};
