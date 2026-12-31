// ESET vs Kaspersky (/compare/eset-vs-kaspersky), checked Dec 31, 2026.
//
// The page never said that Kaspersky can't be sold or updated in the United States since
// September 29, 2024. It quoted AV-TEST detection rates, CPU, memory and scan times that we
// can't find at AV-TEST, invented support response times, and dollar prices for products
// that are no longer sold under those names: ESET Internet Security is now the Windows app
// inside the ESET HOME Security plans, and Kaspersky Internet Security was replaced by
// Standard, Plus and Premium. ESET's US prices are filled in by script and couldn't be read.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const BAN = "https://www.bis.gov/kaspersky";
const BAN_PRESS = "https://www.bis.gov/press-release/commerce-department-prohibits-russian-kaspersky-software-u.s.-customers";
const ESET_PLANS = "https://www.eset.com/us/home/protection-plans/";
const ESET_PRICE_NOTE = "https://www.eset.com/us/shopping-ads-essential-v2/";
const ESET_PORTAL = "https://help.eset.com/home_eset/en-US/products_features.html";
const ESET_PASSWORDS = "https://support-eol.eset.com/en/pwm_discontinuing.html";
const ESET_SUPPORT = "https://www.eset.com/us/support/contact/";
const ESET_IPHONE = "https://www.eset.com/us/home/mobile-security-ios/";
const ESET_ANDROID = "https://play.google.com/store/apps/details?id=com.eset.ems2.gp";
const KASPERSKY_PRICES = "https://me-en.kaspersky.com/resource-center/buy-and-renew/renew-kaspersky";
const KASPERSKY_COMPARE = "https://support.kaspersky.com/help/Kaspersky/Win21.20/en-US/152975.htm";
const KASPERSKY_UK = "https://www.kaspersky.co.uk/home-security";
const KASPERSKY_ANDROID = "https://www.kaspersky.com/blog/how-to-install-kaspersky-apps-from-alternative-stores/52889/";
const AVTEST = "https://www.av-test.org/en/antivirus/home-windows/";
const AVC_REAL = "https://av-comparatives.org/tests/real-world-protection-test-july-october-2026/";
const AVC_SPEED = "https://av-comparatives.org/tests/performance-test-september-2026/";

export const ESET_VS_KASPERSKY: Record<string, CompareContentOverride> = {
  "eset-vs-kaspersky": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    entityNames: { "ESET Internet Security": "ESET", "Kaspersky Internet Security": "Kaspersky" },
    metaTitle: "ESET vs Kaspersky 2026: US Ban, Lab Tests and Plans",
    metaDescription:
      "Kaspersky can't be sold or updated in the United States. How ESET compares on lab tests, PC speed, VPN, passwords, plans and support.",
    shortAnswer:
      "Kaspersky has not been allowed to sell its software to new customers in the United States since July 20, 2024, or to update it there since September 29, 2024, by order of the US Commerce Department. So in the US, only ESET is an option. Elsewhere, both do well in the labs: each scored 18 out of 18 at AV-TEST in September and October 2026. Kaspersky had less effect on PC speed in AV-Comparatives' test, and its Plus plan adds a VPN and a password manager. Both have new plan names: ESET Internet Security is now part of ESET HOME Security, and Kaspersky Internet Security was replaced by Standard, Plus and Premium.",
    verdict:
      "Choose ESET if you live in the United States, or if you want antivirus, a firewall and banking protection without many extras. Kaspersky is only a choice outside the US, where sales are allowed. There it suits people who want a VPN and a password manager in one plan. The US Commerce Department gave its reasons for the ban: Kaspersky is subject to the Russian government's jurisdiction, and its software has broad access to customers' data. Wherever you live, weigh that and check what your own country's authorities advise.",
    quickAnswerTldr:
      "Kaspersky can't be sold or updated in the United States, under a ban in full force since September 29, 2024, so US buyers can only pick ESET. In other countries, the lab results are close, and Kaspersky's Plus plan includes more extras.",
    quickAnswerKeyFact:
      "Both scored 18 out of 18 at AV-TEST in September and October 2026. In AV-Comparatives' July to October 2026 test, Kaspersky blocked 398 of 400 attacks and ESET 396.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason:
      "In the US, the ban decides it. Elsewhere, it depends on whether you want a VPN and a password manager in the plan, and on how you weigh the reasons for the US ban.",

    keyDifferences: {
      "System Performance Impact (CPU usage during scan)": {
        label: "Impact on PC Speed, Lower Is Better (AV-Comparatives, September 2026)",
        entityAValue: "Score of 9.5 (ADVANCED+ award)",
        entityBValue: "Score of 3.3 (ADVANCED+ award)",
        winner: "b",
      },
      "Malware Detection Rate": {
        label: "Attacks Blocked (AV-Comparatives, July to October 2026)",
        entityAValue: "99.0% of 400, with no false alarms (ADVANCED+ award)",
        entityBValue: "99.5% of 400, with 2 false alarms (ADVANCED+ award)",
        winner: "tie",
      },
      "Full System Scan Time (1TB drive)": {
        label: "Sold in the United States",
        entityAValue: "Yes",
        entityBValue: "No: new sales banned since July 20, 2024, updates since September 29, 2024",
        winner: "a",
      },
      "Annual License Cost (Single User, Home)": {
        label: "Yearly Price",
        entityAValue: "Essential: $49.99 for 1 device, $69.99 for 5, for the first year. No renewal price given",
        entityBValue: "Not sold in the US. On its Middle East site, Plus for 1 device renews at $42.99 a year",
        winner: "tie",
      },
      "Bundled Features (VPN + Password Manager)": {
        label: "Extras in the Basic Plan",
        entityAValue: "Essential: firewall, banking protection, and protection for your Wi-Fi network",
        entityBValue: "Standard: firewall, payment protection, and tools that clean up and speed up a PC",
        winner: "tie",
      },
      "Customer Support Response Time": {
        label: "Customer Support",
        entityAValue: "US phone and chat on weekdays, 6am to 5pm Pacific time",
        entityBValue: "Remote help day and night on the Premium plan",
        winner: "tie",
      },
      "Memory Usage (Idle state)": {
        label: "Android App",
        entityAValue: "In Google Play",
        entityBValue: "Not in Google Play: from the Samsung, Huawei or Vivo store, or Kaspersky's website",
        winner: "a",
      },
    },

    keepAttributeSlugs: ["vpn-included-in-base-tier", "password-manager-included"],
    attributeNames: {
      "vpn-included-in-base-tier": "VPN",
      "password-manager-included": "Password Manager",
    },
    attributes: {
      "vpn-included-in-base-tier": {
        "ESET Internet Security": {
          valueText: "From the Premium plan, without a data limit",
          valueNumber: null,
          winner: false,
        },
        "Kaspersky Internet Security": {
          valueText: "From the Plus plan, without a data limit",
          valueNumber: null,
          winner: false,
        },
      },
      "password-manager-included": {
        "ESET Internet Security": {
          valueText: "None for new customers; ESET stopped selling its own in October 2025",
          valueNumber: null,
          winner: false,
        },
        "Kaspersky Internet Security": { valueText: "From the Plus plan", valueNumber: null, winner: true },
      },
    },

    entityText: {
      "ESET Internet Security": {
        shortDesc: "Antivirus with a firewall and banking protection. ESET Internet Security is now the Windows app in the ESET HOME Security plans.",
        bestFor: "People in the US, and anyone who wants antivirus and a firewall without many extras.",
      },
      "Kaspersky Internet Security": {
        shortDesc: "Antivirus from Russia, sold as Standard, Plus and Premium. Plus follows Kaspersky Internet Security. Sales and updates are banned in the United States.",
        bestFor: "People outside the US who want a VPN and a password manager in one plan.",
      },
    },
    prosCons: {
      "ESET Internet Security": {
        "8-12% CPU usage during scans (significantly lower than competitors)":
          "Sold and updated in the United States",
        "42-minute full system scan on 1TB drives":
          "18 out of 18 points at AV-TEST (September and October 2026)",
        "85-95 MB memory footprint in idle state":
          "No false alarms in AV-Comparatives' July to October 2026 test",
        "Minimal system slowdown reported by users":
          "ADVANCED+ award for speed from AV-Comparatives (September 2026)",
        "Strong 99.2% malware detection rate (2025 AV-TEST)":
          "Free for 30 days without a card",
        "Requires separate purchases for VPN and password manager features":
          "No VPN in the Essential plan, and no password manager for new customers",
        "$49.99 annual cost is higher than Kaspersky entry tier":
          "ESET's US plan page gives no renewal price, and US phone support is closed at weekends",
      },
      "Kaspersky Internet Security": {
        "99.8% malware detection rate (highest in 2025 AV-TEST)":
          "18 out of 18 points at AV-TEST (September and October 2026)",
        "Premium tier includes VPN and password manager bundled (2026)":
          "VPN and password manager from the Plus plan",
        "2-3 hour customer support response time": "Remote help day and night on the Premium plan",
        "$39.99 annual entry price (lower than ESET base)":
          "Low impact on PC speed: a score of 3.3 at AV-Comparatives (September 2026)",
        "Advanced behavioral analysis and ransomware protection":
          "Clean-up and speed tools in every plan",
        "15-18% CPU usage during scans (higher system resource consumption)":
          "Banned in the United States: no new sales since July 20, 2024, no updates since September 29, 2024",
        "68-minute full system scan on 1TB drives (significantly slower than ESET)":
          "Its Android app isn't in Google Play",
      },
    },

    faqAnswers: {
      "What is the price difference between ESET and Kaspersky?":
        "There is no US price to compare, because Kaspersky can't be sold in the United States. On December 31, 2026, ESET's US prices for one year were $49.99 for one device to $69.99 for five on Essential. Premium was on offer at $49.59 to $61.99 (regular price $79.99 to $99.99), so it cost less than Essential. Ultimate was on offer at $89.99 for five devices (regular price $179.99). ESET gives no renewal figure, so check it before you pay. Kaspersky's Middle East site lists renewal prices in dollars for one device, as of October 15, 2026: $29.99 a year for Standard, $42.99 for Plus and $48.99 for Premium. Its first year of Premium costs $40.99 there. Prices differ by country.",
      "Which antivirus is better for older computers with limited resources?":
        "The lab results favor Kaspersky slightly, but it can't be sold in the US. In AV-Comparatives' September 2026 test, it had an impact score of 3.3 and ESET 9.5. Lower is better, and both earned the top award, ADVANCED+. That test ran on a fast computer, so an old one may behave differently. ESET has a 30-day trial that needs no card, so you can try it on your own PC.",
      "Does Kaspersky include VPN and password manager without extra cost?":
        "Yes, from the Plus plan. The basic Standard plan has neither. Kaspersky sells none of its plans in the United States. At ESET, the VPN starts with the Premium plan. ESET stopped selling its password manager in October 2025 and says it won't release a new one.",
      "Which has better malware detection accuracy?":
        "They are very close. In AV-Comparatives' test from July to October 2026, Kaspersky blocked 398 of 400 attacks and ESET 396. Kaspersky raised 2 false alarms and ESET none. AV-TEST gave both the full 6 out of 6 for protection in September and October 2026. An antivirus also needs regular updates, and Kaspersky may not send them to users in the United States.",
      "Which offers faster customer support?":
        "Neither company promises a response time on the pages we read. ESET answers by phone and chat in the US on weekdays, from 6am to 5pm Pacific time. Kaspersky lists remote help day and night, but only on its Premium plan, and it no longer sells in the US.",
    },
    fanoutFaqs: [
      {
        question: "Is Kaspersky banned in the United States?",
        answer:
          "Yes. Kaspersky may not sell its antivirus software in the United States, or to US persons, and has not been allowed to send updates since September 29, 2024. New sales had to stop on July 20, 2024. The US Commerce Department says people who keep using it face no legal penalty, but take on the security risk themselves. It advises them to move to another product.",
      },
    ],

    sources: [
      { claim: "US Commerce Department: no Kaspersky sales from July 20, 2024, no updates or resale after September 29, 2024", url: BAN },
      { claim: "US Commerce Department: its reasons, no penalty for people who keep using Kaspersky, and its advice to switch", url: BAN_PRESS },
      { claim: "ESET: plans and US prices for one year on December 31, 2026, 1 to 10 devices, VPN from Premium, 30-day trial without a card", url: ESET_PLANS },
      { claim: "ESET: the price is valid for the first term only", url: ESET_PRICE_NOTE },
      { claim: "ESET: ESET Internet Security is the Windows app of ESET HOME Security Essential; VPN from Premium", url: ESET_PORTAL },
      { claim: "ESET: sale of its password manager ended on October 21, 2025, with no replacement", url: ESET_PASSWORDS },
      { claim: "ESET: US support by phone and chat, weekdays from 6am to 5pm Pacific time", url: ESET_SUPPORT },
      { claim: "ESET: what its Android and iPhone apps do", url: ESET_IPHONE },
      { claim: "ESET: its Android app in Google Play", url: ESET_ANDROID },
      { claim: "Kaspersky: new names of its old products, renewal prices in dollars on October 15, 2026", url: KASPERSKY_PRICES },
      { claim: "Kaspersky: what Standard, Plus and Premium include", url: KASPERSKY_COMPARE },
      { claim: "Kaspersky: unlimited VPN from Plus, remote support day and night on Premium", url: KASPERSKY_UK },
      { claim: "Kaspersky: Android apps not available in Google Play, and where to get them", url: KASPERSKY_ANDROID },
      { claim: "AV-TEST: 6 of 6 for protection, performance and usability for ESET Security Ultimate and Kaspersky Premium, September and October 2026", url: AVTEST },
      { claim: "AV-Comparatives: attacks blocked and false alarms, July to October 2026 (tested: ESET HOME Security Essential and Kaspersky Premium)", url: AVC_REAL },
      { claim: "AV-Comparatives: impact on PC speed, September 2026 (the same two products)", url: AVC_SPEED },
    ],
    retiredClaims: ["42 min", "68 min", "99.8%", "99.2%", "8-12%", "15-18%", "85-95 MB", "120-140 MB", "$39.99", "4-6 hour", "2-3 hour", "10% lower CPU"],
  },
};
