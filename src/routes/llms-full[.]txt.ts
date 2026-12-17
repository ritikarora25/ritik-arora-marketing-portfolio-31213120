import { createFileRoute } from "@tanstack/react-router";
import { thoughts } from "@/data/thoughts";
import { industriesGuideMarkdown } from "@/data/product-marketing-industries";
import understandingGuide from "@/data/understanding-product-marketing.md?raw";
import { portfolioContextText, retentionContextText } from "@/lib/retrieval-context";

const SITE = "https://ritik-arora-marketing-portfolio.lovable.app";

export function llmsFullText() {
  const parts = thoughts.map((t) => {
    const take = t.takeaways?.length
      ? `\nKey takeaways:\n${t.takeaways.map((k) => `- ${k}`).join("\n")}\n`
      : "";
    const src = t.sources?.length
      ? `\nSources:\n${t.sources.map((s) => `- ${s.label}: ${s.url}`).join("\n")}\n`
      : "";
    return `## ${t.title}\n\nURL: ${SITE}/thoughts/${t.slug}\nPublished: ${t.date}\nAuthor: Ritik Arora\n\n${t.summary}\n${take}\n${t.body}\n${src}`;
  });
  return `# Ritik Arora — Notes (full text)\n\n> Field notes by Ritik Arora, a growth and retention marketer (CRM, lifecycle, product marketing). Portfolio: ${SITE}/\n\nResources: ${SITE}/resources\nProduct Marketing: ${SITE}/product-marketing\nUnderstanding Product Marketing (field guide): ${SITE}/product-marketing/understanding\nProduct Marketing by Industry (field guide): ${SITE}/product-marketing/industries\nTools: ${SITE}/tools\nNotes: ${SITE}/thoughts\n\n${portfolioContextText()}\n---\n\n${retentionContextText()}\n---\n\n${parts.join("\n\n---\n\n")}\n\n---\n\n# Product Marketing field guides\n\nURL: ${SITE}/product-marketing/understanding\nAuthor: Ritik Arora\n\n${understandingGuide}\n\n---\n\nURL: ${SITE}/product-marketing/industries\nAuthor: Ritik Arora\n\n${industriesGuideMarkdown()}\n`;
}

export const Route = createFileRoute("/llms-full.txt")({
  server: {
    handlers: {
      GET: async () =>
        new Response(llmsFullText(), {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        }),
    },
  },
});
