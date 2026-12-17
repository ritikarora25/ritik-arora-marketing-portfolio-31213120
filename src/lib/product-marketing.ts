import { SITE, pageMeta } from "./seo";
import { marketingEntities } from "./marketing-entities";
import { profileJsonLd } from "./profile-jsonld";

export const PRODUCT_MARKETING_PATH = "/product-marketing";
export const UNDERSTANDING_PM_PATH = `${PRODUCT_MARKETING_PATH}/understanding`;
export const INDUSTRIES_PM_PATH = `${PRODUCT_MARKETING_PATH}/industries`;
export const INDUSTRIES_PM_TITLE = "Product Marketing by Industry: 6 Real Examples | Ritik Arora";
export const INDUSTRIES_PM_DESCRIPTION =
  "How product marketing differs across B2B SaaS, fintech, e-commerce, healthcare, D2C and gaming, with six real examples, practical metrics and common pitfalls.";

export type ProductMarketingCategory = { number: string; name: string; path?: string };

// A category gets a path only once its page is published.
export const productMarketingCategories: readonly ProductMarketingCategory[] = [
  { number: "01", name: "Understanding Product Marketing", path: UNDERSTANDING_PM_PATH },
  { number: "02", name: "Product Marketing by Industry", path: INDUSTRIES_PM_PATH },
  { number: "03", name: "Career & Learning" },
  { number: "04", name: "Research & Perspectives" },
];

export const publishedProductMarketingCategories = productMarketingCategories.filter(
  (category): category is ProductMarketingCategory & { path: string } =>
    category.path !== undefined,
);

/** Hub plus every published category page, for sitemap and IndexNow. */
export const productMarketingPaths = [
  PRODUCT_MARKETING_PATH,
  ...publishedProductMarketingCategories.map((category) => category.path),
];

export const UNDERSTANDING_PM_TITLE = "Understanding Product Marketing | Ritik Arora";
export const UNDERSTANDING_PM_DESCRIPTION =
  "A practical guide to product marketing: what PMMs do, how positioning and messaging work, and how teams plan launches and go-to-market.";

/** Head for a Product Marketing guide page: WebPage + named breadcrumbs, no dates. */
export function productMarketingGuideHead(
  path: string,
  name: string,
  title: string,
  description: string,
) {
  const url = `${SITE}${path}`;
  const trail = [
    { name: "Home", path: "/" },
    { name: "Resources", path: "/resources" },
    { name: "Product Marketing", path: PRODUCT_MARKETING_PATH },
    { name, path },
  ];
  return {
    meta: pageMeta({ title, description, path, type: "article" }).filter(
      (tag) =>
        !("property" in tag && tag.property?.startsWith("og:image")) &&
        !("name" in tag && tag.name === "twitter:image"),
    ),
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": `${url}#webpage`,
              url,
              name,
              description,
              inLanguage: "en",
              isPartOf: { "@id": `${SITE}/#website` },
              author: { "@id": `${SITE}/#person` },
              about: marketingEntities.productMarketing,
              breadcrumb: { "@id": `${url}#breadcrumbs` },
            },
            {
              "@type": "BreadcrumbList",
              "@id": `${url}#breadcrumbs`,
              name: "Breadcrumbs",
              itemListElement: trail.map((item, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: item.name,
                item: `${SITE}${item.path}`,
              })),
            },
            profileJsonLd.mainEntity,
          ],
        }),
      },
    ],
  };
}
