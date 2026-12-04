export type CustomerCounts = { start: string; newCustomers: string; end: string };

/** New customers means newly acquired customers still active at period end. */
export function calculateRetention(counts: CustomerCounts) {
  if (Object.values(counts).some((value) => value.trim() === ""))
    return { error: "Enter all three customer counts." } as const;
  const start = Number(counts.start);
  const acquired = Number(counts.newCustomers);
  const end = Number(counts.end);
  if (![start, acquired, end].every((value) => Number.isSafeInteger(value) && value >= 0))
    return { error: "Customer counts must be non-negative whole numbers." } as const;
  if (start === 0) return { error: "Starting customers must be greater than zero." } as const;
  if (acquired > end)
    return { error: "New customers still active cannot exceed ending customers." } as const;
  const retained = end - acquired;
  if (retained > start)
    return {
      error: "Retained customers cannot exceed starting customers. Check your cohort and counts.",
    } as const;
  const lost = start - retained;
  return {
    retained,
    lost,
    retention: (retained / start) * 100,
    churn: (lost / start) * 100,
  } as const;
}

export const RETENTION_PATH = "/tools/retention-calculator";

export const PROJECTION_PERIODS = [1, 3, 6, 12] as const;

/** Compounds one period's retention rate across later periods (constant-decay baseline). */
export function projectRetention(start: number, retention: number, periods = PROJECTION_PERIODS) {
  const rate = retention / 100;
  return periods.map((period) => {
    const share = rate ** period;
    return { period, retention: share * 100, customers: Math.round(start * share) };
  });
}
