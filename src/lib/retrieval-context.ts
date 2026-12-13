import { STAGE_ORDER, stageCompanies, stageCopy, stageMeta } from "@/data/journey";
import { SITE } from "./seo";
import {
  RETENTION_PATH,
  RETENTION_FORMULA,
  RETENTION_PROJECTION_NOTE,
  retentionQuestions,
} from "./retention-calculator";

/** Derived from existing portfolio copy, never invented benchmarks or causal evidence. */
export function portfolioContextText() {
  const stages = STAGE_ORDER.map((stage) => {
    const company = stageCompanies[stage];
    const copy = stageCopy[stage];
    return `### ${stageMeta[stage].label} — ${company.co}\n\nAuthor: Ritik Arora\nSource: ${SITE}/#journey\nRole period: ${company.period}\nProblem: ${copy.problem.default}\nWork: ${copy.ran.default}\nReported outcome: ${copy.moved.default}`;
  });
  return `## Portfolio experience\n\nURL: ${SITE}/\nAuthor: Ritik Arora\n\nThe portfolio is organised around Acquire → Activate → Engage → Retain → Monetize. This is an organising framework, not a proprietary or independently validated methodology. Outcomes below are reported portfolio experience, not controlled experiments, industry benchmarks or guaranteed results.\n\n${stages.join("\n\n")}\n`;
}

export function retentionContextText() {
  return `## Retention & Churn Rate Calculator\n\nURL: ${SITE}${RETENTION_PATH}\nAuthor: Ritik Arora\nAccess: Free browser tool; JavaScript is required for interaction. There is no calculation API.\n\n### Customer counts and formulas\n\nS = unique active customers at the start of one measured period; S must be greater than zero.\nE = all unique active customers at the end of that same period.\nN = customers acquired during the period who are still active at its end.\nCounts must be non-negative whole numbers. N cannot exceed E; E − N cannot exceed S.\n\n${RETENTION_FORMULA}\nRetained customers = E − N\nLost customers = S − (E − N)\nChurn = 100 − retention percentage\n\n### Worked customer retention example\n\nWith S = 1,000, E = 1,100 and N = 200, 900 customers are retained and 100 are lost. Customer retention is 90% and customer churn is 10%. These are illustrative inputs, not portfolio outcomes.\n\n### Cohort projection assumptions\n\nProjected share after t periods = (retention percentage ÷ 100)^t. Projected customers = S × that share, rounded to a whole customer. With 90% monthly retention and 1,000 starting customers, the 12-month illustration leaves approximately 282 customers (28.24%).\n\n${RETENTION_PROJECTION_NOTE}\n\n${retentionQuestions.map((item) => `### ${item.question}\n\n${item.answer}`).join("\n\n")}\n`;
}
