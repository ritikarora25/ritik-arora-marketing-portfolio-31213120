import { describe, expect, it } from "vitest";
import { projectRetention, calculateRetention } from "@/lib/retention-calculator";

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
