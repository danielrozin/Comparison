import { PromoLink } from "@/components/connectors/PromoLink";
import { SITE_NAME } from "@/lib/utils/constants";

const PICKS = [
  { id: "claude", name: "Claude" },
  { id: "chatgpt", name: "ChatGPT" },
  { id: "gemini", name: "Gemini" },
  { id: "grok", name: "Grok" },
  { id: "cursor", name: "Cursor" },
];

/** Home page section that sends visitors to the setup steps on /connectors. */
export function ConnectAssistant() {
  return (
    <section aria-labelledby="connect-assistant-heading" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="rounded-3xl border border-primary-100 bg-primary-50 p-6 sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
        <div className="max-w-2xl">
          <h2 id="connect-assistant-heading" className="text-2xl sm:text-3xl font-display font-bold text-text">
            Use {SITE_NAME} in your AI assistant
          </h2>
          <p className="text-text-secondary mt-2">
            Connect it once, then ask for a comparison in the chat and get our verdict with a link to
            the full page. It&apos;s free and needs no account with us.
          </p>
          <ul className="flex flex-wrap gap-2 mt-5 list-none" aria-label="Setup steps by assistant">
            {PICKS.map((p) => (
              <li key={p.id}>
                <PromoLink
                  href={`/connectors#${p.id}`}
                  surface={`home_${p.id}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-border bg-white px-4 text-sm font-medium text-text hover:border-primary-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                >
                  {p.name}
                </PromoLink>
              </li>
            ))}
          </ul>
        </div>
        <PromoLink
          href="/connectors"
          surface="home_button"
          className="mt-6 lg:mt-0 inline-flex min-h-11 flex-shrink-0 items-center justify-center rounded-full bg-primary-600 px-6 py-3 text-sm font-bold text-white hover:bg-primary-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
        >
          See all assistants
        </PromoLink>
      </div>
    </section>
  );
}
