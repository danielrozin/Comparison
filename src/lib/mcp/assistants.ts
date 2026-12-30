// The assistants /connectors gives steps for, in the order the page shows them.
//
// Steps follow each maker's own help page or the screen itself. When a maker
// renames a menu, change it here: the page, the home page section and the
// tests all read this list. `listed` is only for a public listing we have
// opened ourselves. Everything else is added by hand.

import { CURSOR_LISTING_URL, claudeConnectUrl, geminiConnectUrl, vscodeConnectUrl } from "./links";

export type AssistantAction = {
  href: string;
  label: string;
  /** prefilled: the address is filled in for the visitor. listing: our public listing. open: the maker's page, address still to paste. */
  kind: "prefilled" | "listing" | "open";
};

export type Assistant = {
  id: string;
  name: string;
  action?: AssistantAction;
  /** Offer the address to copy, because the steps ask the visitor to paste it. */
  copyAddress: boolean;
  /** A terminal command to copy. */
  command?: string;
  steps: string[];
  /** Plans, places or devices the maker limits this to. */
  limits?: string;
};

export function connectorAssistants(mcpUrl: string, siteName: string): Assistant[] {
  return [
    {
      id: "claude",
      name: "Claude",
      action: { href: claudeConnectUrl(mcpUrl, siteName), label: "Add to Claude", kind: "prefilled" },
      copyAddress: false,
      steps: [
        "Press Add to Claude and sign in if asked. The name and address are filled in for you.",
        "Check them and choose Add.",
        `In a chat, open the + menu, then Connectors, and make sure ${siteName} is on.`,
      ],
      limits:
        "Works on every plan. The Free plan allows one custom connector. On Team and Enterprise, an owner adds it first.",
    },
    {
      id: "chatgpt",
      name: "ChatGPT",
      action: { href: "https://chatgpt.com/plugins", label: "Open ChatGPT plugins", kind: "open" },
      copyAddress: true,
      steps: [
        "Copy the address, then open ChatGPT's Plugins page on a computer.",
        "Press the plus button and choose Add custom MCP server.",
        `Name it ${siteName}, paste the address and choose no authentication.`,
        "Read and accept the risk notice, then choose Create as a plugin.",
      ],
      limits:
        "OpenAI's help page lists the Pro, Business, Enterprise and Edu plans, on the web only.",
    },
    {
      id: "gemini",
      name: "Gemini",
      action: { href: geminiConnectUrl(mcpUrl), label: "Add to Gemini", kind: "prefilled" },
      copyAddress: false,
      steps: [
        "On a computer, sign in to Gemini with a personal Google account.",
        "Press Add to Gemini. The address is filled in for you.",
        "Check it, choose Next and confirm.",
      ],
      limits:
        "Google is still rolling this out. Its help page lists the US, in English, for people aged 18 or over, so you may not see it yet.",
    },
    {
      id: "grok",
      name: "Grok",
      action: { href: "https://grok.com/connectors", label: "Open Grok connectors", kind: "open" },
      copyAddress: true,
      steps: [
        "Copy the address, then sign in to Grok and open its connectors page.",
        "Scroll to the bottom of the app list and choose Add a custom connector.",
        `Name it ${siteName}, paste the address and choose Add MCP.`,
      ],
      limits: "On a Business or Enterprise team, an admin adds it.",
    },
    {
      id: "cursor",
      name: "Cursor (Grok Build)",
      action: { href: CURSOR_LISTING_URL, label: "Open our Cursor listing", kind: "listing" },
      copyAddress: false,
      steps: [
        `Open our listing on Cursor's marketplace, sign in and add ${siteName}.`,
        "Or type /add-plugin a-versus-b in the app.",
      ],
      limits: "You need a Cursor account. Cursor's maker now also calls the app Grok Build.",
    },
    {
      id: "vscode",
      name: "VS Code",
      action: { href: vscodeConnectUrl(mcpUrl, "a-versus-b"), label: "Add to VS Code", kind: "prefilled" },
      copyAddress: true,
      steps: [
        "Press Add to VS Code and let your browser open the app. The address is filled in for you.",
        "Review the server and choose Install.",
        "If nothing opens, run MCP: Add Server from the Command Palette, choose HTTP and paste the address.",
      ],
    },
    {
      id: "claude-code",
      name: "Claude Code",
      copyAddress: false,
      command: `claude mcp add --transport http a-versus-b ${mcpUrl}`,
      steps: ["Run the command in your terminal.", "Run claude mcp list to check that it says Connected."],
    },
    {
      id: "perplexity",
      name: "Perplexity",
      action: { href: "https://www.perplexity.ai/", label: "Open Perplexity", kind: "open" },
      copyAddress: true,
      steps: [
        "Copy the address, then open Plugins in Perplexity's sidebar.",
        "Choose Add custom, Connector, then Add MCP connector.",
        `Choose Remote, name it ${siteName}, paste the address and set Authentication to None.`,
        "Add it, then select its card to turn it on.",
      ],
      limits: "If you don't see Connector there, your plan doesn't include it.",
    },
    {
      id: "mistral",
      name: "Mistral (Vibe, formerly Le Chat)",
      action: { href: "https://chat.mistral.ai/", label: "Open Mistral", kind: "open" },
      copyAddress: true,
      steps: [
        "Copy the address, then open Connectors in Mistral.",
        "Choose New connector, then Add custom connector.",
        `Paste the address, set the title to ${siteName} and choose Add connector.`,
      ],
    },
    {
      id: "other",
      name: "Any other MCP client",
      copyAddress: true,
      steps: [
        "Add a remote MCP server that uses Streamable HTTP.",
        "Paste the address. There is no sign-in and no API key.",
      ],
    },
  ];
}
