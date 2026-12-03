import { describe, expect, it } from "vitest";
import { calculateRetention } from "@/lib/retention-calculator";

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
