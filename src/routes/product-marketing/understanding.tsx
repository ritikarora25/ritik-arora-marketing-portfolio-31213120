import { createFileRoute } from "@tanstack/react-router";
import UnderstandingProductMarketing from "@/pages/UnderstandingProductMarketing";
import {
  UNDERSTANDING_PM_DESCRIPTION,
  UNDERSTANDING_PM_PATH,
  UNDERSTANDING_PM_TITLE,
  productMarketingGuideHead,
} from "@/lib/product-marketing";

export const Route = createFileRoute("/product-marketing/understanding")({
  head: () =>
    productMarketingGuideHead(
      UNDERSTANDING_PM_PATH,
      "Understanding Product Marketing",
      UNDERSTANDING_PM_TITLE,
      UNDERSTANDING_PM_DESCRIPTION,
    ),
  component: UnderstandingProductMarketing,
});
