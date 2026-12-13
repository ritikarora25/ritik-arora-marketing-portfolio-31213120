/** Topic references are identities, not endorsements or claims of search ranking. */
export const marketingEntities = {
  crm: {
    "@type": "Thing",
    name: "Customer relationship management",
    alternateName: "CRM",
    sameAs: "https://en.wikipedia.org/wiki/Customer_relationship_management",
  },
  retention: {
    "@type": "Thing",
    name: "Customer retention",
    sameAs: "https://en.wikipedia.org/wiki/Customer_retention",
  },
  productMarketing: {
    "@type": "Thing",
    name: "Product marketing",
    sameAs: "https://en.wikipedia.org/wiki/Product_marketing",
  },
  customerValue: {
    "@type": "Thing",
    name: "Customer lifetime value",
    alternateName: ["CLV", "LTV"],
    sameAs: "https://en.wikipedia.org/wiki/Customer_lifetime_value",
  },
} as const;

/** Only explicit content labels select topics; never infer tool experience or partnerships. */
export function articleTopics(slug: string, tags: readonly string[]) {
  return [
    ...(tags.includes("CRM") ? [marketingEntities.crm] : []),
    ...(tags.includes("Retention") ? [marketingEntities.retention] : []),
    ...(tags.includes("Product Marketing") ? [marketingEntities.productMarketing] : []),
    ...(slug === "ltv-vs-clv" ? [marketingEntities.customerValue] : []),
  ];
}
