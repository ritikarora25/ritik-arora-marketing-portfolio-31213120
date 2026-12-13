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

export const RETENTION_FORMULA = "Retention = (E − N) ÷ S × 100";
export const RETENTION_PROJECTION_NOTE =
  "The chart assumes the measured rate holds each month. Use it as a monthly projection only when your input period is one month. A quarterly or annual rate represents quarters or years, not months. This is a constant-rate illustration, not a forecast of actual customer behaviour.";

export const retentionQuestions = [
  {
    id: "retention-versus-churn",
    question: "What is the difference between customer retention and churn?",
    answer:
      "Customer retention is the share of starting customers still active at period end. Customer churn is the share of that same starting cohort lost during the period. For this calculator, retention and churn add up to 100%; neither measures revenue expansion.",
  },
  {
    id: "new-customer-count",
    question: "Which new customers should I subtract when calculating retention?",
    answer:
      "Subtract only customers acquired during the measured period who are still active at its end. Do not subtract every signup or purchase. Exclude older reactivated customers from the starting cohort and use the same definition of active for all three counts.",
  },
  {
    id: "retention-projection-period",
    question: "Can a retention rate predict customers remaining after 3, 6 or 12 months?",
    answer: RETENTION_PROJECTION_NOTE,
  },
] as const;

export const PROJECTION_PERIODS = [1, 3, 6, 12] as const;

/** Compounds one period's retention rate across later periods (constant-decay baseline). */
export function projectRetention(start: number, retention: number, periods = PROJECTION_PERIODS) {
  const rate = retention / 100;
  return periods.map((period) => {
    const share = rate ** period;
    return { period, retention: share * 100, customers: Math.round(start * share) };
  });
}
