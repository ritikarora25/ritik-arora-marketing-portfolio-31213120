import { describe, expect, it } from "vitest";
import {
  projectRetention,
  calculateRetention,
  projectionLabel,
  projectionNote,
  retentionEquation,
  retentionResultsText,
} from "@/lib/retention-calculator";

describe("Customer retention and churn", () => {
  it("excludes new active customers from the starting cohort", () => {
    expect(calculateRetention({ start: "1000", newCustomers: "200", end: "1100" })).toEqual({
      retained: 900,
      lost: 100,
      retention: 90,
      churn: 10,
    });
  });
  it("handles complete retention", () => {
    expect(calculateRetention({ start: "100", newCustomers: "20", end: "120" })).toEqual({
      retained: 100,
      lost: 0,
      retention: 100,
      churn: 0,
    });
  });
  it("handles complete churn", () => {
    expect(calculateRetention({ start: "100", newCustomers: "20", end: "20" })).toEqual({
      retained: 0,
      lost: 100,
      retention: 0,
      churn: 100,
    });
  });
  it.each([
    { start: "", newCustomers: "0", end: "50" },
    { start: "0", newCustomers: "0", end: "0" },
    { start: "100.5", newCustomers: "0", end: "50" },
    { start: "100", newCustomers: "-1", end: "50" },
    { start: "100", newCustomers: "60", end: "50" },
    { start: "100", newCustomers: "0", end: "120" },
    { start: "NaN", newCustomers: "0", end: "50" },
  ])("rejects invalid or inconsistent counts: %j", (counts) => {
    expect(calculateRetention(counts).error).toBeTruthy();
  });
});

describe("projectRetention", () => {
  it("compounds 90% period retention over 1, 3, 6 and 12 periods", () => {
    const rows = projectRetention(1000, 90);
    expect(rows.map((r) => r.customers)).toEqual([900, 729, 531, 282]);
    expect(rows[3]?.retention).toBeCloseTo(28.243, 2);
  });
  it("keeps everyone at 100% and no one at 0%", () => {
    expect(projectRetention(50, 100).every((r) => r.customers === 50)).toBe(true);
    expect(projectRetention(50, 0).every((r) => r.customers === 0)).toBe(true);
  });
});

describe("Measurement period consistency", () => {
  const counts = { start: "1000", newCustomers: "200", end: "1100" };
  it.each(["month", "quarter", "year"] as const)(
    "copies the same equation and %s assumptions as the screen",
    (unit) => {
      const text = retentionResultsText(counts, unit);
      expect(text).toContain(retentionEquation(counts));
      expect(retentionEquation(counts)).toBe("(1100 − 200) ÷ 1000 × 100 = 90%");
      expect(text).toContain(projectionNote(unit));
      expect(text).toContain(`Measured period: 1 ${unit}`);
      expect(text).toContain(`${projectionLabel(3, unit)}: 72.9%, 729 customers remaining`);
      expect(text).toContain(`${projectionLabel(12, unit)}: 28.24%, 282 customers remaining`);
    },
  );
  it("keeps quarterly and annual horizons in their original units", () => {
    expect(projectionLabel(12, "month")).toBe("1 year");
    expect(projectionLabel(1, "quarter")).toBe("1 quarter");
    expect(projectionLabel(12, "quarter")).toBe("12 quarters");
    expect(projectionLabel(12, "year")).toBe("12 years");
  });
  it("does not copy invalid calculations", () => {
    expect(retentionResultsText({ ...counts, start: "0" }, "month")).toBe("");
  });
});
