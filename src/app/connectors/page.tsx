import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/utils/constants";
import { geminiConnectUrl } from "@/lib/mcp/links";
import { TOOL_DEFINITIONS } from "@/lib/mcp/tools";

const TITLE = `${SITE_NAME} connector for Claude, ChatGPT and other AI assistants`;
const DESC = `Add ${SITE_NAME} to Claude, ChatGPT, Gemini, Grok or any MCP client to get our comparisons, verdicts and best-of picks right in the chat, with a link to the full page.`;
const PAGE_URL = `${SITE_URL}/connectors`;
const MCP_URL = `${SITE_URL}/api/mcp`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESC, url: PAGE_URL, type: "website", siteName: SITE_NAME },
};

const STEPS: Array<{ app: string; link?: { href: string; label: string }; steps: string[] }> = [
  {
    app: "Claude",
    steps: [
      "Open Settings, then Connectors.",
      "Choose Add custom connector.",
      `Name it ${SITE_NAME} and paste the connector URL below. No sign-in is needed.`,
    ],
  },
  {
    app: "ChatGPT",
    steps: [
      "Open Settings, then Apps & Connectors, and turn on developer mode under Advanced.",
      "Create a new connector and paste the connector URL below.",
      "Choose No authentication.",
    ],
  },
  {
    app: "Grok",
    steps: [
      "Sign in and open grok.com/connectors in a browser.",
      "Scroll to the bottom of the app list and choose Add a custom connector.",
      `Name it ${SITE_NAME}, paste the connector URL below and choose Add MCP. On a Business or Enterprise team, an admin adds it.`,
    ],
  },
  {
    app: "Perplexity",
    steps: [
      "Open Plugins in the sidebar, then Add custom, Connector, Add MCP connector. If you don't see Connector there, your plan may not include it.",
      `Choose Remote, name it ${SITE_NAME} and paste the connector URL below.`,
      "Set Authentication to None, add it, then select its card to turn it on.",
    ],
  },
  {
    app: "Mistral (Vibe, formerly Le Chat)",
    steps: [
      "Open Connectors, then New connector, and choose Add custom connector.",
      `Paste the connector URL below and set the title to ${SITE_NAME}.`,
      "Choose Add connector. No sign-in is needed.",
    ],
  },
  {
    app: "Gemini",
    link: { href: geminiConnectUrl(MCP_URL), label: `Add ${SITE_NAME} to Gemini` },
    steps: [
      "On a computer, sign in to Gemini with a personal Google account, then use the link above. It fills in the connector URL for you.",
      "Or open Customize, then Connectors, choose Custom and paste the connector URL.",
      "Check the address, choose Next and confirm. No sign-in to our site is needed.",
      "If you don't see Custom, Google may not offer it to your account yet. Its help page lists the US, in English, for people aged 18 or over.",
    ],
  },
  {
    app: "Other MCP clients",
    steps: [
      "Add a remote MCP server that uses Streamable HTTP.",
      "Paste the connector URL below. No API key is needed.",
    ],
  },
];

export default function ConnectorsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <nav className="mb-6 text-sm text-gray-500" aria-label="Breadcrumb">
        <Link href="/" className="hover:underline">Home</Link>
        <span className="mx-1.5" aria-hidden="true">/</span>
        <span>Connectors</span>
      </nav>

      <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
        {SITE_NAME} in your AI assistant
      </h1>
      <p className="text-lg text-gray-700 mb-8">
        Ask Claude, ChatGPT or another assistant to compare two things, and it can pull in our
        editorial comparison: the short answer, the verdict and the main differences, with a link
        to the full page. The connector is free, read-only and needs no account.
      </p>

      <section aria-labelledby="url-heading" className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-5">
        <h2 id="url-heading" className="text-lg font-semibold text-gray-900 mb-2">Connector URL</h2>
        <code className="block break-all rounded-md bg-white border border-gray-200 px-3 py-2 text-sm text-gray-900">
          {MCP_URL}
        </code>
      </section>

      <section aria-labelledby="setup-heading" className="mb-10">
        <h2 id="setup-heading" className="text-2xl font-semibold text-gray-900 mb-4">How to add it</h2>
        <div className="space-y-6">
          {STEPS.map((s) => (
            <div key={s.app}>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{s.app}</h3>
              {s.link && (
                <p className="mb-2">
                  <a
                    href={s.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center text-primary-700 underline"
                  >
                    {s.link.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </p>
              )}
              <ol className="list-decimal pl-6 space-y-1 text-gray-700">
                {s.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="tools-heading" className="mb-10">
        <h2 id="tools-heading" className="text-2xl font-semibold text-gray-900 mb-4">What it can do</h2>
        <ul className="space-y-3">
          {TOOL_DEFINITIONS.map((tool) => (
            <li key={tool.name} className="rounded-lg border border-gray-200 p-4">
              <p className="font-semibold text-gray-900">{tool.title}</p>
              <p className="text-gray-700 text-sm mt-1">{tool.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="privacy-heading" className="mb-10">
        <h2 id="privacy-heading" className="text-2xl font-semibold text-gray-900 mb-3">What we record</h2>
        <p className="text-gray-700">
          The connector only receives what your assistant sends to a tool, such as the two things to
          compare. For each request we record which assistant called it, which tool it used and which
          of our pages it returned. We don&apos;t keep your search words or anything else from your conversation.
          Links from the connector are tagged so we can count visits that come from AI assistants.
          Our answers carry no ads or paid placements. See our{" "}
          <Link href="/privacy" className="text-primary-700 underline">privacy policy</Link> for more.
        </p>
      </section>

      <p className="text-sm text-gray-500">
        Building something bigger? Our <Link href="/developers" className="underline">developer API</Link>{" "}
        has the full comparison data.
      </p>
    </div>
  );
}
