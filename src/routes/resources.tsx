import { createFileRoute } from "@tanstack/react-router";
import Resources from "@/pages/Resources";
import { directoryHead, RESOURCE_PATH } from "@/lib/resources";
import { PRODUCT_MARKETING_PATH } from "@/lib/product-marketing";

export const Route = createFileRoute("/resources")({
  head: () =>
    directoryHead(
      RESOURCE_PATH,
      "Marketing Resources: Product Marketing, Tools & Notes — Ritik Arora",
      "Explore Ritik Arora's product marketing hub, free marketing tools and practical notes on CRM, retention, lifecycle marketing and growth across the funnel.",
      [
        { name: "Tools", path: "/tools" },
        { name: "Product Marketing", path: PRODUCT_MARKETING_PATH },
        { name: "Notes on CRM, Retention & Growth", path: "/thoughts" },
      ],
    ),
  component: Resources,
});
