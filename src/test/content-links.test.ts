import { describe, expect, it } from "vitest";
import { thoughts } from "@/data/thoughts";
import { STAGE_ORDER } from "@/data/journey";
import { allGlossaryTerms } from "@/data/glossary";
import { RETENTION_PATH } from "@/lib/retention-calculator";
import {
  calculatorReadingLinks,
  glossaryResourceLinks,
  noteResourceLinks,
  stageResourceLinks,
} from "@/lib/content-links";

describe("Contextual resource navigation", () => {
  it("only points to existing destinations, with no self-links or duplicate destinations", () => {
    const destinations = new Set([RETENTION_PATH, ...thoughts.map((t) => `/thoughts/${t.slug}`)]);
    const groups = [
      ...Object.entries(noteResourceLinks).map(([slug, links]) => ({
        source: `/thoughts/${slug}`,
        links,
      })),
      ...Object.values(stageResourceLinks).map((links) => ({ source: "/", links })),
      { source: RETENTION_PATH, links: calculatorReadingLinks },
    ];
    for (const { source, links } of groups) {
      expect(new Set(links.map((link) => link.path)).size).toBe(links.length);
      for (const link of links) {
        expect(destinations.has(link.path), link.path).toBe(true);
        expect(link.path).not.toBe(source);
      }
    }
  });

  it("gives every existing note and funnel stage a curated next step", () => {
    expect(Object.keys(noteResourceLinks).sort()).toEqual(thoughts.map((t) => t.slug).sort());
    expect(Object.keys(stageResourceLinks).sort()).toEqual([...STAGE_ORDER].sort());
    for (const links of Object.values(noteResourceLinks)) expect(links.length).toBeGreaterThan(0);
  });

  it("connects retention definitions and the Retain stage directly to the calculator", () => {
    const terms = new Set(allGlossaryTerms().map((term) => term.term));
    for (const term of ["Churn rate", "Customer retention rate", "Cohort analysis"]) {
      expect(terms.has(term)).toBe(true);
      expect(glossaryResourceLinks[term]?.path).toBe(RETENTION_PATH);
    }
    expect(stageResourceLinks.retain.map((link) => link.path)).toContain(RETENTION_PATH);
    expect(noteResourceLinks["retention-rate-formula"]?.map((link) => link.path)).toContain(
      RETENTION_PATH,
    );
  });

  it("does not force a retention calculator link onto the pre-sales product-marketing note", () => {
    expect(
      noteResourceLinks["what-does-a-product-marketer-do"]?.map((link) => link.path),
    ).not.toContain(RETENTION_PATH);
  });
});
