/**
 * Table consistency guard (Dec 2026).
 *
 * The generator writes the same metric twice: once as a key difference (which
 * also feeds the key takeaways) and once as an attribute row (the Key Facts
 * and comparison tables). The two are produced independently, so they can
 * disagree. ps5-vs-xbox-series-x said "25+ vs 15+ exclusives" in the key
 * differences and "40+ vs 25+" in the Key Facts table on the same page.
 *
 * This module finds those pairs. It needs no outside knowledge: a hit means
 * the page states one fact two ways, not that either figure is wrong.
 * Pure functions, no external calls.
 */

import { parseNumericMagnitude } from "@/lib/services/numeric-claim-guard";

export interface TableContradiction {
  /** Key difference label as stored. */
  label: string;
  /** Attribute row name it was matched with. */
  attribute: string;
  /** Entity whose two values disagree. */
  entity: string;
  keyDifferenceValue: string;
  attributeValue: string;
}

interface Subject {
  entities?: { id: string; name: string }[] | null;
  keyDifferences?: { label: string; entityAValue: string; entityBValue: string }[] | null;
  attributes?:
    | { name: string; values: { entityId: string; valueText: string | null }[] }[]
    | null;
}

/** "Exclusive Games Available (2026)" and "exclusive games available" match. */
export function normalizeMetricLabel(label: string): string {
  return label
    .toLowerCase()
    .replace(/\([^)]*\)/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/** Two figures disagree when they differ by more than 15% of the larger one. */
function figuresDisagree(a: number, b: number): boolean {
  const larger = Math.max(Math.abs(a), Math.abs(b));
  if (larger === 0) return false;
  return Math.abs(a - b) / larger > 0.15;
}

/** Ranges ("6-8 titles") have no single figure to compare. */
function singleFigure(text: string | null | undefined): number | null {
  if (!text) return null;
  if (/\d\s*[-–]\s*\d/.test(text)) return null;
  return parseNumericMagnitude(text);
}

/**
 * Every key difference whose figure for an entity disagrees with the figure
 * in the attribute row of the same name. Empty when nothing is detectable.
 */
export function findTableContradictions(page: Subject): TableContradiction[] {
  const entities = page.entities ?? [];
  if (entities.length < 2) return [];
  const [entityA, entityB] = entities;
  const rowsByLabel = new Map<string, NonNullable<Subject["attributes"]>[number]>();
  for (const row of page.attributes ?? []) {
    const key = normalizeMetricLabel(row.name);
    if (key && !rowsByLabel.has(key)) rowsByLabel.set(key, row);
  }

  const out: TableContradiction[] = [];
  for (const diff of page.keyDifferences ?? []) {
    const row = rowsByLabel.get(normalizeMetricLabel(diff.label));
    if (!row) continue;
    const sides: [typeof entityA, string][] = [
      [entityA, diff.entityAValue],
      [entityB, diff.entityBValue],
    ];
    for (const [entity, diffValue] of sides) {
      const cell = row.values.find((v) => v.entityId === entity.id);
      const fromDiff = singleFigure(diffValue);
      const fromRow = singleFigure(cell?.valueText);
      if (fromDiff === null || fromRow === null) continue;
      if (!figuresDisagree(fromDiff, fromRow)) continue;
      out.push({
        label: diff.label,
        attribute: row.name,
        entity: entity.name,
        keyDifferenceValue: diffValue,
        attributeValue: cell?.valueText ?? "",
      });
    }
  }
  return out;
}

export function describeTableContradictions(hits: TableContradiction[]): string {
  return hits
    .map(
      (h) =>
        `${h.entity}: "${h.label}" says ${h.keyDifferenceValue} but the "${h.attribute}" row says ${h.attributeValue}`,
    )
    .join("; ");
}
