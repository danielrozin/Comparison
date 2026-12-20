"use client";

import { useState, useMemo, useRef } from "react";
import type { ComparisonAttribute, ComparisonEntityData } from "@/types";
import { shownNumber } from "@/lib/utils/shown-number";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";

interface ComparisonChartsProps {
  attributes: ComparisonAttribute[];
  entityA: ComparisonEntityData;
  entityB: ComparisonEntityData;
}

type TabType = "bar" | "radar" | "score";

const ENTITY_A_COLOR = "#6366f1";
const ENTITY_B_COLOR = "#a855f7";

// Defensive: numeric strings (DB decimals) are read as numbers, and
// non-finite values are dropped so they can't break the axis domain.
function numOf(v: unknown): number | null {
  const n = typeof v === "string" ? Number(v) : v;
  return typeof n === "number" && Number.isFinite(n) ? n : null;
}

type AttrValue = ComparisonAttribute["values"][number];

// A row is charted only when both sides have a number and each number matches
// what its cell shows. "Unlimited" vs 6 used to draw one full bar for the side
// with fewer devices, and a price stored per year but shown per month drew a
// bar twelve times too long.
function chartNumber(v: AttrValue | undefined): number | null {
  if (!v) return null;
  return shownNumber(v.valueNumber, v.valueText);
}

export function ComparisonCharts({
  attributes,
  entityA,
  entityB,
}: ComparisonChartsProps) {
  const [activeTab, setActiveTab] = useState<TabType>("bar");

  const numericAttributes = useMemo(
    () =>
      attributes.filter(
        (attr) =>
          chartNumber(attr.values.find((v) => v.entityId === entityA.id)) != null &&
          chartNumber(attr.values.find((v) => v.entityId === entityB.id)) != null
      ),
    [attributes, entityA.id, entityB.id]
  );

  const barData = useMemo(
    () =>
      numericAttributes.map((attr) => {
        const valA =
          numOf(attr.values.find((v) => v.entityId === entityA.id)?.valueNumber) ?? 0;
        const valB =
          numOf(attr.values.find((v) => v.entityId === entityB.id)?.valueNumber) ?? 0;
        // One shared axis can't hold years (2023), servers (6,500), days (30)
        // and dollars (2.49) at once: on a 0-8,000 axis nearly every row was an
        // invisible sliver and the chart looked empty on phones. Each row is
        // drawn as a share of its own larger value; the tooltip and the
        // screen-reader table keep the real numbers.
        const max = Math.max(Math.abs(valA), Math.abs(valB));
        return {
          name: attr.name,
          [entityA.name]: max > 0 ? Math.round((Math.abs(valA) / max) * 100) : 0,
          [entityB.name]: max > 0 ? Math.round((Math.abs(valB) / max) * 100) : 0,
          raw: { [entityA.name]: valA, [entityB.name]: valB } as Record<string, number>,
          unit: attr.unit || "",
        };
      }),
    [numericAttributes, entityA, entityB]
  );

  const radarData = useMemo(
    () =>
      numericAttributes.map((attr) => {
        const valA =
          numOf(attr.values.find((v) => v.entityId === entityA.id)?.valueNumber) ?? 0;
        const valB =
          numOf(attr.values.find((v) => v.entityId === entityB.id)?.valueNumber) ?? 0;
        const max = Math.max(Math.abs(valA), Math.abs(valB), 1);
        return {
          attribute: attr.name,
          [entityA.name]: Math.round((Math.abs(valA) / max) * 100),
          [entityB.name]: Math.round((Math.abs(valB) / max) * 100),
        };
      }),
    [numericAttributes, entityA, entityB]
  );

  const scoreData = useMemo(() => {
    let winsA = 0;
    let winsB = 0;
    let ties = 0;
    for (const attr of numericAttributes) {
      const valObjA = attr.values.find((v) => v.entityId === entityA.id);
      const valObjB = attr.values.find((v) => v.entityId === entityB.id);
      if (valObjA?.winner && !valObjB?.winner) winsA++;
      else if (valObjB?.winner && !valObjA?.winner) winsB++;
      else {
        const numA = numOf(valObjA?.valueNumber) ?? 0;
        const numB = numOf(valObjB?.valueNumber) ?? 0;
        if (attr.higherIsBetter === true) {
          if (numA > numB) winsA++;
          else if (numB > numA) winsB++;
          else ties++;
        } else if (attr.higherIsBetter === false) {
          if (numA < numB) winsA++;
          else if (numB < numA) winsB++;
          else ties++;
        } else {
          ties++;
        }
      }
    }
    const total = winsA + winsB + ties;
    return {
      winsA,
      winsB,
      ties,
      total,
      pctA: total > 0 ? Math.round((winsA / total) * 100) : 0,
      pctB: total > 0 ? Math.round((winsB / total) * 100) : 0,
    };
  }, [numericAttributes, entityA, entityB]);

  const tabs: { key: TabType; label: string }[] = [
    { key: "bar", label: "Bar Chart" },
    { key: "radar", label: "Radar Chart" },
    { key: "score", label: "Score Card" },
  ];

  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function handleTabKeyDown(e: React.KeyboardEvent, index: number) {
    let next = index;
    if (e.key === "ArrowRight") next = (index + 1) % tabs.length;
    else if (e.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;
    else return;
    e.preventDefault();
    setActiveTab(tabs[next].key);
    tabRefs.current[next]?.focus();
  }

  if (numericAttributes.length === 0) return null;

  return (
    <section aria-labelledby="visual-comparison-heading" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-sm flex-shrink-0">
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </div>
        <h2 id="visual-comparison-heading" className="text-2xl font-display font-bold text-text">Visual Comparison</h2>
      </div>

      <div className="bg-gradient-to-br from-indigo-50/50 to-purple-50/50 border border-border rounded-xl p-4 sm:p-6">
        {/* Tabs */}
        <div className="flex items-center justify-center mb-6">
          <div role="tablist" aria-label="Chart type" className="inline-flex items-center bg-white rounded-full p-1 shadow-sm border border-border">
            {tabs.map((tab, i) => (
              <button
                type="button"
                key={tab.key}
                id={`chart-tab-${tab.key}`}
                ref={(el) => { tabRefs.current[i] = el; }}
                role="tab"
                aria-selected={activeTab === tab.key}
                aria-controls={`chart-panel-${tab.key}`}
                tabIndex={activeTab === tab.key ? 0 : -1}
                onClick={() => setActiveTab(tab.key)}
                onKeyDown={(e) => handleTabKeyDown(e, i)}
                className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-1 ${
                  activeTab === tab.key
                    ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md"
                    : "text-text-secondary hover:text-text hover:bg-surface-alt"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Chart Content */}
        <figure role="tabpanel" id={`chart-panel-${activeTab}`} aria-labelledby={`chart-tab-${activeTab}`} tabIndex={0} className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-border min-h-[350px] outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2">
          <figcaption className="sr-only">
            {activeTab === "bar" && `Bar chart comparing ${entityA.name} vs ${entityB.name} across scored attributes`}
            {activeTab === "radar" && `Radar chart comparing ${entityA.name} vs ${entityB.name} across multiple dimensions`}
            {activeTab === "score" && `Score card comparing ${entityA.name} vs ${entityB.name} attribute by attribute`}
          </figcaption>
          {activeTab === "bar" && (
            <BarChartView
              data={barData}
              entityAName={entityA.name}
              entityBName={entityB.name}
            />
          )}
          {activeTab === "radar" && (
            <RadarChartView
              data={radarData}
              entityAName={entityA.name}
              entityBName={entityB.name}
            />
          )}
          {activeTab === "score" && (
            <ScoreCardView
              data={scoreData}
              entityAName={entityA.name}
              entityBName={entityB.name}
            />
          )}
        </figure>
      </div>
    </section>
  );
}

/** The real value behind a bar (bars are drawn as a share of the row max). */
function rawOf(row: Record<string, unknown>, entityName: string): string {
  const raw = row.raw as Record<string, number> | undefined;
  const v = raw?.[entityName];
  return typeof v === "number" ? v.toLocaleString("en-US") : "—";
}

/* ========== Bar Chart ========== */
function BarChartView({
  data,
  entityAName,
  entityBName,
}: {
  data: Record<string, unknown>[];
  entityAName: string;
  entityBName: string;
}) {
  const chartHeight = Math.max(300, data.length * 50);

  return (
    <div>
      <p className="text-sm text-text-secondary mb-4 text-center">
        Each row shows both values as a share of the larger one. Hover or tap a bar for the real number.
      </p>
      {/* Screen-reader data table — same data as the bar chart */}
      <table className="sr-only" aria-label={`${entityAName} vs ${entityBName} numeric comparison`}>
        <thead>
          <tr>
            <th scope="col">Attribute</th>
            <th scope="col">{entityAName}</th>
            <th scope="col">{entityBName}</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={String(row.name)}>
              <th scope="row">{String(row.name)}</th>
              <td>{rawOf(row, entityAName)}{row.unit ? ` ${row.unit}` : ""}</td>
              <td>{rawOf(row, entityBName)}{row.unit ? ` ${row.unit}` : ""}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <ResponsiveContainer width="100%" height={chartHeight}>
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 5, right: 30, left: 10, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis type="number" domain={[0, 100]} tick={false} axisLine={false} />
          <YAxis
            type="category"
            dataKey="name"
            width={120}
            tick={{ fontSize: 12 }}
          />
          <Tooltip
            contentStyle={{
              borderRadius: "8px",
              border: "1px solid #e5e7eb",
              boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
            }}
            formatter={(_value, _name, props: { payload?: Record<string, unknown> }) => {
              const payload = props?.payload ?? {};
              const unit = typeof payload.unit === "string" ? payload.unit : "";
              return [`${rawOf(payload, String(_name))}${unit ? ` ${unit}` : ""}`, _name];
            }}
          />
          <Legend wrapperStyle={{ fontSize: "13px" }} />
          <Bar
            dataKey={entityAName}
            fill={ENTITY_A_COLOR}
            radius={[0, 4, 4, 0]}
            animationDuration={800}
          />
          <Bar
            dataKey={entityBName}
            fill={ENTITY_B_COLOR}
            radius={[0, 4, 4, 0]}
            animationDuration={800}
            animationBegin={200}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

/* ========== Radar Chart ========== */
function RadarChartView({
  data,
  entityAName,
  entityBName,
}: {
  data: Record<string, unknown>[];
  entityAName: string;
  entityBName: string;
}) {
  return (
    <div>
      <p className="text-sm text-text-secondary mb-4 text-center">
        Normalized scores (0-100) for at-a-glance comparison
      </p>
      <ResponsiveContainer width="100%" height={400}>
        <RadarChart data={data} cx="50%" cy="50%" outerRadius="70%">
          <PolarGrid stroke="#e5e7eb" />
          <PolarAngleAxis
            dataKey="attribute"
            tick={{ fontSize: 11, fill: "#6b7280" }}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 100]}
            tick={{ fontSize: 10 }}
          />
          <Radar
            name={entityAName}
            dataKey={entityAName}
            stroke={ENTITY_A_COLOR}
            fill={ENTITY_A_COLOR}
            fillOpacity={0.2}
            animationDuration={800}
          />
          <Radar
            name={entityBName}
            dataKey={entityBName}
            stroke={ENTITY_B_COLOR}
            fill={ENTITY_B_COLOR}
            fillOpacity={0.2}
            animationDuration={800}
            animationBegin={200}
          />
          <Legend wrapperStyle={{ fontSize: "13px" }} />
          <Tooltip
            contentStyle={{
              borderRadius: "8px",
              border: "1px solid #e5e7eb",
              boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
            }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}

/* ========== Score Card ========== */
function ScoreCardView({
  data,
  entityAName,
  entityBName,
}: {
  data: {
    winsA: number;
    winsB: number;
    ties: number;
    total: number;
    pctA: number;
    pctB: number;
  };
  entityAName: string;
  entityBName: string;
}) {
  return (
    <div>
      <p className="text-sm text-text-secondary mb-6 text-center">
        Category wins across {data.total} numeric attributes
      </p>

      <ul role="list" aria-label={`Score breakdown: ${entityAName} vs ${entityBName}`} className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto list-none">
        {/* Entity A */}
        <li className="flex flex-col items-center" aria-label={`${entityAName}: ${data.winsA} win${data.winsA !== 1 ? "s" : ""}, ${data.pctA}%`}>
          <CircularProgress
            percentage={data.pctA}
            color={ENTITY_A_COLOR}
            size={120}
          />
          <h3 className="mt-3 font-semibold text-text text-center" aria-hidden="true">
            {entityAName}
          </h3>
          <p className="text-sm text-text-secondary" aria-hidden="true">
            {data.winsA} win{data.winsA !== 1 ? "s" : ""}
          </p>
        </li>

        {/* Ties */}
        <li className="flex flex-col items-center justify-center" aria-label={`Ties: ${data.ties}`}>
          <div className="w-20 h-20 rounded-full bg-surface-alt flex items-center justify-center" aria-hidden="true">
            <span className="text-2xl font-bold text-text-secondary">
              {data.ties}
            </span>
          </div>
          <h3 className="mt-3 font-semibold text-text-secondary" aria-hidden="true">Ties</h3>
          <p className="text-sm text-text-secondary" aria-hidden="true">
            {data.total > 0
              ? Math.round((data.ties / data.total) * 100)
              : 0}
            %
          </p>
        </li>

        {/* Entity B */}
        <li className="flex flex-col items-center" aria-label={`${entityBName}: ${data.winsB} win${data.winsB !== 1 ? "s" : ""}, ${data.pctB}%`}>
          <CircularProgress
            percentage={data.pctB}
            color={ENTITY_B_COLOR}
            size={120}
          />
          <h3 className="mt-3 font-semibold text-text text-center" aria-hidden="true">
            {entityBName}
          </h3>
          <p className="text-sm text-text-secondary" aria-hidden="true">
            {data.winsB} win{data.winsB !== 1 ? "s" : ""}
          </p>
        </li>
      </ul>

      {/* Summary bar */}
      <div className="mt-8 max-w-md mx-auto">
        <div className="flex h-3 rounded-full overflow-hidden bg-surface-alt">
          {data.pctA > 0 && (
            <div
              className="transition-all duration-1000 ease-out rounded-l-full"
              style={{
                width: `${data.pctA}%`,
                backgroundColor: ENTITY_A_COLOR,
              }}
            />
          )}
          {data.ties > 0 && (
            <div
              className="transition-all duration-1000 ease-out bg-border"
              style={{
                width: `${
                  data.total > 0
                    ? Math.round((data.ties / data.total) * 100)
                    : 0
                }%`,
              }}
            />
          )}
          {data.pctB > 0 && (
            <div
              className="transition-all duration-1000 ease-out rounded-r-full"
              style={{
                width: `${data.pctB}%`,
                backgroundColor: ENTITY_B_COLOR,
              }}
            />
          )}
        </div>
        <div className="flex justify-between mt-2 text-xs text-text-secondary">
          <span>{entityAName}</span>
          <span>{entityBName}</span>
        </div>
      </div>
    </div>
  );
}

/* ========== Circular Progress ========== */
function CircularProgress({
  percentage,
  color,
  size = 120,
}: {
  percentage: number;
  color: string;
  size?: number;
}) {
  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#f3f4f6"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-out"
          style={{
            animation: "circularFill 1s ease-out forwards",
          }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-2xl font-bold" style={{ color }}>
          {percentage}%
        </span>
      </div>
    </div>
  );
}
