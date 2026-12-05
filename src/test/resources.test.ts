import { describe, expect, it } from "vitest";
import { directoryHead } from "@/lib/resources";
import { SITE } from "@/lib/seo";

describe("Directory discovery", () => {
  for (const path of ["/resources", "/tools"]) {
    it(`${path} has a self-referencing canonical and collection identity`, () => {
      const head = directoryHead(path, "Marketing resources", "Marketing tools and notes", [
        { name: "Notes", path: "/thoughts" },
      ]);
      expect(head.links).toEqual([{ rel: "canonical", href: `${SITE}${path}` }]);
      const graph = JSON.parse(head.scripts[0]?.children ?? "{}")["@graph"];
      expect(graph[0].url).toBe(`${SITE}${path}`);
      expect(graph[0].mainEntity.itemListElement[0].url).toBe(`${SITE}/thoughts`);
      expect(graph[1].itemListElement.at(-1).item).toBe(`${SITE}${path}`);
    });
  }
});
