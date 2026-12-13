import { createFileRoute } from "@tanstack/react-router";
import RetentionCalculator from "@/pages/RetentionCalculator";
import { SITE, pageMeta } from "@/lib/seo";
import { RETENTION_PATH } from "@/lib/retention-calculator";
import { marketingEntities } from "@/lib/marketing-entities";
import { profileJsonLd } from "@/lib/profile-jsonld";

export const Route = createFileRoute("/tools/retention-calculator")({
  head: () => ({
    meta: pageMeta({
      title: "Free Customer Retention & Churn Rate Calculator | Ritik Arora",
      description:
        "Calculate customer retention and churn rates for any period. Enter starting, new and ending customer counts to see percentages, retained customers and formulas.",
      path: RETENTION_PATH,
    }).filter(
      (tag) =>
        !("property" in tag && tag.property?.startsWith("og:image")) &&
        !("name" in tag && tag.name === "twitter:image"),
    ),
    links: [{ rel: "canonical", href: `${SITE}${RETENTION_PATH}` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebApplication",
              "@id": `${SITE}${RETENTION_PATH}#application`,
              name: "Retention & Churn Rate Calculator",
              url: `${SITE}${RETENTION_PATH}`,
              applicationCategory: "BusinessApplication",
              operatingSystem: "Any",
              browserRequirements: "Requires JavaScript",
              description:
                "Free browser calculator for customer retention, churn and constant-rate cohort illustrations. Enter starting, ending and new customers still active; not a revenue retention calculator or forecasting service.",
              about: marketingEntities.retention,
              author: { "@id": profileJsonLd.mainEntity["@id"] },
              featureList: [
                "Customer retention and churn percentages",
                "Retained and lost starting customers",
                "Constant monthly-rate illustrations for 1, 3, 6 and 12 months",
                "Copy results with formula and assumptions",
              ],
              potentialAction: {
                "@type": "UseAction",
                name: "Use the retention and churn calculator",
                description:
                  "Open the page and enter customer counts in the browser form. No calculation API is provided.",
                target: {
                  "@type": "EntryPoint",
                  urlTemplate: `${SITE}${RETENTION_PATH}`,
                  actionPlatform: [
                    "https://schema.org/DesktopWebPlatform",
                    "https://schema.org/MobileWebPlatform",
                  ],
                },
              },
              offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            },
            {
              "@type": "BreadcrumbList",
              name: "Breadcrumbs",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Ritik Arora", item: `${SITE}/` },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Retention & Churn Rate Calculator",
                  item: `${SITE}${RETENTION_PATH}`,
                },
              ],
            },
            profileJsonLd.mainEntity,
          ],
        }),
      },
    ],
  }),
  component: RetentionCalculator,
});
