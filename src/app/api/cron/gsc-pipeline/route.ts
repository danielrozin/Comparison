import { NextRequest, NextResponse } from "next/server";
import * as Sentry from "@sentry/nextjs";
import { analyzeGSCOpportunities, analyzeGSCTechnicalIssues } from "@/lib/services/gsc-service";
import { generateComparison } from "@/lib/services/ai-comparison-generator";
import { saveComparison } from "@/lib/services/comparison-service";
import { sendNotificationEmail } from "@/lib/services/email";

export const maxDuration = 300;

/**
 * One comparison can take 17s of web search, two model calls of up to 45s and
 * a save. None is started unless that still fits, with time left for the report.
 */
const ONE_COMPARISON_MAX_MS = 120_000;
const REPORT_RESERVE_MS = 20_000;
const LAST_START_MS = maxDuration * 1000 - ONE_COMPARISON_MAX_MS - REPORT_RESERVE_MS;

/**
 * GET /api/cron/gsc-pipeline
 *
 * Daily cron (8am UTC): fetches GSC data, creates comparison pages, runs
 * technical SEO analysis, and sends a summary email report. Blog topics are
 * counted for the report only: posts are written and sourced by hand.
 */
export async function GET(request: NextRequest) {
  // Verify cron secret
  const authHeader = request.headers.get("authorization");
  if (
    process.env.CRON_SECRET &&
    authHeader !== `Bearer ${process.env.CRON_SECRET}`
  ) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const checkInId = Sentry.captureCheckIn({
    monitorSlug: "gsc-pipeline",
    status: "in_progress",
  }, {
    schedule: { type: "crontab", value: "0 8 * * *" },
    maxRuntime: 10,
    checkinMargin: 5,
  });

  const startTime = Date.now();
  const MAX_COMPARISONS = 10;

  const report = {
    comparisonsCreated: [] as string[],
    errors: [] as string[],
    totalOpportunities: 0,
    comparisonOpportunities: 0,
    blogOpportunities: 0,
    technicalIssues: { critical: 0, warning: 0, info: 0 },
    topIssues: [] as string[],
  };

  // DAN-2157: generation freeze — algorithmic suppression recovery.
  // Set GENERATION_FREEZE=false to re-enable. Technical SEO analysis still runs.
  const generationFrozen =
    (process.env.GENERATION_FREEZE ?? "true").toLowerCase() !== "false";

  try {
    // Run content opportunities and technical SEO analysis in parallel
    const [opportunities, technicalIssues] = await Promise.all([
      analyzeGSCOpportunities(),
      analyzeGSCTechnicalIssues().catch(() => []),
    ]);

    report.totalOpportunities = opportunities.length;
    report.technicalIssues = {
      critical: technicalIssues.filter((i) => i.severity === "critical").length,
      warning: technicalIssues.filter((i) => i.severity === "warning").length,
      info: technicalIssues.filter((i) => i.severity === "info").length,
    };
    // Include top 5 critical/warning issues in report
    report.topIssues = technicalIssues
      .filter((i) => i.severity === "critical" || i.severity === "warning")
      .slice(0, 5)
      .map((i) => `[${i.severity.toUpperCase()}] ${i.query}: ${i.detail} → ${i.suggestedAction}`);

    if (opportunities.length === 0 && technicalIssues.length === 0) {
      return NextResponse.json({
        success: true,
        message:
          "No GSC data available. Ensure GOOGLE_SERVICE_ACCOUNT_KEY is configured.",
        durationMs: Date.now() - startTime,
      });
    }

    // Separate by type
    const comparisonOpps = opportunities.filter(
      (o) =>
        o.type === "comparison" &&
        !o.hasExistingPage &&
        o.entityA &&
        o.entityB
    );
    const blogOpps = opportunities.filter(
      (o) => o.type === "blog" && !o.hasExistingPage
    );

    report.comparisonOpportunities = comparisonOpps.length;
    report.blogOpportunities = blogOpps.length;

    // --- Generate comparison pages ---
    if (generationFrozen) {
      report.errors.push(
        `Generation frozen (DAN-2157): ${comparisonOpps.length} comparison opportunities collected but not generated. Set GENERATION_FREEZE=false to re-enable.`
      );
    } else {
      const batch = comparisonOpps.slice(0, MAX_COMPARISONS);
      for (const [index, opp] of batch.entries()) {
        const left = batch.length - index;
        if (Date.now() - startTime > LAST_START_MS) {
          report.errors.push(`Out of time: ${left} comparison(s) left for the next run`);
          break;
        }
        try {
          const slug = `${slugify(opp.entityA!)}-vs-${slugify(opp.entityB!)}`;
          const result = await generateComparison(
            opp.entityA!,
            opp.entityB!,
            slug
          );
          if (result.success && result.comparison) {
            await saveComparison(result.comparison);
            report.comparisonsCreated.push(slug);
          } else {
            report.errors.push(
              `Comparison gen failed: ${opp.query} — ${result.error || "unknown"}`
            );
            // The model provider refused the call (key, credit or outage), so
            // the rest would each wait for a search and then fail the same way.
            if (result.errorStage === "anthropic") {
              report.errors.push(`Stopped: the AI provider refused the call, ${left - 1} comparison(s) not tried`);
              break;
            }
          }
        } catch (err) {
          report.errors.push(
            `Comparison error: ${opp.query} — ${err instanceof Error ? err.message : String(err)}`
          );
        }
      }
    }

    // --- Send email report ---
    const durationMs = Date.now() - startTime;
    try {
      const techSection = report.technicalIssues.critical > 0 || report.technicalIssues.warning > 0
        ? `\nTechnical SEO Issues:
  Critical: ${report.technicalIssues.critical}
  Warning: ${report.technicalIssues.warning}
  Info: ${report.technicalIssues.info}
${report.topIssues.length > 0 ? `\nTop Issues:\n${report.topIssues.map((i) => `  - ${i}`).join("\n")}` : ""}`
        : "\nTechnical SEO: No critical issues found!";

      await sendNotificationEmail({
        subject: `GSC Pipeline: ${report.comparisonsCreated.length} comparisons | ${report.technicalIssues.critical} critical issues`,
        type: "gsc-pipeline",
        message: [
          `GSC Pipeline completed in ${(durationMs / 1000).toFixed(1)}s`,
          `Total opportunities: ${report.totalOpportunities}`,
          `Comparison opportunities: ${report.comparisonOpportunities}`,
          `Blog opportunities: ${report.blogOpportunities}`,
          `Comparisons created: ${report.comparisonsCreated.length} — ${report.comparisonsCreated.join(", ") || "none"}`,
          techSection,
          report.errors.length > 0
            ? `\nErrors (${report.errors.length}): ${report.errors.join("; ")}`
            : "\nNo errors",
        ].join("\n"),
      });
    } catch (emailErr) {
      console.warn("GSC Pipeline: Failed to send email report:", emailErr);
    }

    Sentry.captureCheckIn({
      checkInId,
      monitorSlug: "gsc-pipeline",
      status: report.errors.length > 0 && report.comparisonsCreated.length === 0 ? "error" : "ok",
    });

    return NextResponse.json({
      success: true,
      report,
      durationMs,
    });
  } catch (err) {
    Sentry.captureCheckIn({
      checkInId,
      monitorSlug: "gsc-pipeline",
      status: "error",
    });
    console.error("GSC Pipeline cron error:", err);
    return NextResponse.json(
      {
        error: "GSC Pipeline failed",
        details: err instanceof Error ? err.message : String(err),
      },
      { status: 500 }
    );
  }
}

function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
