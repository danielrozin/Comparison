"use client";

import Link from "next/link";
import { CONTACT_EMAIL, SITE_DOMAIN, SITE_NAME } from "@/lib/utils/constants";
import { LegalPageLayout } from "@/components/layout/LegalPageLayout";

const SECTIONS = [
  { id: "what-are-cookies", title: "What Are Cookies" },
  { id: "cookies-we-use", title: "Cookies We Use" },
  { id: "third-party-cookies", title: "Third-Party Cookies" },
  { id: "managing-cookies", title: "Managing Cookies" },
  { id: "consent", title: "Your Consent" },
  { id: "changes", title: "Changes to This Policy" },
  { id: "contact", title: "Contact Us" },
];

export function CookiePolicyContent() {
  return (
    <LegalPageLayout
      title="Cookie Policy"
      lastUpdated="December 2026"
      lastUpdatedISO="2026-12"
      sections={SECTIONS}
    >
      <section aria-label="Introduction">
        <p>
          This Cookie Policy explains how {SITE_NAME} uses cookies and similar technologies.
          Please read it alongside our{" "}
          <Link href="/privacy" className="text-primary-600 hover:underline">Privacy Policy</Link>.
        </p>
      </section>

      <section id="what-are-cookies" aria-labelledby="what-are-cookies-heading">
        <h2 id="what-are-cookies-heading" className="text-2xl font-display font-bold text-text mb-4">1. What Are Cookies</h2>
        <p>
          Cookies are small text files placed on your device when you visit a website. They help
          sites remember preferences, understand usage patterns, and improve your experience.
        </p>
      </section>

      <section id="cookies-we-use" aria-labelledby="cookies-we-use-heading">
        <h2 id="cookies-we-use-heading" className="text-2xl font-display font-bold text-text mb-4">2. Cookies We Use</h2>
        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Cookies table — scroll to see all columns">
          <table className="w-full text-sm border border-border rounded-lg overflow-hidden">
            <caption className="sr-only">Cookies used on this site — category, purpose, and whether required</caption>
            <thead className="bg-surface-alt">
              <tr>
                <th scope="col" className="text-left px-4 py-3 font-semibold text-text">Category</th>
                <th scope="col" className="text-left px-4 py-3 font-semibold text-text">Purpose</th>
                <th scope="col" className="text-left px-4 py-3 font-semibold text-text">Required</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <tr>
                <td className="px-4 py-3 font-medium text-text">Essential</td>
                <td className="px-4 py-3">Site functionality and security, including your cookie choices (cookie_consent) and whether consent is needed where you are (consent_region)</td>
                <td className="px-4 py-3">Yes</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-text">Analytics</td>
                <td className="px-4 py-3">Usage statistics and site improvement, set by Google Analytics, PostHog and Microsoft Clarity</td>
                <td className="px-4 py-3">No</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-text">Preferences</td>
                <td className="px-4 py-3">Display and comparison layout settings</td>
                <td className="px-4 py-3">No</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-text">Advertising</td>
                <td className="px-4 py-3">Not used today. If we add advertising, these cookies will only be set with your consent and this page will be updated first</td>
                <td className="px-4 py-3">No</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="third-party-cookies" aria-labelledby="third-party-cookies-heading">
        <h2 id="third-party-cookies-heading" className="text-2xl font-display font-bold text-text mb-4">3. Third-Party Cookies</h2>
        <p className="mb-4">
          Some cookies are set by other companies whose services we use. These are third-party
          cookies, and they are only set when analytics cookies are allowed (see section 5):
        </p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Google Analytics 4 (Google): counts visits and shows which pages are used. Its cookies last up to two years.</li>
          <li>PostHog: product analytics and session recordings that help us fix broken pages. Its cookie lasts about one year.</li>
          <li>Microsoft Clarity: heatmaps and session recordings that show where pages are hard to use. Its cookies last about one year.</li>
        </ul>
        <p className="mt-4">
          When you follow a link to a shop or service, for example a VPN provider, that site may set
          its own cookies, including affiliate cookies that tell it you came from {SITE_NAME}. Those
          cookies are covered by that site&rsquo;s own cookie policy.
        </p>
      </section>

      <section id="managing-cookies" aria-labelledby="managing-cookies-heading">
        <h2 id="managing-cookies-heading" className="text-2xl font-display font-bold text-text mb-4">4. Managing Cookies</h2>
        <p className="mb-4">You can control cookies through:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Our cookie consent banner (click &ldquo;Cookie Preferences&rdquo; in the footer)</li>
          <li>Your browser settings</li>
          <li>Third-party opt-out tools (for example, the Google Analytics opt-out browser add-on)</li>
        </ul>
      </section>

      <section id="consent" aria-labelledby="consent-heading">
        <h2 id="consent-heading" className="text-2xl font-display font-bold text-text mb-4">5. Your Consent</h2>
        <p>
          If you visit from the European Economic Area or the United Kingdom,
          non-essential cookies are only set after you accept them in the cookie banner. Elsewhere,
          analytics cookies are on by default and you can turn them off at any time. Wherever you
          are, you can withdraw or change your choice at any time via the &ldquo;Cookie
          Preferences&rdquo; link in the footer.
        </p>
      </section>

      <section id="changes" aria-labelledby="changes-heading">
        <h2 id="changes-heading" className="text-2xl font-display font-bold text-text mb-4">6. Changes to This Policy</h2>
        <p>We may update this Cookie Policy at any time. Changes are reflected in the &ldquo;Last updated&rdquo; date.</p>
      </section>

      <section id="contact" aria-labelledby="contact-heading">
        <h2 id="contact-heading" className="text-2xl font-display font-bold text-text mb-4">7. Contact Us</h2>
        <p className="mb-4">Questions about cookies? Contact us:</p>
        <div className="bg-surface-alt border border-border rounded-xl p-5 text-sm">
          <p className="font-semibold text-text mb-1">{SITE_NAME}</p>
          <p>Email: <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary-600 hover:underline">{CONTACT_EMAIL}</a></p>
          <p>Website: {SITE_DOMAIN}</p>
        </div>
      </section>
    </LegalPageLayout>
  );
}
