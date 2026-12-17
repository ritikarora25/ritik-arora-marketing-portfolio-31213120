// A fixed field guide: the page and plain-text export share the same reviewed content.
export type GuideSource = { label: string; url: string; note: string };
export type IndustryGuideSection = {
  id: string;
  label: string;
  heading: string;
  lead: string;
  focus: readonly string[];
  note: { title: string; text: string; sources: readonly number[] };
  example: { title: string; text: string; sources: readonly number[]; takeaway: string };
  pitfall: string;
  measures: string;
};
export const industriesIntro =
  "Product marketing follows one purpose everywhere: understand the market, explain why a product matters and help bring it to the right customers. The work changes with what is sold, who decides, how buyers compare options and what proof they need. A software buyer may need a technical review and a business case. A financial customer needs clarity on cost, eligibility and risk. A clinician needs evidence and a fit with daily work.";
export const industriesSummary =
  "Product marketing changes most with who decides, what proof they need and what meaningful adoption looks like. B2B SaaS often needs buying-group alignment; fintech needs clear terms and trust; marketplaces need successful matches; healthcare needs evidence and workflow fit; D2C needs credible differentiation; gaming needs reasons to return. These are patterns, not universal rules.";
export const industrySources: readonly GuideSource[] = [
  {
    label: "Figma — Introducing Dev Mode (2023)",
    url: "https://www.figma.com/blog/introducing-dev-mode/",
    note: "Audience insight and the developer workspace launch.",
  },
  {
    label: "Figma — Dev Mode general availability (2024)",
    url: "https://www.figma.com/blog/dev-mode-ga/",
    note: "Free-beta transition and the historical paid-seat terms, not current pricing.",
  },
  {
    label: "RBI — Amendment directions on advertising, marketing and sale (15 June 2026)",
    url: "https://rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=62938",
    note: "Separate directions for specified regulated entities; commencement on 1 January 2027.",
  },
  {
    label: "RBI — NBFC Responsible Business Conduct amendment (2026)",
    url: "https://rbi.org.in/Scripts/NotificationUser.aspx?Id=13493&Mode=0",
    note: "Scope exclusions, disclosure and explicit consent for promotional communications.",
  },
  {
    label: "Paytm — Pocket Soundbox and Music Soundbox (2023)",
    url: "https://paytm.com/blog/payments/paytm-launches-two-new-innovative-devices-paytm-pocket-soundbox-and-paytm-music-soundbox-leads-technology-for-indias-small-shops",
    note: "Company-reported subscriptions across payment devices as of 30 June 2023.",
  },
  {
    label: "Rest of World — India’s sound boxes (2023)",
    url: "https://restofworld.org/2023/india-sound-boxes-paytm-phonepe",
    note: "Merchant interviews on payment confirmation, fake receipts and competition.",
  },
  {
    label: "MediaBrief — Meesho offers zero commission (24 July 2021)",
    url: "https://mediabrief.com/meesho-zero-percent-commission-sellers/",
    note: "Contemporaneous reporting on the seller offer.",
  },
  {
    label: "Passionate in Marketing — Meesho’s zero-commission campaign (26 July 2021)",
    url: "https://www.passionateinmarketing.com/meesho-introducing-zero-percent-commission-to-sellers/",
    note: "The Hindi seller-awareness campaign.",
  },
  {
    label: "Inc42 — Decoding Meesho’s revenue model",
    url: "https://inc42.com/features/decoding-meesho/",
    note: "Seller services, logistics and advertising; not evidence of a cost-free seller journey.",
  },
  {
    label: "WHO — Screening tools, consolidated TB guidelines (2021)",
    url: "https://www.ncbi.nlm.nih.gov/books/NBK569339/",
    note: "CAD use in people aged 15 and older; screening requires diagnostic follow-up.",
  },
  {
    label: "The Lancet Digital Health — Evaluation of five TB algorithms (2021)",
    url: "https://www.thelancet.com/journals/landig/article/PIIS2589-7500(21)00116-3/fulltext",
    note: "Independent comparison that included Qure.ai’s qXR.",
  },
  {
    label: "BioSpectrum India — Paediatric TB screening announcement (18 October 2025)",
    url: "https://www.biospectrumindia.com/public/news/16/26818/qure-ai-launches-worlds-first-ai-powered-paediatric-tb-screening-tool.html",
    note: "Reported CE Class IIb certification for children aged 0–3, not a WHO brand endorsement.",
  },
  {
    label: "YourStory — Mamaearth’s early positioning (2018)",
    url: "https://yourstory.com/smbstory/how-this-baby-product-startup-positions-itself-to-compete-against-fmcg-giants-johnson-johnson-wipro-dabur",
    note: "Founding, parental concerns and the founders’ certification claims.",
  },
  {
    label: "Entrepreneur India — Founder interview (2023)",
    url: "https://www.entrepreneur.com/en-in/lifestyle/d2cs-chief-dad/453021",
    note: "Expansion from baby care into adult personal care.",
  },
  {
    label: "McKinsey — Software product marketing managers (23 May 2024)",
    url: "https://www.mckinsey.com/industries/technology-media-and-telecommunications/our-insights/the-growing-importance-of-software-product-marketing-managers",
    note: "Niantic’s reported daily-active-user focus and weekly cohort-review rhythm.",
  },
];
export const industries: readonly IndustryGuideSection[] = [
  {
    id: "b2b-saas",
    label: "B2B SaaS",
    heading: "B2B SaaS product marketing",
    lead: "The product is software. The decision is rarely only about software.\n\nA user wants ease. An operations leader wants efficiency. IT and security check integration, access and risk. Finance asks about return.",
    focus: [
      "Audience and use cases: the industries, company sizes, teams and workflows where the product matters most.",
      "Positioning: why it beats competing tools, internal systems and doing nothing.",
      "Messaging: capabilities translated into outcomes for each member of the buying group.",
      "Competitive intelligence: alternatives, switching costs and why deals are won or lost.",
      "Sales enablement: demos, solution briefs, comparison pages, proof points and objection handling.",
      "Product-led evaluation: trials and onboarding that make sense without a salesperson.",
    ],
    note: {
      title: "Go-to-market",
      text: "Enterprise sales pass through security reviews, integration checks and internal business cases. Self-serve products need people to discover, try and pay on their own. Plan around the real buying process. Some companies also place product marketers by industry vertical, such as financial services or healthcare, where needs differ widely.",
      sources: [],
    },
    example: {
      title: "Real example: Figma Dev Mode",
      text: "Figma reported in 2023 that more developers than designers visited its paid plans. It launched Dev Mode that year as a free beta, giving developers a workspace for inspecting designs and collaborating with designers. On 31 January 2024, Dev Mode left free beta and required a paid seat. These are historical launch facts, not today’s pricing.",
      sources: [0, 1],
      takeaway:
        "a new audience got its own workspace, message and price inside a product teams already used.",
    },
    pitfall:
      "Treating the end user as the only buyer. Validate the message with users, evaluators and approvers; a popular feature can still fail a security or procurement review.",
    measures:
      "Qualified pipeline, win rate, sales-cycle length, trial-to-paid conversion, time to first value, feature adoption, expansion.",
  },
  {
    id: "fintech",
    label: "Fintech",
    heading: "Fintech product marketing",
    lead: "Trust is part of the product.\n\nCustomers decide about money, identity, credit and data. They need to know what a product costs, what they are agreeing to and what happens next. A business buyer may involve an owner, a finance team and the people who use the service daily.",
    focus: [
      "Clear value: the money problem solved, and when the product is useful.",
      "Proof: capabilities, limits, pricing and eligibility in plain view.",
      "Education: unfamiliar concepts explained without burying conditions.",
      "Journey communication: what happens at application, verification, approval and first use.",
      "Alternatives: banks, other apps, manual processes and existing habits.",
      "Responsible claims: review with legal, compliance and risk.",
    ],
    note: {
      title: "Regulation and responsible claims",
      text: "In India, RBI issued separate responsible-business-conduct amendments on 15 June 2026 for specified categories of regulated entities, with effect from 1 January 2027. The NBFC directions, for example, require prominent terms and conditions and explicit consent for promotional communications, while excluding certain categories of NBFCs. Applicability depends on the entity and product; these are not identical rules for every fintech. Check the applicable directions with legal and compliance teams.",
      sources: [2, 3],
    },
    example: {
      title: "Real example: Paytm Soundbox",
      text: "A shopkeeper at a busy counter needs to know money has arrived without checking a phone. Paytm Soundbox announces payment confirmation aloud. Rest of World’s 2023 merchant interviews describe delayed confirmation and fake payment receipts as real sources of friction. Paytm reported more than 79 lakh merchants paying subscriptions for its payment devices, including Soundbox and card machines, as of 30 June 2023. This is a combined device figure, not a Soundbox-only count. Rivals followed with cheaper offers.",
      sources: [4, 5],
      takeaway:
        "the value explains itself. Once rivals copy it, price and service carry more of the case.",
    },
    pitfall:
      "Optimising application starts while hiding eligibility or fees. Check whether the customer understands the offer and reaches a successful first use, not just a submitted form.",
    measures:
      "Application completion, verification, first successful transaction, repeat use, complaints, retention. For credit, read repayment alongside risk, not as a marketing win.",
  },
  {
    id: "e-commerce",
    label: "E-commerce & marketplaces",
    heading: "E-commerce and marketplace product marketing",
    lead: "Discovery is only one part of the purchase.\n\nShoppers compare price, availability, delivery, reviews, returns and trust. A marketplace must work for buyers and sellers at once.",
    focus: [
      "Category understanding: needs, purchase occasions and where the business can compete.",
      "Seller communication: value, requirements and commercial terms.",
      "Discovery and conversion: category pages, product information and comparisons.",
      "Trust: delivery expectations, payments and returns stated clearly.",
      "Repeat purchase: why customers return and what causes friction.",
    ],
    note: {
      title: "Marketplace liquidity",
      text: "A marketplace can sign up many users and still fail to match them. Liquidity means buyers find relevant supply and sellers find real demand. Search-to-purchase rate and response time say more than registration counts.",
      sources: [],
    },
    example: {
      title: "Real example: Meesho's zero commission",
      text: "Meesho’s 0% seller-commission offer was reported in July 2021, alongside the Hindi campaign “Meesho pe Commission hai Zero, Ab business aapka Banega Hero”. The offer made a commercial barrier easy to understand. Its seller-service revenue model includes logistics and advertising; zero commission does not mean zero selling costs.",
      sources: [6, 7, 8],
      takeaway: "the pricing model was the message. Selling still has other costs.",
    },
    pitfall:
      "Counting registrations instead of successful matches. Diagnose supply relevance, availability and fulfilment before spending more to bring buyers into a weak marketplace.",
    measures:
      "Product-page conversion, checkout completion, average order value, repeat purchase, returns, seller activation, search-to-transaction rate.",
  },
  {
    id: "healthcare",
    label: "Healthcare",
    heading: "Healthcare product marketing",
    lead: "The product has to fit a high-trust setting.\n\nPatients, clinicians, administrators, procurement and insurers may all be involved. The user is often not the payer.",
    focus: [
      "Stakeholders: patient, clinician, buyer and decision-maker.",
      "Evidence: the clinical, operational or economic support behind each claim.",
      "Workflow fit: where the product sits in existing care.",
      "Safety and privacy: reliability and the limits of the product.",
      "Adoption: material that helps sales and implementation teams explain it.",
    ],
    note: {
      title: "Go-to-market",
      text: "A product that works technically can still stall on workflows, procurement or old systems. Claims should be reviewed by people who understand the clinical evidence.",
      sources: [],
    },
    example: {
      title: "Real example: Qure.ai's qXR",
      text: "Qure.ai’s qXR analyses chest X-rays for abnormalities relevant to TB screening. WHO’s 2021 guidance recommended that computer-aided detection could be used for screening and triage in people aged 15 and older. An independent 2021 study in The Lancet Digital Health evaluated qXR alongside other algorithms. In October 2025, BioSpectrum India reported CE Class IIb certification for children aged 0–3. The WHO recommendation, independent evaluation and reported paediatric certification are different kinds of evidence, with different populations and scopes. Screening is not a definitive diagnosis.",
      sources: [9, 10, 11],
      takeaway:
        "Independent evidence does what a campaign cannot. A category recommendation is not a brand endorsement; each claim must stay within its intended use.",
    },
    pitfall:
      "Turning a screening result into a diagnostic promise. Keep the intended use, patient population, evidence and limitations explicit, and coordinate with clinical and regulatory owners.",
    measures:
      "Institutional evaluations, implementation progress, clinician adoption, workflow completion, support issues. Use clinical outcomes only where evidence and approvals support them.",
  },
  {
    id: "consumer-d2c",
    label: "Consumer & D2C",
    heading: "Consumer and D2C product marketing",
    lead: "The buyer often judges the product directly.\n\nThe person discovering it is usually the one paying and using it. Decisions can be quick, but people still compare.",
    focus: [
      "Insight: motivations, habits, unmet needs and current alternatives.",
      'Differentiation: something more specific than "quality" or "convenience".',
      "Story: attributes turned into benefits and reasons to believe.",
      "Offer: packaging, variants, bundles and price.",
      "Consistency: website, marketplaces, retail and social telling one story.",
      "Feedback: reviews, questions and returns as evidence of gaps.",
    ],
    note: {
      title: "Go-to-market",
      text: "A campaign creates attention; the product has to meet it. Work with brand, growth, creative and merchandising as one team.",
      sources: [],
    },
    example: {
      title: "Real example: Mamaearth",
      text: "Founded in 2016, Mamaearth entered baby care with a “toxin-free” positioning, and its founders described MADE SAFE certification in early interviews. It later expanded into adult personal care. These are reported brand claims and positioning choices, not an independent guarantee that every product is safer. Certification applies to specific products and its stated criteria.",
      sources: [12, 13],
      takeaway:
        "Begin with a specific buyer concern, then show a concrete reason to believe the product’s promise. Do not turn positioning language into an unqualified safety claim.",
    },
    pitfall:
      "Using a broad safety or quality claim as universal proof. Explain the specific benefit and evidence for the product being sold; one certification is not a blanket guarantee.",
    measures:
      "Conversion, acquisition cost, average order value, repeat purchase, returns, reviews, contribution margin.",
  },
  {
    id: "gaming-consumer-apps",
    label: "Gaming & consumer apps",
    heading: "Gaming and consumer app product marketing",
    lead: "Launch is the start of a continuing experience.\n\nPeople install, leave and switch quickly. Updates and events need to give them reasons to return.",
    focus: [
      "Motivation: what different player or user groups want.",
      "Discovery: store listings, creators, partnerships and campaigns.",
      "Feature communication: why an update matters to current users.",
      "Community: feedback, friction and unmet expectations.",
      "Live operations: ongoing work with product, design and analytics.",
    ],
    note: {
      title: "Go-to-market and live operations",
      text: "Store discovery, onboarding and the first session have to support the same promise. PMMs work with product, community, creative and analytics teams to communicate updates, learn from cohorts and decide what deserves another launch moment.",
      sources: [],
    },
    example: {
      title: "Real example: Niantic",
      text: "McKinsey’s May 2024 research describes Niantic, then known for Pokémon GO and Monster Hunter Now, planning around daily active users, running marketing initiatives multiple times a week and reviewing impact by cohort. This is a reported operating practice from 2024, not a claim about the company’s current structure. It illustrates a faster learning rhythm than a one-off launch campaign.",
      sources: [14],
      takeaway: "product marketing runs on a weekly rhythm, close to live data.",
    },
    pitfall:
      "Treating installs or event attendance as lasting adoption. Compare cohorts after the campaign and check whether people return without another incentive.",
    measures:
      "Activation, daily and monthly active users, cohort retention, session frequency, feature adoption, monetisation.",
  },
];
export const industryComparisonHead = [
  "Question",
  "B2B SaaS",
  "Fintech",
  "E-commerce",
  "Healthcare",
  "D2C",
  "Gaming and apps",
] as const;
export const industryComparisonRows: readonly (readonly string[])[] = [
  [
    "Who decides",
    "Users, evaluators and approvers",
    "Person or business; product dependent",
    "Shoppers and sellers on different sides",
    "Clinicians, procurement, administrators and payers",
    "Usually the buyer and user",
    "Player or user; sometimes a parent or payer",
  ],
  [
    "Proof needed",
    "Workflow fit, security and business value",
    "Value, eligibility, fees and risk",
    "Price, availability, delivery and trust",
    "Clinical or operational evidence and intended use",
    "Specific benefit and credible reasons to believe",
    "Enjoyment, utility and a satisfying first experience",
  ],
  [
    "Decision rhythm",
    "Self-serve evaluation or multi-stage procurement",
    "Depends on verification, product and risk",
    "Purchase occasion plus seller setup",
    "Evaluation, procurement and implementation",
    "Often direct comparison before purchase",
    "Fast trial, followed by ongoing return decisions",
  ],
  [
    "Route to market",
    "Sales-led, self-serve, partners or a hybrid",
    "App, sales, merchant or partner channels",
    "Marketplace discovery and seller acquisition",
    "Institutional sales, pilots and implementation",
    "Direct store, marketplaces, retail and partners",
    "App stores, creators, community and updates",
  ],
  [
    "Useful PMM output",
    "Buyer-specific narrative, demos and objection handling",
    "Clear offer, disclosures and journey education",
    "Seller proposition and buyer-facing trust information",
    "Evidence-led narrative and implementation material",
    "Benefit story, offer and product-specific proof",
    "Store narrative and update communication",
  ],
  [
    "Meaningful adoption",
    "Teams reach value and keep using it",
    "Successful first use and repeat use",
    "Successful matches, orders and fulfilment",
    "Use within the intended clinical workflow",
    "Satisfied use and appropriate repurchase",
    "Activation and returning cohorts",
  ],
  [
    "Common trap",
    "Winning user interest but missing buyer approval",
    "Hiding conditions to increase sign-ups",
    "Acquiring users before supply can serve them",
    "Making claims beyond the evidence",
    "Generic superiority or blanket safety claims",
    "Mistaking installs for lasting adoption",
  ],
];
export const industryQuestions: readonly (readonly [string, string])[] = [
  [
    "How does product marketing differ between B2B and B2C?",
    "B2B product marketing often has to address several evaluators and approvers, with evidence for each. B2C often speaks more directly to the buyer and user. Neither implies a fixed sales-cycle length: a self-serve B2B tool can be quick to buy, while a high-stakes consumer purchase can require extensive comparison.",
  ],
  [
    "Do all industries need the same product marketing skills?",
    "Customer research, positioning, messaging and cross-functional coordination carry across industries. What changes is the evidence, buying process, distribution and adoption work. Healthcare may require clinical and regulatory collaboration; enterprise SaaS may require security and procurement enablement; games may require close coordination with live operations.",
  ],
  [
    "Which metrics should a product marketer use?",
    "Start with the objective and define the audience, event and measurement period. Choose measures of successful evaluation, first value and continued use, then use campaign metrics to diagnose the journey. These outcomes are usually shared with product, sales, growth and customer-facing teams; a change in a metric does not prove PMM caused it.",
  ],
];

export function industriesGuideMarkdown() {
  const cite = (indices: readonly number[]) =>
    indices
      .map((i) => {
        const source = industrySources[i];
        return source ? `[${source.label}](${source.url})` : "";
      })
      .filter(Boolean)
      .join(" · ");
  const sections = industries.map(
    (industry) => `## ${industry.heading}

${industry.lead}

### Where product marketing focuses

${industry.focus.map((item) => `- ${item}`).join("\n")}

### ${industry.note.title}

${industry.note.text}

${cite(industry.note.sources)}

### ${industry.example.title}

${industry.example.text}

${cite(industry.example.sources)}

What to notice: ${industry.example.takeaway}

### Common pitfall

${industry.pitfall}

### What to measure

${industry.measures}`,
  );
  const table = [
    industryComparisonHead,
    industryComparisonHead.map(() => "---"),
    ...industryComparisonRows,
  ]
    .map((row) => `| ${row.join(" | ")} |`)
    .join("\n");
  return `# Product Marketing by Industry

${industriesIntro}

## The short answer

${industriesSummary}

Public examples are not projects delivered by Ritik Arora. Reported outcomes and practices are not proof of PMM causation.

${sections.join("\n\n")}

## What changes across industries

${table}

These are common patterns, not rules. Decision rhythms are qualitative, not industry benchmarks. Metrics are shared outcomes, not proof of attribution.

## Common questions

${industryQuestions.map(([q, a]) => `### ${q}\n\n${a}`).join("\n\n")}

## Sources

${industrySources.map((s) => `- [${s.label}](${s.url}) — ${s.note}`).join("\n")}

## Put this into practice

- [Understanding Product Marketing](/product-marketing/understanding): positioning, messaging and go-to-market foundations.
- [Retention & Churn Calculator](/tools/retention-calculator): measure an existing customer cohort using a consistent active definition.
`;
}
