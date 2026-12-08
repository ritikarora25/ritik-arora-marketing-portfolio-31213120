# Project rules

- Per-page title, description, canonical, Open Graph/Twitter tags and JSON-LD live in each route's `head()` under `src/routes/` (built with `pageMeta` in `src/lib/seo.ts`) — the site is server-rendered with TanStack Start so social crawlers see them; never reintroduce react-helmet or put per-page tags in components.
- Site-wide head (analytics, verification, fonts) lives in `src/routes/__root.tsx`; there is no index.html.
- Page UI stays in `src/pages/`; route files only wire head + loader + component, so layout logic isn't duplicated.
- Routing imports go through `src/lib/router-compat.tsx` (react-router-style API over TanStack Router) to keep call sites unchanged.
- Browser APIs (`window`, `document`) only inside effects/handlers — pages render on the server too.
- /sitemap.xml is served dynamically by `src/routes/sitemap[.]xml.ts` from Thoughts slugs (no static public/sitemap.xml, which would shadow it); never add build-time lastmod dates.
- Serve local Poppins as WOFF2, match responsive portrait preloads to image sources, and defer optional cursor/analytics code while keeping all article and portfolio content server-rendered.
- Thoughts may include optional public sources rendered beside the article; distinguish reported portfolio outcomes from proposed frameworks and causal results.
- The shared article renderer supports inline emphasis, bullet lists and blockquotes from article data so long-form examples and worksheets remain semantic, server-rendered and easy to scan.
- Numbered article sections are peer H2 headings; reserve H3 for unnumbered subsections beneath an H2 so the shared renderer preserves their hierarchy.
- Structured data uses shared content graph helpers with stable Person, WebSite, page and article IDs; keep route head output linked to real content and never invent publication or modification dates. JSON-LD `dateModified`, sitemap lastmod overrides and the visible "Updated" line come only from a real `Thought.updated` value set after a substantive edit — never today's date or a copy of `date`.
- /rss.xml is RSS 2.0 served by `src/routes/rss[.]xml.ts` via `scripts/rss-xml.ts` from Thoughts; pubDate is the original `date` in RFC 822.
- IndexNow key lives in src/lib/indexnow.ts with a matching public/<key>.txt; ping Bing after publish with scripts/indexnow-ping.ts (URL list shares the Thoughts source with the sitemap).
- Formatting is Prettier with `.prettierrc` (printWidth 100) and `.prettierignore` excluding generated files; ESLint ignores the same generated files. Run `bun run format` before committing so lint shows only real issues.
- Standalone calculators keep pure validation/math in a browser-safe library and UI in pages; this makes cohort assumptions testable without editing articles.
- Resources and Tools are additive directory routes; the Notes archive retains /thoughts and article URLs, and footer links keep the archive directly reachable site-wide to preserve discovery.
- Curate contextual navigation in the browser-safe content-links module and render it separately from article bodies so adding resource links preserves article text and metadata.
- Derive article cover candidates and preload sizes from the shared SEO cover helper so displayed and preloaded images stay aligned.
