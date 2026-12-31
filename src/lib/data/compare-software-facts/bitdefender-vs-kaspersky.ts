// Bitdefender vs Kaspersky (/compare/bitdefender-vs-kaspersky), checked Dec 31, 2026.
//
// The page only hinted at "restrictions". Kaspersky can't be sold or updated in the United
// States since September 29, 2024. It is not banned from sale in the UK: Kaspersky's UK shop is open.
// Detection rates, CPU figures, "threat sources", response times and "350+ reviews" had no
// source; "unlimited devices" was wrong (Total Security covers 5 or 25); both prices were
// wrong, and Kaspersky Internet Security was replaced by Standard, Plus and Premium.
// Bitdefender's first-year price is an offer: it was $49.99 on December 9, 2026.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const BAN = "https://www.bis.gov/kaspersky";
const BAN_PRESS = "https://www.bis.gov/press-release/commerce-department-prohibits-russian-kaspersky-software-u.s.-customers";
const BITDEFENDER_TS = "https://www.bitdefender.com/en-us/consumer/total-security";
const BITDEFENDER_PLANS = "https://www.bitdefender.com/en-us/consumer/individual";
const BITDEFENDER_SUPPORT = "https://www.bitdefender.com/consumer/support/";
const KASPERSKY_PRICES = "https://me-en.kaspersky.com/resource-center/buy-and-renew/renew-kaspersky";
const KASPERSKY_COMPARE = "https://support.kaspersky.com/help/Kaspersky/Win21.20/en-US/152975.htm";
const KASPERSKY_UK = "https://www.kaspersky.co.uk/home-security";
const KASPERSKY_ANDROID = "https://www.kaspersky.com/blog/how-to-install-kaspersky-apps-from-alternative-stores/52889/";
const AVTEST = "https://www.av-test.org/en/antivirus/home-windows/";
const AVC_REAL = "https://av-comparatives.org/tests/real-world-protection-test-july-october-2026/";
const AVC_SPEED = "https://av-comparatives.org/tests/performance-test-september-2026/";

export const BITDEFENDER_VS_KASPERSKY: Record<string, CompareContentOverride> = {
  "bitdefender-vs-kaspersky": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    entityNames: { "Kaspersky Internet Security": "Kaspersky" },
    metaTitle: "Bitdefender vs Kaspersky 2026: US Ban, Lab Tests and Prices",
    metaDescription:
      "Kaspersky can't be sold or updated in the United States. How Bitdefender compares on lab tests, PC speed, VPN, devices and yearly price.",
    shortAnswer:
      "Kaspersky has not been allowed to sell its software to new customers in the United States since July 20, 2024, or to update it there since September 29, 2024, by order of the US Commerce Department. So in the US, only Bitdefender is an option. Elsewhere, the two are close in the labs: each scored 18 out of 18 at AV-TEST in September and October 2026, and Kaspersky had less effect on PC speed in AV-Comparatives' test. Bitdefender Total Security costs $109.99 a year for five devices, after a $59.99 first year. Kaspersky Internet Security was replaced by three plans: Standard, Plus and Premium.",
    verdict:
      "Choose Bitdefender if you live in the United States, or if you want a password manager and cover for five devices in one plan. Kaspersky is only a choice outside the US, where sales are allowed. There it suits people who want a VPN without a data limit, which its Plus plan includes. The US Commerce Department gave its reasons for the ban: Kaspersky is subject to the Russian government's jurisdiction, and its software has broad access to customers' data. Wherever you live, weigh that and check what your own country's authorities advise.",
    quickAnswerTldr:
      "Kaspersky can't be sold or updated in the United States, under a ban in full force since September 29, 2024, so US buyers can only pick Bitdefender. In other countries, the lab results are close, and Kaspersky's Plus plan has the VPN without a data limit.",
    quickAnswerKeyFact:
      "Both scored 18 out of 18 at AV-TEST in September and October 2026. In AV-Comparatives' July to October 2026 test, Kaspersky blocked 398 of 400 attacks and Bitdefender 396.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason:
      "In the US, the ban decides it. Elsewhere, it depends on the VPN, the number of devices, and how you weigh the reasons for the US ban.",

    keyDifferences: {
      "Malware Detection Rate (2025)": {
        label: "Attacks Blocked (AV-Comparatives, July to October 2026)",
        entityAValue: "99.0% of 400, with 1 false alarm (ADVANCED+ award)",
        entityBValue: "99.5% of 400, with 2 false alarms (ADVANCED+ award)",
        winner: "tie",
      },
      "System Performance Impact": {
        label: "Impact on PC Speed, Lower Is Better (AV-Comparatives, September 2026)",
        entityAValue: "Score of 8.7 (ADVANCED+ award)",
        entityBValue: "Score of 3.3 (ADVANCED+ award)",
        winner: "b",
      },
      "Annual Premium Subscription Cost (USD)": {
        label: "Yearly Price",
        entityAValue: "$109.99 a year for 5 devices, first year $59.99",
        entityBValue: "Not sold in the US. On its Middle East site, Plus for 1 device renews at $42.99 a year",
        winner: "tie",
      },
      "Countries with Operational Restrictions (2026)": {
        label: "Sold in the United States",
        entityAValue: "Yes",
        entityBValue: "No: new sales banned since July 20, 2024, updates since September 29, 2024",
        winner: "a",
      },
      "Number of Threat Intelligence Sources": {
        label: "VPN",
        entityAValue: "200 MB a day on each device; no limit on Premium Security",
        entityBValue: "No data limit, from the Plus plan",
        winner: "b",
      },
      "Available Devices (Multi-Device License)": {
        label: "Devices per Plan",
        entityAValue: "5 for one person, or 25 for a family of five",
        entityBValue: "1, 3, 5 or 10 on Standard and Plus, and up to 20 on Premium",
        winner: "tie",
      },
      "Zero-Day Vulnerability Response Time": {
        label: "Customer Support",
        entityAValue: "Day and night, according to Bitdefender",
        entityBValue: "Remote help day and night on the Premium plan",
        winner: "tie",
      },
    },

    keepAttributeSlugs: ["ransomware-protection-features"],
    attributeNames: { "ransomware-protection-features": "Password Manager" },
    attributeUnits: { "ransomware-protection-features": null },
    attributes: {
      "ransomware-protection-features": {
        "Bitdefender Total Security": { valueText: "Included (SecurePass)", valueNumber: null, winner: false },
        "Kaspersky Internet Security": {
          valueText: "From the Plus plan, not on Standard",
          valueNumber: null,
          winner: false,
        },
      },
    },

    entityText: {
      "Bitdefender Total Security": {
        shortDesc: "Security suite for Windows, Mac, Android and iPhone, with a password manager and a small VPN allowance.",
        bestFor: "People in the US, and anyone who wants a password manager and cover for five devices in one plan.",
      },
      "Kaspersky Internet Security": {
        shortDesc: "Antivirus from Russia, sold as Standard, Plus and Premium. Plus follows Kaspersky Internet Security. Sales and updates are banned in the United States.",
        bestFor: "People outside the US who want a VPN without a data limit in the same plan.",
      },
    },
    prosCons: {
      "Bitdefender Total Security": {
        "Highest independent malware detection accuracy at 99.99% (2025 AV-TEST results)":
          "18 out of 18 points at AV-TEST (September and October 2026)",
        "Lightest system resource usage at 3-5% CPU overhead, preserving gaming and work performance":
          "ADVANCED+ award for speed from AV-Comparatives (September 2026)",
        "Most affordable premium plan at $39.99/year for unlimited device coverage":
          "Password manager included",
        "Fully available in US, UK, EU, and all major Western markets without regulatory restrictions":
          "Sold and updated in the United States",
        "Advanced ransomware protection with automatic file rollback capability":
          "Support day and night, according to Bitdefender",
        "Smaller global threat intelligence network with 1200+ sources vs Kaspersky's 1600+":
          "Its VPN stops at 200 MB a day on each device",
        "Slower zero-day response time averaging 2-4 hours compared to 1-3 hours":
          "Price nearly doubles: $59.99 in the first year, then $109.99",
        "Less transparent regarding data storage locations and government data request processes":
          "Slowed the test PC more than Kaspersky in AV-Comparatives' September 2026 test",
      },
      "Kaspersky Internet Security": {
        "Industry-leading zero-day threat response time of 1-3 hours on average":
          "18 out of 18 points at AV-TEST (September and October 2026)",
        "Largest threat intelligence network with 1600+ global sources for proactive threat detection":
          "Low impact on PC speed: a score of 3.3 at AV-Comparatives (September 2026)",
        "Transparent data handling policies with server locations disclosed in annual transparency reports":
          "VPN without a data limit from the Plus plan",
        "Advanced parental controls and banking protection features built-in":
          "Payment protection and clean-up tools in every plan",
        "Established 25+ year track record in enterprise threat detection and response":
          "Remote help day and night on the Premium plan",
        "Significantly higher system overhead at 7-10% CPU usage, impacting gaming and performance-critical applications":
          "The basic Standard plan has no VPN and no password manager",
        "Restricted or unavailable in US, UK, and multiple EU countries due to geopolitical and regulatory concerns (2026)":
          "Banned in the United States: no new sales since July 20, 2024, no updates since September 29, 2024",
        "More expensive at $49.99/year compared to Bitdefender's $39.99/year, with device limits on consumer plans":
          "Its Android app isn't in Google Play",
      },
    },

    faqAnswers: {
      "Which antivirus is better for gaming and performance-sensitive tasks?":
        "In the lab, Kaspersky slows a PC less, but it can't be sold in the US. In AV-Comparatives' September 2026 speed test, it had an impact score of 3.3 and Bitdefender 8.7. Lower is better, and both earned the top award, ADVANCED+. AV-TEST gave both 6 out of 6 for performance in September and October 2026. These scores don't show frame rates in games.",
      "Can I use Kaspersky in the United States or UK in 2026?":
        "In the United States you can't buy it, and Kaspersky has not been allowed to send updates there since September 29, 2024. The US Commerce Department says people who keep using it face no legal penalty, but take on the security risk themselves, and advises them to switch. The US ban doesn't apply to shops in the UK. Kaspersky's UK website still offers its Standard, Plus and Premium plans. Check what your own country's authorities advise before you buy.",
      "Which antivirus detects malware more effectively?":
        "They are very close. In AV-Comparatives' test from July to October 2026, Kaspersky blocked 398 of 400 attacks and Bitdefender 396. Kaspersky raised 2 false alarms and Bitdefender 1. AV-TEST gave both the full 6 out of 6 for protection in September and October 2026. An antivirus also needs regular updates, and Kaspersky may not send them to users in the United States.",
      "How quickly do these antivirus programs respond to new zero-day exploits?":
        "We found no independent figure in hours for either. What labs do measure is protection against new attacks. AV-TEST gave both 6 out of 6 for protection in September and October 2026. In the US, Kaspersky may not send any updates, so it can't keep up with new threats there.",
      "Which is more cost-effective for protecting multiple devices?":
        "In the US, Bitdefender is the only one of the two you can buy. Total Security costs $109.99 a year for five devices after a $59.99 first year. The family version covers five people and 25 devices, for $139.99 a year after a $79.99 first year. Kaspersky's prices differ by country. Its Middle East site lists renewal prices in dollars for one device, as of October 15, 2026: $29.99 a year for Standard, $42.99 for Plus and $48.99 for Premium.",
    },

    sources: [
      { claim: "US Commerce Department: no Kaspersky sales from July 20, 2024, no updates or resale after September 29, 2024", url: BAN },
      { claim: "US Commerce Department: its reasons, no penalty for people who keep using Kaspersky, and its advice to switch", url: BAN_PRESS },
      { claim: "Bitdefender: Total Security at $59.99 for the first year, $109.99 without the offer; family version $79.99 and $139.99; 200 MB a day of VPN; password manager", url: BITDEFENDER_TS },
      { claim: "Bitdefender: the crossed-out price is the renewal price; unlimited VPN from Premium Security", url: BITDEFENDER_PLANS },
      { claim: "Bitdefender: support day and night", url: BITDEFENDER_SUPPORT },
      { claim: "Kaspersky: new names of its old products, devices per plan, renewal prices in dollars on October 15, 2026", url: KASPERSKY_PRICES },
      { claim: "Kaspersky: what Standard, Plus and Premium include", url: KASPERSKY_COMPARE },
      { claim: "Kaspersky: plans offered in the UK, unlimited VPN from Plus, remote support day and night on Premium", url: KASPERSKY_UK },
      { claim: "Kaspersky: Android apps not available in Google Play, and where to get them", url: KASPERSKY_ANDROID },
      { claim: "AV-TEST: 6 of 6 for protection, performance and usability for Bitdefender Total Security and Kaspersky Premium, September and October 2026", url: AVTEST },
      { claim: "AV-Comparatives: attacks blocked and false alarms, July to October 2026 (tested: Total Security and Kaspersky Premium)", url: AVC_REAL },
      { claim: "AV-Comparatives: impact on PC speed, September 2026 (the same two products)", url: AVC_SPEED },
    ],
    retiredClaims: ["99.99%", "99.95%", "3-5%", "7-10%", "$39.99", "$49.99", "1200+", "1600+", "2-4 hours", "1-3 hours", "350+", "unlimited devices", "50% less", "Restricted/unavailable"],
  },
};
