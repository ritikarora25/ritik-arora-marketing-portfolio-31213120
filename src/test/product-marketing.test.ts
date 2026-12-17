import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import {
  INDUSTRIES_PM_PATH,
  PRODUCT_MARKETING_PATH,
  UNDERSTANDING_PM_DESCRIPTION,
  UNDERSTANDING_PM_PATH,
  UNDERSTANDING_PM_TITLE,
  productMarketingCategories,
  productMarketingGuideHead,
  productMarketingPaths,
} from "@/lib/product-marketing";
import { directoryHead } from "@/lib/resources";
import { SITE } from "@/lib/seo";
import { indexNowUrls } from "@/lib/indexnow";
import { llmsFullText } from "@/routes/llms-full[.]txt";
import { sitemapXml } from "../../scripts/sitemap-xml";

const industriesUrl = `${SITE}${INDUSTRIES_PM_PATH}`;
const guideUrl = `${SITE}/product-marketing/understanding`;

describe("Product Marketing hub discovery", () => {
  it("links the two available categories and leaves the other two unlinked", () => {
    expect(productMarketingCategories).toHaveLength(4);
    expect(productMarketingCategories.map((category) => category.path)).toEqual([
      "/product-marketing/understanding",
      INDUSTRIES_PM_PATH,
      undefined,
      undefined,
    ]);
    expect(productMarketingPaths).toEqual([
      PRODUCT_MARKETING_PATH,
      UNDERSTANDING_PM_PATH,
      INDUSTRIES_PM_PATH,
    ]);
  });

  it("lists the hub and the guide, and no unfinished pages, in IndexNow and the sitemap", () => {
    const published = [`${SITE}/product-marketing`, guideUrl, industriesUrl];
    expect(indexNowUrls().filter((url) => url.includes("/product-marketing"))).toEqual(published);
    const xml = sitemapXml([], "");
    const locations = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
    expect(locations.filter((url) => url?.includes("/product-marketing"))).toEqual(published);
    expect(xml).not.toContain("<lastmod>");
  });

  it("ends the hub breadcrumb at the hub and uses its own canonical", () => {
    const head = directoryHead(PRODUCT_MARKETING_PATH, "Product Marketing", "Category index", []);
    expect(head.links).toEqual([{ rel: "canonical", href: `${SITE}/product-marketing` }]);
    const graph = JSON.parse(head.scripts[0]?.children ?? "{}")["@graph"];
    expect(graph[1].itemListElement.map((item: { name: string }) => item.name)).toEqual([
      "Home",
      "Resources",
      "Product Marketing",
    ]);
  });
});

describe("Understanding Product Marketing guide", () => {
  const head = productMarketingGuideHead(
    UNDERSTANDING_PM_PATH,
    "Understanding Product Marketing",
    UNDERSTANDING_PM_TITLE,
    UNDERSTANDING_PM_DESCRIPTION,
  );

  it("uses the agreed search title and description within snippet limits", () => {
    expect(head.meta).toContainEqual({ title: "Understanding Product Marketing | Ritik Arora" });
    expect(head.meta).toContainEqual({
      name: "description",
      content:
        "A practical guide to product marketing: what PMMs do, how positioning and messaging work, and how teams plan launches and go-to-market.",
    });
    expect(UNDERSTANDING_PM_TITLE.length).toBeLessThanOrEqual(60);
    expect(UNDERSTANDING_PM_DESCRIPTION.length).toBeGreaterThanOrEqual(120);
    expect(UNDERSTANDING_PM_DESCRIPTION.length).toBeLessThanOrEqual(160);
  });

  it("points canonical and og:url at itself and permits large image previews", () => {
    expect(head.links).toEqual([{ rel: "canonical", href: guideUrl }]);
    expect(head.meta).toContainEqual({ property: "og:url", content: guideUrl });
    expect(head.meta).toContainEqual({ name: "robots", content: "max-image-preview:large" });
  });

  it("describes a WebPage with a full breadcrumb trail and no invented dates or ratings", () => {
    const json = head.scripts[0]?.children ?? "{}";
    const graph = JSON.parse(json)["@graph"];
    expect(graph[0]["@type"]).toBe("WebPage");
    expect(graph[1].name).toBe("Breadcrumbs");
    expect(graph[1].itemListElement.map((item: { item: string }) => item.item)).toEqual([
      `${SITE}/`,
      `${SITE}/resources`,
      `${SITE}/product-marketing`,
      guideUrl,
    ]);
    expect(json).not.toMatch(/datePublished|dateModified|aggregateRating|review|FAQPage/);
  });

  it("is listed in both AI discovery files", () => {
    expect(readFileSync("public/llms.txt", "utf8")).toContain(`(${guideUrl})`);
    expect(llmsFullText()).toContain(guideUrl);
  });
});
