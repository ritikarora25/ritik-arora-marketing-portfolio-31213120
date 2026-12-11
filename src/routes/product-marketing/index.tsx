import { createFileRoute } from "@tanstack/react-router";
import ProductMarketing from "@/pages/ProductMarketing";
import { directoryHead } from "@/lib/resources";
import {
  PRODUCT_MARKETING_PATH,
  publishedProductMarketingCategories,
} from "@/lib/product-marketing";

export const Route = createFileRoute("/product-marketing/")({
  head: () =>
    directoryHead(
      PRODUCT_MARKETING_PATH,
      "Product Marketing: Foundations, Industries & Careers — Ritik Arora",
      "Explore Ritik Arora's product marketing hub, organised into understanding product marketing, industry applications, career and learning, and research perspectives.",
      publishedProductMarketingCategories.map(({ name, path }) => ({ name, path })),
    ),
  component: ProductMarketing,
});
