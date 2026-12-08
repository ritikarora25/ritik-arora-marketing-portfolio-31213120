import { readFileSync, existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { thoughts } from "@/data/thoughts";
import { articleCover, SITE } from "@/lib/seo";
import { articleJsonLd } from "@/lib/content-jsonld";

describe("Article cover and discovery integrity", () => {
  it("keeps share images and responsive cover assets available for every article", () => {
    for (const post of thoughts) {
      const cover = articleCover(post.slug);
      expect(cover.share).toBe(`${SITE}${cover.src}`);
      for (const path of [cover.src, cover.webp, `/og/${post.slug}-640.webp`]) {
        expect(existsSync(`public${path}`), path).toBe(true);
      }
      const article = articleJsonLd(post)["@graph"].find((item) => "headline" in item);
      expect(article && "image" in article ? article.image : undefined).toBe(cover.share);
    }
  });

  it("includes every article in the short discovery guide", () => {
    const guide = readFileSync("public/llms.txt", "utf8");
    for (const post of thoughts) expect(guide).toContain(`${SITE}/thoughts/${post.slug}`);
  });
});
