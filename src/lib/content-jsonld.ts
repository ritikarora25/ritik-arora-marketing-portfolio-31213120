import { allGlossaryTerms, termSlug } from "@/data/glossary";
import type { Thought } from "@/data/thoughts";
import { profileJsonLd } from "@/lib/profile-jsonld";
import { SITE, articleCover } from "@/lib/seo";
import { articleTopics } from "@/lib/marketing-entities";

export const websiteJsonLd = {
  "@type": "WebSite",
  "@id": `${SITE}/#website`,
  url: `${SITE}/`,
  name: "Ritik Arora — Growth & Marketing",
  inLanguage: "en",
  publisher: { "@id": `${SITE}/#person` },
};

const person = profileJsonLd.mainEntity;
const blogId = `${SITE}/thoughts#blog`;

function breadcrumbs(items: { name: string; url: string }[], id: string) {
  return {
    "@type": "BreadcrumbList",
    "@id": id,
    name: "Breadcrumbs",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function thoughtsJsonLd(posts: Thought[]) {
  const url = `${SITE}/thoughts`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      person,
      websiteJsonLd,
      {
        "@type": "Blog",
        "@id": blogId,
        url,
        name: "Thoughts on CRM & Retention — Ritik Arora",
        author: { "@id": person["@id"] },
        isPartOf: { "@id": websiteJsonLd["@id"] },
      },
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: "Thoughts on CRM & Retention — Ritik Arora",
        inLanguage: "en",
        isPartOf: { "@id": blogId },
        breadcrumb: { "@id": `${url}#breadcrumbs` },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: posts.length,
          itemListElement: posts.map((post, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: `${SITE}/thoughts/${post.slug}`,
            name: post.title,
          })),
        },
      },
      breadcrumbs(
        [
          { name: "Home", url: `${SITE}/` },
          { name: "Thoughts", url },
        ],
        `${url}#breadcrumbs`,
      ),
    ],
  };
}

export function articleJsonLd(post: Thought) {
  const url = `${SITE}/thoughts/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      person,
      websiteJsonLd,
      {
        "@type": ["Article", "BlogPosting"],
        "@id": `${url}#article`,
        url,
        headline: post.title,
        description: post.summary,
        ...(post.takeaways?.length ? { abstract: post.takeaways.join(" ") } : {}),
        datePublished: post.date,
        ...(post.updated ? { dateModified: post.updated } : {}),
        keywords: post.tags.join(", "),
        ...(articleTopics(post.slug, post.tags).length
          ? { about: articleTopics(post.slug, post.tags) }
          : {}),
        inLanguage: "en",
        author: { "@type": "Person", "@id": person["@id"], name: person.name, url: person.url },
        publisher: { "@id": person["@id"] },
        mainEntityOfPage: { "@id": `${url}#webpage` },
        image: articleCover(post.slug).share,
        isPartOf: {
          "@type": "Blog",
          "@id": blogId,
          url: `${SITE}/thoughts`,
          name: "Thoughts on CRM & Retention",
        },
        ...(post.sources?.length
          ? {
              citation: post.sources.map((source) => ({
                "@type": "CreativeWork",
                name: source.label,
                url: new URL(source.url, `${SITE}/`).href,
              })),
            }
          : {}),
      },
      ...(post.slug === "marketing-glossary"
        ? [
            {
              "@type": "DefinedTermSet",
              "@id": `${url}#glossary`,
              name: post.title,
              url,
              hasDefinedTerm: allGlossaryTerms().map((t) => ({
                "@type": "DefinedTerm",
                "@id": `${url}#${termSlug(t.term)}`,
                url: `${url}#${termSlug(t.term)}`,
                name: t.term,
                description: t.formula ? `${t.meaning} Formula: ${t.formula}.` : t.meaning,
                inDefinedTermSet: { "@id": `${url}#glossary` },
                citation: { "@type": "CreativeWork", name: t.src[0], url: t.src[1] },
              })),
            },
          ]
        : []),
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: post.title,
        isPartOf: { "@id": websiteJsonLd["@id"] },
        mainEntity: { "@id": `${url}#article` },
        breadcrumb: { "@id": `${url}#breadcrumbs` },
      },
      breadcrumbs(
        [
          { name: "Home", url: `${SITE}/` },
          { name: "Thoughts", url: `${SITE}/thoughts` },
          { name: post.title, url },
        ],
        `${url}#breadcrumbs`,
      ),
    ],
  };
}
