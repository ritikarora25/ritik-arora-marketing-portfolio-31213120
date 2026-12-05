import { createFileRoute } from "@tanstack/react-router";
import Tools from "@/pages/Tools";
import { directoryHead, TOOLS_PATH } from "@/lib/resources";
import { RETENTION_PATH } from "@/lib/retention-calculator";

export const Route = createFileRoute("/tools/")({
  head: () =>
    directoryHead(
      TOOLS_PATH,
      "Free Marketing Tools & Calculators — Ritik Arora",
      "Use Ritik Arora's free retention and churn calculator to measure customer rates, explore cohort projections and make better lifecycle marketing decisions.",
      [{ name: "Retention & Churn Calculator", path: RETENTION_PATH }],
    ),
  component: Tools,
});
