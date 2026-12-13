import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { STAGE_ORDER, stageCopy, stageCompanies } from "@/data/journey";
import { portfolioContextText, retentionContextText } from "@/lib/retrieval-context";
import { calculateRetention, projectRetention } from "@/lib/retention-calculator";
import { articleTopics } from "@/lib/marketing-entities";

describe("Truthful retrieval context", () => {
  it("keeps portfolio outcomes attributed to the actual stage and company", () => {
    const text = portfolioContextText();
    for (const stage of STAGE_ORDER) {
      expect(text).toContain(stageCompanies[stage].co);
      expect(text).toContain(stageCopy[stage].moved.default);
    }
    expect(text).toContain("not controlled experiments, industry benchmarks or guaranteed results");
  });

  it("documents the same cohort calculation and projection as the tool", () => {
    const text = retentionContextText();
    const result = calculateRetention({ start: "1000", end: "1100", newCustomers: "200" });
    expect(result).toMatchObject({ retention: 90, churn: 10, retained: 900, lost: 100 });
    expect(text).toContain("900 customers are retained and 100 are lost");
    expect(text).toContain("90% and customer churn is 10%");
    const projection = projectRetention(1000, 90).find((row) => row.period === 12);
    expect(projection?.customers).toBe(282);
    expect(text).toContain("282 customers (28.24%)");
    expect(text).toContain("quarterly or annual rate represents quarters or years, not months");
    expect(text).toContain("There is no calculation API");
  });

  it("only attaches topics supported by an explicit label or customer value article", () => {
    expect(articleTopics("unrelated", [])).toEqual([]);
    expect(articleTopics("crm-note", ["CRM"]).map((topic) => topic.name)).toEqual([
      "Customer relationship management",
    ]);
    expect(articleTopics("ltv-vs-clv", []).map((topic) => topic.name)).toEqual([
      "Customer lifetime value",
    ]);
  });

  it("keeps the optional llms section last and includes the tool guide", () => {
    const guide = readFileSync("public/llms.txt", "utf8");
    expect(guide).toContain("## Tools");
    expect(guide.match(/^## .+$/gm)?.at(-1)).toBe("## Optional");
    expect(guide).not.toMatch(/^### /m);
    expect(guide).toContain("not a calculation API");
  });
});
