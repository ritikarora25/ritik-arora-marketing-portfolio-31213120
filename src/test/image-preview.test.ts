import { describe, expect, it } from "vitest";
import { thoughts } from "@/data/thoughts";
import { pageMeta } from "@/lib/seo";
import { directoryHead } from "@/lib/resources";

describe("Large image preview permission", () => {
  for (const path of [
    "/",
    "/thoughts",
    "/tools/retention-calculator",
    ...thoughts.map((thought) => `/thoughts/${thought.slug}`),
  ]) {
    it(`${path} permits large image previews without changing indexing`, () => {
      const meta = pageMeta({ title: "Page", description: "Description", path });
      const robots = meta.filter((tag) => "name" in tag && tag.name === "robots");
      expect(robots).toEqual([{ name: "robots", content: "max-image-preview:large" }]);
    });
  }

  for (const path of ["/resources", "/tools"]) {
    it(`${path} retains large image permission when filtering image tags`, () => {
      const { meta } = directoryHead(path, "Directory", "Description", []);
      expect(meta.filter((tag) => "name" in tag && tag.name === "robots")).toEqual([
        { name: "robots", content: "max-image-preview:large" },
      ]);
    });
  }
});
