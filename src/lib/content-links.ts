import type { StageId } from "@/data/journey";
import { RETENTION_PATH } from "@/lib/retention-calculator";

export interface ContentLink {
  path: string;
  label: string;
}

export const retentionCalculatorLink: ContentLink = {
  path: RETENTION_PATH,
  label: "Calculate customer retention & churn",
};

const auditLink: ContentLink = {
  path: "/thoughts/growth-marketing-audit-checklist",
  label: "Audit your growth funnel",
};
const lifecycleLink: ContentLink = {
  path: "/thoughts/lifecycle-marketing-strategy",
  label: "Plan your lifecycle marketing strategy",
};
const reactivationLink: ContentLink = {
  path: "/thoughts/customer-reactivation-before-win-back-campaign",
  label: "Diagnose why customers stopped buying",
};
const formulaLink: ContentLink = {
  path: "/thoughts/retention-rate-formula",
  label: "Define your retention window & cohort",
};

/** Curated next steps; no automatic keyword matching or article-body rewrites. */
export const noteResourceLinks: Record<string, readonly ContentLink[]> = {
  "ltv-vs-clv": [retentionCalculatorLink, auditLink],
  "growth-marketing-audit-checklist": [retentionCalculatorLink, lifecycleLink],
  "what-does-a-product-marketer-do": [auditLink, lifecycleLink],
  "how-to-choose-freelance-growth-marketer": [auditLink, retentionCalculatorLink],
  "marketing-glossary": [retentionCalculatorLink, auditLink],
  "retention-rate-formula": [retentionCalculatorLink, reactivationLink],
  "lifecycle-marketing-strategy": [retentionCalculatorLink, auditLink],
  "best-crm-for-2027": [retentionCalculatorLink, auditLink],
  "customer-reactivation-before-win-back-campaign": [retentionCalculatorLink, formulaLink],
  "crm-vs-product-problem": [retentionCalculatorLink, auditLink],
};

export const glossaryResourceLinks: Record<string, ContentLink> = {
  "Churn rate": retentionCalculatorLink,
  "Customer retention rate": retentionCalculatorLink,
  "Cohort analysis": retentionCalculatorLink,
};

export const stageResourceLinks: Record<StageId, readonly ContentLink[]> = {
  acquire: [auditLink],
  activate: [lifecycleLink],
  engage: [
    { path: "/thoughts/best-crm-for-2027", label: "Compare Sales CRM & engagement platforms" },
  ],
  retain: [retentionCalculatorLink, reactivationLink],
  monetize: [auditLink, { path: "/thoughts/ltv-vs-clv", label: "Clarify LTV vs CLV in marketing" }],
};

export const calculatorReadingLinks: readonly ContentLink[] = [
  formulaLink,
  reactivationLink,
  lifecycleLink,
  auditLink,
  { path: "/thoughts/ltv-vs-clv", label: "Understand how retention connects to customer value" },
];
