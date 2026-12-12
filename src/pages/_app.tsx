import type { AppProps } from "next/app";
import { Inter } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FeedbackWidget, CookieConsentBanner, BackToTop, ReadingProgress, SearchOverlay, MobileBottomNav, ExitCaptureExperiment } from "@/components/layout/GlobalClientWidgets";
import { ExperimentProvider } from "@/lib/experiments/ExperimentProvider";
import { GoogleTagManager } from "@/components/tracking/GoogleTagManager";
import { MetaPixel } from "@/components/tracking/MetaPixel";
import { AiReferralTracker } from "@/components/tracking/AiReferralTracker";
import { WebMcpTools } from "@/components/tracking/WebMcpTools";
import { ClarityTags } from "@/components/tracking/ClarityTags";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "@/app/globals.css";

// Self-host Inter via next/font (matches src/app/layout.tsx). Applied through a
// display:contents wrapper so the `--font-inter` CSS variable cascades to the
// page without disturbing the <body> flex column defined in _document.
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

// DAN-432 Phase C: Pages Router app shell for /compare/[slug].
// Mirrors the body chrome from src/app/layout.tsx. ExperimentProvider is seeded
// with an empty cookie and buckets client-side (the static page has no per-request
// cookie at build/ISR time — identical to the App Router SSG behaviour it replaces).
export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={inter.variable} style={{ display: "contents" }}>
      <a href="#main-content" className="skip-nav">Skip to main content</a>
      <GoogleTagManager />
      <MetaPixel />
      <ClarityTags />
      <AiReferralTracker />
      <WebMcpTools />
      <ExperimentProvider initialCookie="">
        <Header />
        <main id="main-content" className="flex-1">
          <Component {...pageProps} />
        </main>
        <Footer />
        <ReadingProgress />
        <BackToTop />
        <FeedbackWidget />
        <CookieConsentBanner />
        <ExitCaptureExperiment />
        <SearchOverlay />
        <MobileBottomNav />
        {/* Spacer so footer content doesn't hide behind the fixed mobile bottom nav */}
        <div className="md:hidden h-14 bg-surface-dark" style={{ paddingBottom: "env(safe-area-inset-bottom)" }} aria-hidden="true" />
      </ExperimentProvider>
      {/* DAN-1645: Vercel Speed Insights (RUM) — real-user LCP/INP/CLS for
          /compare/[slug] and every Pages Router route, so we can certify the
          CWV target from field data instead of noisy shared-infra lab runs. */}
      <SpeedInsights />
    </div>
  );
}
