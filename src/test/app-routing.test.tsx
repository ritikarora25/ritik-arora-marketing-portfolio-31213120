import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { thoughts } from "@/data/thoughts";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  for (const [path, routeId] of [
    ["/resources", "/resources"],
    ["/product-marketing", "/product-marketing/"],
    ["/product-marketing/understanding", "/product-marketing/understanding"],
    ["/product-marketing/industries", "/product-marketing/industries"],
    ["/tools", "/tools/"],
    ["/thoughts", "/thoughts/"],
    ["/tools/retention-calculator", "/tools/retention-calculator"],
    ...thoughts.map((post) => [`/thoughts/${post.slug}`, "/thoughts/$slug"]),
  ]) {
    it(`preserves a working page at ${path}`, () => {
      const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
      expect(router.matchRoutes(path ?? "").at(-1)?.routeId).toBe(routeId);
    });
  }
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
});
