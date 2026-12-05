import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { thoughts } from "@/data/thoughts";
import { INDEXNOW_KEY, indexNowPayload } from "@/lib/indexnow";

describe("IndexNow", () => {
  for (const path of ["/resources", "/tools"]) {
    it(`includes the ${path} directory`, () => {
      expect(indexNowPayload().urlList).toContain(
        `https://ritik-arora-marketing-portfolio.lovable.app${path}`,
      );
    });
  }
  it("lists the homepage, Thoughts and every article", () => {
    const urls = indexNowPayload().urlList;
    expect(urls).toContain("https://ritik-arora-marketing-portfolio.lovable.app/");
    expect(urls).toContain("https://ritik-arora-marketing-portfolio.lovable.app/thoughts");
    expect(urls).toContain(
      "https://ritik-arora-marketing-portfolio.lovable.app/tools/retention-calculator",
    );
    for (const t of thoughts)
      expect(urls).toContain(
        `https://ritik-arora-marketing-portfolio.lovable.app/thoughts/${t.slug}`,
      );
  });
  it("publishes a key file matching the key", () => {
    const file = `public/${INDEXNOW_KEY}.txt`;
    expect(existsSync(file)).toBe(true);
    expect(readFileSync(file, "utf8").trim()).toBe(INDEXNOW_KEY);
  });
});
