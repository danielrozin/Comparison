/**
 * Headings on /reviews, by profile slug. A new profile that isn't listed here
 * still shows, under "More software".
 */
const GROUPS: readonly { name: string; slugs: readonly string[] }[] = [
  {
    name: "Work and projects",
    slugs: [
      "monday-com", "clickup", "notion", "trello", "asana", "jira", "linear", "smartsheet", "airtable", "azure-devops",
      "basecamp", "coda", "confluence", "google-docs", "google-workspace", "microsoft-planner", "microsoft-project",
      "microsoft-to-do", "obsidian", "quip", "shortcut", "todoist", "zoho-projects",
    ],
  },
  {
    name: "Websites and online shops",
    slugs: [
      "wix", "squarespace", "shopify", "hostinger", "webflow", "wordpress", "woocommerce", "framer", "prestashop",
      "amazon", "lovable", "base44",
    ],
  },
  {
    name: "Design and video",
    slugs: [
      "figma", "canva", "photoshop", "sketch", "penpot", "adobe-express", "adobe-xd", "miro", "lucidchart", "davinci-resolve",
      "kdenlive", "shotcut",
    ],
  },
  { name: "Chat and meetings", slugs: ["slack", "microsoft-teams", "zoom", "google-meet", "discord", "telegram", "mattermost"] },
  {
    name: "AI and coding",
    slugs: [
      "cursor", "chatgpt", "claude", "gemini", "perplexity", "microsoft-copilot", "github-copilot", "claude-code",
      "jetbrains-ides", "chatgpt-images", "midjourney", "elevenlabs", "murf",
    ],
  },
  {
    name: "Browsers, search and maps",
    slugs: ["google-chrome", "firefox", "safari", "microsoft-edge", "brave", "duckduckgo", "apple-maps", "waze"],
  },
  {
    name: "Email, files and documents",
    slugs: [
      "gmail", "outlook", "proton-mail", "fastmail", "zoho-mail", "hostinger-email", "microsoft-365", "microsoft-word",
      "libreoffice", "dropbox", "microsoft-onedrive", "pcloud", "nextcloud", "opencloud",
    ],
  },
  {
    name: "Accounting, payments and staff",
    slugs: [
      "quickbooks-online", "freshbooks", "xero", "wave", "honeybook", "stripe", "square", "clover", "gusto", "bamboohr",
      "hibob", "greenhouse", "lattice",
    ],
  },
  {
    name: "Sales, email marketing and newsletters",
    slugs: [
      "hubspot", "salesforce", "zoho-crm", "pipedrive", "intercom", "mailchimp", "klaviyo", "activecampaign", "brevo",
      "constant-contact", "omnisend", "drip", "postscript", "hostinger-reach", "kit", "substack", "beehiiv", "ghost",
      "medium",
    ],
  },
  { name: "Online courses", slugs: ["kajabi", "teachable", "thinkific"] },
  {
    name: "Analytics and search tools",
    slugs: [
      "google-analytics", "microsoft-clarity", "plausible-analytics", "fathom-analytics", "amplitude", "pendo",
      "microsoft-power-bi", "sigma", "semrush", "ahrefs",
    ],
  },
  {
    name: "Passwords and VPN",
    slugs: ["1password", "bitwarden", "dashlane", "keepass", "lastpass", "nordpass", "nordvpn", "surfshark", "expressvpn", "protonvpn"],
  },
  {
    name: "Antivirus and identity",
    slugs: [
      "norton-360", "mcafee-total-protection", "avast-one", "malwarebytes", "bitdefender-total-security",
      "eset-internet-security", "kaspersky-internet-security", "aura", "lifelock", "incogni", "deleteme",
    ],
  },
  {
    name: "Web hosting",
    slugs: [
      "hostinger-hosting", "hostinger-vps", "bluehost", "siteground", "godaddy", "namecheap", "cloudflare", "cloudways",
      "digitalocean", "hetzner", "n8n-cloud",
    ],
  },
  { name: "Phones and computers", slugs: ["windows-11", "linux", "android", "grapheneos", "lineageos"] },
];

export const OTHER_GROUP = "More software";

/** Items in page order under their headings; empty headings are left out. */
export function groupBySlug<T extends { slug: string }>(items: readonly T[]): { name: string; items: T[] }[] {
  const known = new Set(GROUPS.flatMap((g) => g.slugs));
  return [
    ...GROUPS.map((g) => ({ name: g.name, items: g.slugs.flatMap((slug) => items.filter((i) => i.slug === slug)) })),
    { name: OTHER_GROUP, items: items.filter((i) => !known.has(i.slug)) },
  ].filter((g) => g.items.length > 0);
}
