import { createFileRoute } from "@tanstack/react-router";
import Resources from "@/pages/Resources";
import { directoryHead, RESOURCE_PATH } from "@/lib/resources";

export const Route = createFileRoute("/resources")({
  head: () =>
    directoryHead(
      RESOURCE_PATH,
      "Marketing Resources: Tools & Notes — Ritik Arora",
      "Explore Ritik Arora's free marketing tools and practical notes on CRM, retention, lifecycle marketing and growth, grounded in work across the funnel.",
      [
        { name: "Tools", path: "/tools" },
        { name: "Notes on CRM, Retention & Growth", path: "/thoughts" },
      ],
    ),
  component: Resources,
});
