import { SITE, pageMeta } from "@/lib/seo";
import { PRODUCT_MARKETING_PATH } from "@/lib/product-marketing";

export const RESOURCE_PATH = "/resources";
export const TOOLS_PATH = "/tools";

export function directoryHead(
  path: string,
  title: string,
  description: string,
  items: { name: string; path: string }[],
) {
  const url = `${SITE}${path}`;
  const trail = [
    { name: "Home", path: "/" },
    { name: "Resources", path: RESOURCE_PATH },
    ...(path === TOOLS_PATH ? [{ name: "Tools", path: TOOLS_PATH }] : []),
    ...(path === PRODUCT_MARKETING_PATH
      ? [{ name: "Product Marketing", path: PRODUCT_MARKETING_PATH }]
      : []),
  ];
  return {
    meta: pageMeta({ title, description, path }).filter(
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
              "@type": "CollectionPage",
              "@id": `${url}#webpage`,
              url,
              name: title,
              description,
              isPartOf: { "@id": `${SITE}/#website` },
              breadcrumb: { "@id": `${url}#breadcrumbs` },
              mainEntity: {
                "@type": "ItemList",
                numberOfItems: items.length,
                itemListElement: items.map((item, index) => ({
                  "@type": "ListItem",
                  position: index + 1,
                  name: item.name,
                  url: `${SITE}${item.path}`,
                })),
              },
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
          ],
        }),
      },
    ],
  };
}
