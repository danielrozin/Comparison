import { describe, it, expect } from "vitest";
import { numberInText, shownNumber } from "../shown-number";

describe("numberInText", () => {
  it("reads the first number a cell shows", () => {
    expect(numberInText("$2.19/month")).toBe(2.19);
    expect(numberInText("6,500+")).toBe(6500);
    expect(numberInText("580 Mbps")).toBe(580);
    expect(numberInText("2023 (Cure53)")).toBe(2023);
    expect(numberInText("1.5 TB")).toBe(1.5);
    expect(numberInText("1.2B users")).toBe(1.2e9);
    expect(numberInText("3.4 million")).toBe(3.4e6);
    expect(numberInText("Unlimited")).toBeNull();
    expect(numberInText(null)).toBeNull();
  });
});

describe("shownNumber", () => {
  it("keeps a stored number that matches the cell", () => {
    expect(shownNumber(2.19, "$2.19/month")).toBe(2.19);
    expect(shownNumber(6500, "6,500+")).toBe(6500);
    expect(shownNumber("580", "580 Mbps")).toBe(580);
    expect(shownNumber(0.45, "45%")).toBe(0.45);
  });

  it("keeps the stored number when the cell has no number", () => {
    expect(shownNumber(1, "Yes")).toBe(1);
  });

  it("accepts a scale kept in the unit", () => {
    expect(shownNumber(1.2, "$1.2B")).toBe(1.2);
    expect(shownNumber(1.2e9, "$1.2B")).toBe(1.2e9);
  });

  it("drops a stored number the reader can't see", () => {
    // NordVPN: shown per month, stored per year.
    expect(shownNumber(47.88, "$3.99/month")).toBeNull();
  });

  it("drops missing numbers", () => {
    expect(shownNumber(null, "Unlimited")).toBeNull();
    expect(shownNumber(undefined, "6")).toBeNull();
  });
});
