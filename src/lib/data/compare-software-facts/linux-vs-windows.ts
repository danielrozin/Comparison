// Linux vs Windows (/compare/linux-vs-windows), checked Dec 31, 2026.
//
// The page gave shares, vulnerability counts, app totals and driver percentages without a
// source (3.8% and 73% of desktops, 96% of cloud servers, "5+ million titles", "150-200
// vulnerabilities"). It put Windows 11 Pro at $120 to $200 and Ubuntu's memory at 512 MB to
// 2 GB. It never said which Linux it meant, nor that Windows 10 is out of support.
//
// Linux has many versions: prices, requirements and support terms here are Ubuntu Desktop's.
// The StatCounter figures are for November 2026. Read them again when the page is refreshed.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const STATCOUNTER = "https://gs.statcounter.com/os-market-share/desktop/worldwide";
const AZURE_LINUX = "https://azure.microsoft.com/en-us/products/virtual-machines/linux";
const UBUNTU_ABOUT = "https://ubuntu.com/about?format=md";
const UBUNTU_DOWNLOAD = "https://ubuntu.com/download/desktop";
const UBUNTU_INSTALL = "https://ubuntu.com/os/docs/latest/tutorial/install-ubuntu/install-ubuntu-desktop/";
const UBUNTU_APPS = "https://ubuntu.com/desktop/docs/en/latest/how-to/software/install-an-application/";
const WINDOWS_HOME = "https://www.microsoft.com/en-us/d/windows-11-home/dg7gmgf0krt0";
const WINDOWS_PRO = "https://www.microsoft.com/en-us/d/windows-11-pro/dg7gmgf0d8h4";
const WINDOWS_SPECS = "https://www.microsoft.com/en-us/windows/windows-11-specifications";
const WINDOWS_UPGRADE = "https://www.microsoft.com/en-us/windows/get-windows-11";
const WINDOWS_RELEASES = "https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information";
const WINDOWS_10_END =
  "https://support.microsoft.com/en-us/windows/deployment/updates-lifecycle/windows-10-support-has-ended-on-october-14-2025";
const WINDOWS_10_ESU = "https://www.microsoft.com/en-us/windows/extended-security-updates?r=1";
const OFFICE_SYSTEMS =
  "https://support.microsoft.com/en-us/office/system-requirements/system-requirements-for-microsoft-365-for-business-education-and-government-use";
const PROTON = "https://partner.steamgames.com/doc/steamdeck/proton";
const PHONE_LINK = "https://support.microsoft.com/en-us/windows/apps/phonelink/phone-link-requirements-and-setup";
const G2 = "https://www.g2.com/compare/ubuntu-vs-windows-11";
const G2_WORDS = "https://www.g2.com/compare/ubuntu-desktop-vs-windows-11";

const LINUX_SHARE = "6.12% (StatCounter, November 2026)";
const WINDOWS_SHARE = "75.97% (StatCounter, November 2026)";
const LINUX_CLOUD = "More than 60% of customer cores in Azure, Microsoft's own cloud";
const WINDOWS_CLOUD = "Less than 40% of customer cores in Azure";
const LINUX_PRICE = "$0 for Ubuntu";
const WINDOWS_PRICE = "$139 for Home or $199.99 for Pro, if the PC needs a new license";

export const LINUX_VS_WINDOWS: Record<string, CompareContentOverride> = {
  "linux-vs-windows": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaTitle: "Linux vs Windows 2026: Cost, Apps, Games and Support",
    metaDescription:
      "Linux or Windows 11? Prices, system requirements, Office, games and update periods compared, with Ubuntu as the Linux example.",
    shortAnswer:
      "Windows 11 is the easier choice if you need Microsoft's desktop apps or games with strict anti-cheat. Linux costs nothing, comes in many versions and can be tried from a USB stick, but you give up some apps and learn new habits. On desktops, StatCounter puts Windows at 75.97% and Linux at 6.12% worldwide in November 2026. In the cloud it turns around: Microsoft says more than 60% of customer cores in Azure run Linux. Where this page needs one Linux to compare, it uses Ubuntu Desktop.",
    verdict:
      "Choose Windows 11 if your work depends on Microsoft 365 desktop apps, if you play online games that need kernel-level anti-cheat, or if you want what most PC users already know. Choose Linux if you want a free system, build software or run servers, or have a PC that Windows 11 won't accept. Ubuntu can be tried from a USB stick without changing the computer, so test your printer, Wi-Fi and main apps before you decide. If you are still on Windows 10, its support ended on October 14, 2025.",
    quickAnswerTldr:
      "Windows 11 suits people who need Microsoft's desktop apps and the widest choice of games. Linux suits people who want a free system, developers and servers. Try Ubuntu from a USB stick before you switch.",
    quickAnswerKeyFact:
      "StatCounter measured Windows at 75.97% and Linux at 6.12% of desktop use worldwide in November 2026. In Azure, Microsoft's own cloud, more than 60% of customer cores run Linux.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason: "It depends on your apps: Windows for Microsoft 365 desktop apps and more games, Linux for cost, servers and older PCs.",

    keyDifferences: {
      "Global Market Share (Desktop/Laptop)": {
        label: "Share of Desktop Use Worldwide",
        entityAValue: LINUX_SHARE,
        entityBValue: WINDOWS_SHARE,
        winner: "b",
      },
      "Cloud Server Market Share": { label: "Use in the Cloud", entityAValue: LINUX_CLOUD, entityBValue: WINDOWS_CLOUD, winner: "a" },
      "Licensing Cost": { entityAValue: LINUX_PRICE, entityBValue: WINDOWS_PRICE, winner: "a" },
      "Available Software Titles": {
        label: "Microsoft 365 Desktop Apps",
        entityAValue: "Not on Microsoft's list of supported systems; use them in a browser",
        entityBValue: "Supported on Windows 11",
        winner: "b",
      },
      "Security Vulnerabilities per Year": {
        label: "How Long One Version Gets Free Updates",
        entityAValue: "Five years for Ubuntu 26.04 LTS",
        entityBValue: "24 months for each yearly version of Home and Pro",
        winner: "a",
      },
      "Learning Curve for Beginners": {
        entityAValue: "New names and apps to learn; G2's reviewers find typed commands hard at first",
        entityBValue: "Rated easier to use and set up than Ubuntu by G2's reviewers",
        winner: "b",
      },
      "Hardware Support Out-of-Box": {
        label: "What the PC Needs",
        entityAValue: "Ubuntu 26.04 LTS: 2 GHz dual-core processor, 6 GB of memory, 25 GB of space",
        entityBValue: "Windows 11: compatible 64-bit processor, TPM 2.0, 4 GB of memory, 64 GB of storage",
        winner: "tie",
      },
    },

    keepAttributeSlugs: [
      "global-desktop-operating-system-market-share",
      "cloud-server-operating-system-market-dominance",
      "total-cost-of-ownership-single-user-3-years-",
      "minimum-ram-requirement-base-installation-",
    ],
    attributeNames: {
      "cloud-server-operating-system-market-dominance": "Share of Customer Cores in Azure",
      "total-cost-of-ownership-single-user-3-years-": "License Price",
    },
    attributeUnits: {
      "global-desktop-operating-system-market-share": null,
      "cloud-server-operating-system-market-dominance": null,
      "minimum-ram-requirement-base-installation-": null,
    },
    attributes: {
      "global-desktop-operating-system-market-share": {
        Linux: { valueText: LINUX_SHARE, valueNumber: 6.12, winner: false },
        Windows: { valueText: WINDOWS_SHARE, valueNumber: 75.97, winner: true },
      },
      "cloud-server-operating-system-market-dominance": {
        Linux: { valueText: LINUX_CLOUD, valueNumber: null, winner: true },
        Windows: { valueText: WINDOWS_CLOUD, valueNumber: null, winner: false },
      },
      "total-cost-of-ownership-single-user-3-years-": {
        Linux: { valueText: LINUX_PRICE, valueNumber: 0, winner: true },
        Windows: { valueText: WINDOWS_PRICE, valueNumber: 139, winner: false },
      },
      "minimum-ram-requirement-base-installation-": {
        Linux: { valueText: "6 GB (Ubuntu 26.04 LTS)", valueNumber: 6, winner: false },
        Windows: { valueText: "4 GB (Windows 11)", valueNumber: 4, winner: true },
      },
    },

    entityText: {
      Linux: {
        shortDesc: "Free, open-source system that comes in many versions, such as Ubuntu and Debian, for PCs and servers",
        bestFor: "Developers, server administrators, people who want a free system, and PCs that Windows 11 won't accept",
      },
      Windows: {
        shortDesc: "Microsoft's system for PCs. The current one is Windows 11; Windows 10 is out of support",
        bestFor: "People who need Microsoft 365 desktop apps, the widest choice of games, or what most PC users already know",
      },
    },
    prosCons: {
      Linux: {
        "100% free with no licensing fees for all major distributions (Ubuntu, CentOS, Debian)":
          "Ubuntu is free to download and use, and you can try it from a USB stick first",
        "Powers 96% of cloud servers and containerized workloads—industry standard for DevOps and infrastructure":
          "Runs more than 60% of customer cores in Azure, so what you learn carries over to servers",
        "Superior security with 150–200 vulnerabilities annually vs Windows's 250–350; transparent open-source code auditing":
          "Ubuntu's long-term version gets five years of free security updates",
        "Extreme customization—modify kernel, desktop environment, and system components to exact specifications":
          "Open source, with many versions to choose from",
        "Lightweight resource usage enables running on older hardware, Raspberry Pi, IoT devices, and embedded systems":
          "Ubuntu can be installed beside Windows, so you can keep both",
        "Steep learning curve requiring command-line terminal expertise for most administrative tasks; not intuitive for non-technical users":
          "New names and apps to learn, and some tasks still use typed commands",
        "Significantly smaller consumer software ecosystem; most desktop applications unavailable or require workarounds (Wine, virtual machines)":
          "Microsoft doesn't list Linux among the systems its 365 desktop apps run on",
        "Driver and hardware support inconsistent—requires manual installation and troubleshooting for printers, graphics cards, and specialized peripherals":
          "Some hardware, such as NVIDIA graphics cards, may need extra drivers, which Ubuntu's installer can add",
      },
      Windows: {
        "73% global desktop/laptop market share (2025)—most compatible operating system with business and consumer software":
          "The most used desktop system: 75.97% worldwide in November 2026, according to StatCounter",
        "Seamless plug-and-play hardware support; drivers auto-installed for monitors, printers, graphics cards, and peripherals without manual configuration":
          "You can buy a PC with Windows 11 already on it",
        "5+ million software titles available through Microsoft Store, Steam, and third-party platforms including exclusive games and professional suites":
          "Runs Windows games directly, including those with kernel-level anti-cheat",
        "Intuitive graphical interface requires minimal training; accessible to non-technical users of all ages":
          "Reviewers on G2 rate it easier to use, set up and administer than Ubuntu",
        "Deep Microsoft 365 integration (Outlook, Teams, OneDrive) with single sign-on and enterprise security features (BitLocker, Group Policy)":
          "Microsoft 365 desktop apps run on it, and Phone Link connects your phone",
        "Licensing costs $120–$200 per copy for Windows 11 Pro; $139–$279 for enterprise editions multiplied across organizations":
          "A new license costs $139 for Home or $199.99 for Pro",
        "Higher security vulnerability rate with 250–350 documented vulnerabilities annually; frequent patch cycles required":
          "Needs TPM 2.0 and a compatible processor, which rules out some older PCs",
        "Closed-source proprietary code limits customization and security auditing; users dependent on Microsoft's release schedule":
          "Home, and Pro for personal use, need an internet connection and a Microsoft account at first setup",
      },
    },

    fanoutFaqs: [
      {
        question: "Is Windows 10 still supported?",
        answer:
          "No. Support for Windows 10 ended on October 14, 2025. Home users can still get security updates until October 12, 2027 through Microsoft's Extended Security Updates program. It is free if you sync your PC settings, or costs 1,000 Microsoft Rewards points or a one-time $30 plus tax. The PC must run version 22H2, and you need a Microsoft account with administrator rights. If your PC meets the requirements, the upgrade to Windows 11 is free.",
      },
      {
        question: "Can I run Linux on a PC that can't run Windows 11?",
        answer:
          "Often, yes. Windows 11 needs TPM 2.0 and a compatible 64-bit processor. Ubuntu's list doesn't mention a TPM: it asks for a 2 GHz dual-core processor, 6 GB of memory and 25 GB of space. Start Ubuntu from a USB stick first to see whether your Wi-Fi, sound and screen work.",
      },
    ],
    faqAnswers: {
      "Can I run Windows software on Linux?":
        "Some of it. Valve's Proton, built on a tool called Wine, lets many Windows games run on Linux. Microsoft 365 is different: Microsoft lists Windows and macOS for its desktop apps, not Linux, so on Linux you use the web versions in a browser. If one Windows program is essential to you, look for a Linux version or a web version before you switch, or keep Windows beside Linux on the same PC.",
      "Is Linux really free, or are there hidden costs?":
        "Ubuntu is free to download and use, with five years of free updates for its long-term version. Ubuntu Pro, which adds more years of updates, is free for personal use on up to five machines. Companies can pay for support. The real cost for most people is time: learning a new system and finding replacements for some apps.",
      "Which OS is more secure: Linux or Windows?":
        "Neither is safe just by its name; what matters most is running a version that still gets updates. Microsoft sends Windows 11 security updates every month, and each yearly version of Home and Pro is covered for 24 months. Ubuntu's long-term version gets five years. Windows 10 no longer gets regular security updates, so a PC still on it should move to Windows 11, join Microsoft's extended updates or switch to Linux.",
      "Can I use Linux for gaming?":
        "Yes, for many games. Valve says most Windows games work out of the box on Linux through Proton. Online games with anti-cheat are the weak spot. Easy Anti-Cheat and BattlEye can work, but only if the game's developer turns that on, and anti-cheat that runs in the system's kernel isn't supported. If you play one competitive game above all, check it first or stay with Windows.",
      "Should I switch from Windows to Linux?":
        "Switch if your work happens in a browser, you write software, or your PC can't run Windows 11 and you don't want to buy a new one. Stay with Windows if you need Microsoft 365 desktop apps or games with kernel-level anti-cheat. You don't have to decide blind: Ubuntu runs from a USB stick without changing your computer, and can later be installed beside Windows. If BitLocker protects your drive, turn it off before you install beside Windows.",
    },

    sources: [
      { claim: "Desktop share worldwide, November 2026: Windows 75.97%, Linux 6.12%", url: STATCOUNTER },
      { claim: "More than 60% of customer cores in Azure run Linux", url: AZURE_LINUX },
      { claim: "Ubuntu: free to download and use", url: UBUNTU_ABOUT },
      { claim: "Ubuntu 26.04 LTS: 2 GHz dual-core processor, 6 GB of memory, 25 GB of space; five years of updates; Ubuntu Pro free for up to five machines", url: UBUNTU_DOWNLOAD },
      { claim: "Ubuntu: trying it from a USB stick, installing beside Windows, BitLocker, extra drivers", url: UBUNTU_INSTALL },
      { claim: "Ubuntu: installing apps from the App Center", url: UBUNTU_APPS },
      { claim: "Windows 11 Home: $139 for a PC that needs a new license", url: WINDOWS_HOME },
      { claim: "Windows 11 Pro: $199.99 for a PC that needs a new license", url: WINDOWS_PRO },
      { claim: "Windows 11: 4 GB of memory, 64 GB of storage, TPM 2.0, internet and a Microsoft account at setup", url: WINDOWS_SPECS },
      { claim: "Windows 11: free upgrade for eligible Windows 10 PCs", url: WINDOWS_UPGRADE },
      { claim: "Windows 11: one version a year, 24 months of updates for Home and Pro, monthly security updates", url: WINDOWS_RELEASES },
      { claim: "Windows 10: support ended on October 14, 2025", url: WINDOWS_10_END },
      { claim: "Windows 10 extended updates: until October 12, 2027; free if you sync your settings, 1,000 points or $30", url: WINDOWS_10_ESU },
      { claim: "Microsoft 365 desktop apps: Windows and macOS; browsers for the web apps", url: OFFICE_SYSTEMS },
      { claim: "Proton: Windows games on Linux, and which anti-cheat works", url: PROTON },
      { claim: "Phone Link: connecting a phone to Windows", url: PHONE_LINK },
      { claim: "G2: reviewers on ease of use, setup and administration", url: G2 },
      { claim: "G2: reviewers find Ubuntu harder to learn at first, with some difficult command-line tasks", url: G2_WORDS },
    ],
    retiredClaims: [
      "73%",
      "73.0%",
      "3.8%",
      "96%",
      "150–200",
      "250–350",
      "$120–$200",
      "$139–$279",
      "5+ million",
      "50,000+",
      "10,000+",
      "60–70%",
      "90–95%",
      "512 MB",
      "$1,500",
      "CentOS",
      "Flight Simulator",
    ],
  },
};
