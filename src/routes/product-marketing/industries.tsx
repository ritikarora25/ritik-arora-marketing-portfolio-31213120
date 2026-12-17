import { createFileRoute } from "@tanstack/react-router";
import ProductMarketingIndustries from "@/pages/ProductMarketingIndustries";
import {
  INDUSTRIES_PM_DESCRIPTION,
  INDUSTRIES_PM_PATH,
  INDUSTRIES_PM_TITLE,
  productMarketingGuideHead,
} from "@/lib/product-marketing";

export const Route = createFileRoute("/product-marketing/industries")({
  head: () =>
    productMarketingGuideHead(
      INDUSTRIES_PM_PATH,
      "Product Marketing by Industry",
      INDUSTRIES_PM_TITLE,
      INDUSTRIES_PM_DESCRIPTION,
    ),
  component: ProductMarketingIndustries,
});
