import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  industries,
  industriesGuideMarkdown,
  industrySources,
} from "@/data/product-marketing-industries";
import {
  INDUSTRIES_PM_DESCRIPTION,
  INDUSTRIES_PM_PATH,
  INDUSTRIES_PM_TITLE,
  productMarketingGuideHead,
} from "@/lib/product-marketing";
import { SITE } from "@/lib/seo";
import { llmsFullText } from "@/routes/llms-full[.]txt";

const url = `${SITE}${INDUSTRIES_PM_PATH}`;
describe("Industry guide discovery", () => {
  it("has self-referencing metadata and named breadcrumbs, without invented dates", () => {
    const head = productMarketingGuideHead(
      INDUSTRIES_PM_PATH,
      "Product Marketing by Industry",
      INDUSTRIES_PM_TITLE,
      INDUSTRIES_PM_DESCRIPTION,
    );
    expect(head.links).toEqual([{ rel: "canonical", href: url }]);
    expect(head.meta).toContainEqual({ property: "og:url", content: url });
    expect(head.meta).toContainEqual({ name: "robots", content: "max-image-preview:large" });
    expect(INDUSTRIES_PM_TITLE.length).toBeLessThanOrEqual(60);
    expect(INDUSTRIES_PM_DESCRIPTION.length).toBeGreaterThanOrEqual(120);
    expect(INDUSTRIES_PM_DESCRIPTION.length).toBeLessThanOrEqual(160);
    const json = head.scripts[0]?.children ?? "{}";
    const graph = JSON.parse(json)["@graph"];
    expect(graph[0]["@type"]).toBe("WebPage");
    expect(graph[1].name).toBe("Breadcrumbs");
    expect(graph[1].itemListElement.at(-1).item).toBe(url);
    expect(json).not.toMatch(/datePublished|dateModified|FAQPage|aggregateRating/);
  });
  it("exports the same examples, caveats and source URLs to AI readers", () => {
    const text = industriesGuideMarkdown();
    const full = llmsFullText();
    expect(industries).toHaveLength(6);
    expect(full).toContain(url);
    expect(full).toContain(text);
    for (const industry of industries) {
      expect(text).toContain(industry.example.text);
      expect(text).toContain(industry.pitfall);
      for (const index of [...industry.example.sources, ...industry.note.sources]) {
        const source = industrySources[index];
        expect(source).toBeDefined();
        expect(text).toContain(source?.url);
      }
    }
    expect(readFileSync("public/llms.txt", "utf8")).toContain(`(${url})`);
  });
});
