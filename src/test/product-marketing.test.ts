import { describe, expect, it } from "vitest";
import { PRODUCT_MARKETING_PATH, productMarketingCategories } from "@/lib/product-marketing";
import { directoryHead } from "@/lib/resources";
import { SITE } from "@/lib/seo";
import { indexNowUrls } from "@/lib/indexnow";
import { sitemapXml } from "../../scripts/sitemap-xml";

describe("Product Marketing hub discovery", () => {
  it("provides four categories without publishing unfinished destinations", () => {
    expect(productMarketingCategories).toHaveLength(4);
    expect(productMarketingCategories.every((category) => !("path" in category))).toBe(true);
    const urls = indexNowUrls();
    expect(urls).toContain(`${SITE}/product-marketing`);
    expect(urls.some((url) => url.startsWith(`${SITE}/product-marketing/`))).toBe(false);
  });

  it("adds only the hub to the sitemap without fabricated dates", () => {
    const xml = sitemapXml([], "");
    expect(xml).toContain(`<loc>${SITE}/product-marketing</loc>`);
    expect(xml).not.toContain(`${SITE}/product-marketing/`);
    expect(xml).not.toContain("<lastmod>");
  });

  it("ends the breadcrumb at the hub and uses its own canonical", () => {
    const head = directoryHead(PRODUCT_MARKETING_PATH, "Product Marketing", "Category index", []);
    expect(head.links).toEqual([{ rel: "canonical", href: `${SITE}/product-marketing` }]);
    const graph = JSON.parse(head.scripts[0]?.children ?? "{}")["@graph"];
    expect(graph[1].itemListElement.map((item: { name: string }) => item.name)).toEqual([
      "Home",
      "Resources",
      "Product Marketing",
    ]);
    expect(graph[0].mainEntity.numberOfItems).toBe(0);
  });
});
