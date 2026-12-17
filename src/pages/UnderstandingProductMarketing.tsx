import type { ReactNode } from "react";
import PortfolioLayout from "@/components/PortfolioLayout";
import { Link } from "@/lib/router-compat";
import { INDUSTRIES_PM_PATH, PRODUCT_MARKETING_PATH } from "@/lib/product-marketing";

const MCKINSEY =
  "https://www.mckinsey.com/industries/technology-media-and-telecommunications/our-insights/the-growing-importance-of-software-product-marketing-managers";
const PMA = "https://www.productmarketingalliance.com";

const Ext = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);

const sections = [
  { id: "what-is-product-marketing", label: "What is product marketing?" },
  { id: "product-marketing-manager", label: "What does a product marketing manager do?" },
  { id: "product-positioning", label: "Product positioning" },
  { id: "product-messaging", label: "Product messaging" },
  { id: "go-to-market-strategy", label: "Go-to-market strategy" },
  { id: "product-launches", label: "Product launches" },
] as const;

const flow = [
  ["Research", "Understand customers, markets and alternatives."],
  ["Position", "Decide who the product is for and why it is different."],
  ["Message", "Express that value in language customers understand."],
  ["Plan the route to market", "Decide how the product will reach and serve its audience."],
  ["Launch", "Coordinate the teams and activities that bring the plan to life."],
  ["Learn and improve", "Measure adoption, gather feedback and refine the approach."],
] as const;

const understanding = [
  [
    "Product understanding",
    "What does the product do, how does it work and what can it reliably deliver?",
  ],
  [
    "Customer understanding",
    "Who needs it, what are they trying to achieve and what makes a solution valuable to them?",
  ],
  [
    "Market understanding",
    "What alternatives exist, how are competitors positioned and what makes a customer change their current approach?",
  ],
  [
    "Commercial execution",
    "How should the business explain, sell, distribute, launch and support the product?",
  ],
] as const;

const phases = [
  {
    title: "Discover — understand the customer and market",
    intro: "The PMM gathers evidence before deciding how a product should be presented.",
    work: [
      "Interviewing customers and prospective buyers.",
      "Reviewing customer feedback, support themes and product usage.",
      "Studying market trends, segments and buying behaviour.",
      "Analysing competitors and the alternatives customers use today.",
      "Reviewing win/loss feedback to understand why deals are won, lost or delayed.",
      "Identifying unmet needs, barriers to adoption and promising use cases.",
    ],
    outputs:
      "customer and market insights, audience segments, buyer or user profiles, use cases, competitor analysis and a clear view of the market problem.",
  },
  {
    title: "Strategise — decide where and how to compete",
    intro: "The PMM works with product and commercial leaders to turn research into choices.",
    work: [
      "Identifying the customer segments and use cases where the product is most relevant.",
      "Recommending how the product should be positioned against alternatives.",
      "Clarifying the value proposition and the reasons to believe it.",
      "Contributing market and customer evidence to packaging, pricing and product decisions.",
      "Defining the objectives and measures for a launch or go-to-market programme.",
    ],
    outputs:
      "positioning direction, value proposition, market opportunity inputs, launch objectives and go-to-market recommendations.",
  },
  {
    title: "Define — make the value understandable",
    intro: "The PMM turns the strategy into a consistent product story.",
    work: [
      "Developing product messaging and a messaging hierarchy.",
      "Translating features into customer benefits and business outcomes.",
      "Building proof points, customer stories and competitive comparisons.",
      "Adapting the message for different audiences without changing the core product truth.",
    ],
    outputs:
      "messaging framework, product narrative, website and product-page copy inputs, use-case descriptions, FAQs and proof points.",
  },
  {
    title: "Get ready — align the teams taking the product to market",
    intro: "The PMM equips the teams that explain, sell, promote and support the product.",
    work: [
      "Preparing sales presentations, battlecards, solution briefs and objection handling.",
      "Training sales, marketing, customer success and support teams.",
      "Aligning launch messages, timelines, channels and responsibilities.",
      "Making sure the product story is consistent across customer touchpoints.",
    ],
    outputs:
      "sales enablement materials, launch brief, internal training, demo narrative, customer FAQs and channel guidance.",
  },
  {
    title: "Grow — learn from the market after launch",
    intro:
      "The PMM checks whether the product is reaching the right customers and delivering the value that was promised.",
    work: [
      "Monitoring product adoption and usage of important features.",
      "Reviewing win/loss feedback and sales objections.",
      "Gathering customer and frontline-team feedback.",
      "Identifying gaps in onboarding, understanding or adoption.",
      "Updating positioning, messaging and enablement as the product or market changes.",
    ],
    outputs:
      "launch and adoption reviews, updated messaging, customer insights, competitive updates and recommendations for improving the product's market performance.",
  },
] as const;

const roles = [
  [
    "Product management",
    "Product vision, roadmap, priorities and what gets built",
    "Shares product context and customer problems; uses market insight to inform product choices.",
  ],
  [
    "Product marketing",
    "Target audience, market context, positioning, messaging and go-to-market readiness",
    "Connects product value to customer needs and coordinates the market-facing story.",
  ],
  [
    "Marketing",
    "Brand, demand creation, channels and campaign execution",
    "Uses the product narrative and audience insight to build consistent campaigns and content.",
  ],
  [
    "Sales",
    "Customer conversations, opportunities, commercial negotiation and closing",
    "Uses positioning, competitive insight, proof points and sales materials to explain value.",
  ],
  [
    "Customer success",
    "Onboarding, customer outcomes, ongoing use and renewals",
    "Shares adoption and customer feedback; uses product education and clear value communication.",
  ],
] as const;

const positioningQuestions = [
  [
    "Competitive alternatives",
    "What would the customer use or do if this product did not exist? Alternatives can include direct competitors, an internal process, a spreadsheet, a manual workaround or doing nothing.",
  ],
  [
    "Differentiated capabilities",
    "What can this product do meaningfully differently from those alternatives?",
  ],
  ["Customer value", "What useful outcome do those differences create for the customer?"],
  [
    "Best-fit customers",
    "Which customer segments care most about that value and are most likely to benefit from it?",
  ],
  [
    "Market category",
    "What category or frame of reference helps those customers quickly understand what the product is and why it matters?",
  ],
] as const;

const positioningSteps = [
  [
    "Start with the customer, not the feature list.",
    "Identify the job the customer is trying to complete and what they currently use to complete it.",
  ],
  [
    "Understand the real alternatives.",
    "Do not limit competitor research to companies with similar products. The status quo, spreadsheets, manual processes and a decision not to buy can all be genuine alternatives.",
  ],
  [
    "Separate features from differentiation.",
    "A feature is not automatically a differentiator. Ask whether the alternative can provide the same capability and whether the customer notices the difference.",
  ],
  [
    "Connect differentiation to value.",
    "Explain the operational, financial or personal outcome that matters to the customer. Avoid stopping at technical descriptions.",
  ],
  [
    "Choose the audience and category that make the value relevant.",
    "A product may serve multiple segments, but its strongest positioning usually starts with the customers who value its distinctive strengths most.",
  ],
  [
    "Validate it with real buyers.",
    "Test whether customers understand the category, recognise the problem, value the difference and can explain why they would choose the product. Positioning should evolve when customer evidence or market conditions change.",
  ],
] as const;

const example = [
  [
    "Alternative",
    "Finance teams download reports from several payment providers and reconcile transactions manually in spreadsheets.",
  ],
  [
    "Differentiated capability",
    "The product brings payment records into one workflow and flags unmatched transactions for review.",
  ],
  [
    "Customer value",
    "The finance team spends less time matching every record and can focus on resolving exceptions.",
  ],
  [
    "Best-fit customer",
    "Businesses handling payments across multiple channels, where manual reconciliation has become difficult to manage.",
  ],
  [
    "Market category",
    "A payment reconciliation platform, which gives buyers a clearer frame of reference than a broad label such as business automation software.",
  ],
] as const;

const versus = {
  positioning: [
    "Defines the product's place in the market.",
    "Strategic foundation for the product story.",
    "Answers: who is this for, what alternatives exist and why is this different?",
    "Informs the message.",
  ],
  messaging: [
    "Communicates the product's value to an audience.",
    "The language and proof used to express that story.",
    "Answers: what should this audience understand, remember and believe?",
    "Brings the positioning to life across touchpoints.",
  ],
} as const;

const messagingBlocks = [
  [
    "Audience and context",
    "Define who the message is for, what they are responsible for, what they are trying to achieve and what is likely to influence their decision. A user, buyer, technical evaluator and financial approver may care about different outcomes.",
  ],
  [
    "Core value proposition",
    "Write one clear statement explaining who the product helps, what problem it solves and why its value matters. It should be specific enough that it could not be copied unchanged by every competitor.",
  ],
  [
    "Supporting message pillars",
    "Choose around three supporting themes. Each should connect a customer need to a product capability and a meaningful benefit. Keep the pillars distinct rather than repeating the same claim in different words.",
  ],
  [
    "Proof points",
    "Back up claims with evidence: verified customer outcomes, case studies, product demonstrations, usage data, independently supported research or specific product capabilities. Do not use an impressive statistic unless it genuinely supports the claim being made.",
  ],
  [
    "Objections and responses",
    "Document the questions that could stop a customer from moving forward: price, implementation effort, security, integration, reliability, switching costs or uncertainty about the result. Prepare accurate answers and evidence.",
  ],
  [
    "Audience and channel adaptation",
    "The core value should remain consistent, but the emphasis can change. A finance leader may care about cost and control; an operations leader may care about process time; an end user may care about ease of use. A website, sales deck, demo and campaign can express the same product story in different formats.",
  ],
] as const;

const ladder = [
  ["Feature", "The product flags unmatched payment transactions."],
  ["Benefit", "Finance teams can identify exceptions without checking every record manually."],
  [
    "Outcome",
    "Teams can spend more time resolving discrepancies and less time searching for them.",
  ],
  [
    "Proof",
    "Add a verified product demonstration, customer result or measured time saving when one is available.",
  ],
] as const;

const messagingTests = [
  "Can they explain what the product does after hearing the message once?",
  "Is it clear who the product is for?",
  "Does the message describe a problem the audience actually recognises?",
  "Is the difference from current alternatives clear?",
  "Are the benefits believable and supported by proof?",
  "Does the same core story make sense across the website, sales conversation and product experience?",
] as const;

const gtmDecisions = [
  ["Market", "Which market, segment, geography or use case are we prioritising?"],
  [
    "Customer",
    "Who is the buyer, user, evaluator and decision-maker? What problem or trigger creates a need?",
  ],
  ["Value", "What is the product's positioning, primary value proposition and strongest proof?"],
  ["Offer", "What are the product, package, pricing and commercial terms?"],
  [
    "Route to market",
    "Will customers buy through a sales team, self-serve experience, partner, reseller, marketplace or a combination?",
  ],
  [
    "Demand and distribution",
    "Where will the target audience discover, evaluate and access the product?",
  ],
  [
    "Readiness",
    "Can sales, marketing, partners, support and customer success explain and deliver the promise?",
  ],
  ["Measurement", "What business and customer outcomes will show whether the plan is working?"],
] as const;

const gtmContribution = [
  "Defining the target audience and priority use cases with product and commercial teams.",
  "Bringing positioning, messaging and competitive insight into the plan.",
  "Helping shape packaging, pricing and value communication with the relevant owners.",
  "Working with marketing on channel strategy, campaign briefs and launch content.",
  "Equipping sales and partners with product knowledge, demos, proof points and competitive guidance.",
  "Preparing customer success and support teams for onboarding, adoption questions and product feedback.",
  "Agreeing objectives, timelines, responsibilities and measurement with the wider team.",
] as const;

const launchStages = [
  {
    title: "Before launch: validate and prepare",
    items: [
      "Confirm the customer problem, target audience and use case.",
      "Validate the product and key assumptions with customer feedback, pilots, alpha or beta testing where appropriate.",
      "Finalise positioning, messaging, proof points and competitive context.",
      "Agree launch objectives, success measures, timing, owners and dependencies.",
      "Prepare the website, product page, demo, documentation, FAQs and customer communication.",
      "Train sales, marketing, partners, support and customer success teams.",
      "Check product readiness, onboarding, support capacity and any legal or compliance requirements.",
    ],
  },
  {
    title: "At launch: coordinate the market-facing work",
    items: [
      "Make the product or release available to the intended audience.",
      "Activate the agreed channels: for example, the website, email, in-product communication, sales outreach, partners, events, PR or paid campaigns where relevant.",
      "Give sales and customer-facing teams the agreed narrative, demo and objection handling.",
      "Monitor availability, customer questions, early feedback and execution issues.",
      "Keep communication consistent across channels and teams.",
    ],
  },
  {
    title: "After launch: measure, learn and improve",
    items: [
      "Check whether the intended audience is discovering and understanding the product.",
      "Track trials, conversions, activation, adoption or usage against the objective.",
      "Review sales feedback, win/loss reasons, customer questions and support themes.",
      "Identify where customers struggle to reach the promised value.",
      "Update product education, messaging, enablement or the GTM plan based on evidence.",
    ],
  },
] as const;

const measures = [
  [
    "Reach the intended market",
    "Awareness or reach among the target segment, qualified traffic, target-account engagement.",
  ],
  [
    "Improve evaluation and conversion",
    "Trial-to-paid conversion, demo-to-opportunity conversion, lead-to-customer conversion, pipeline and win rate.",
  ],
  [
    "Improve sales effectiveness",
    "Sales asset usage, competitive win/loss reasons, deal size and sales-cycle length.",
  ],
  [
    "Drive product adoption",
    "Activation, time to first value, feature adoption, usage frequency and onboarding completion.",
  ],
  [
    "Sustain customer value",
    "Retention, renewal, expansion, customer satisfaction and recurring support issues.",
  ],
] as const;

const faqs = [
  [
    "Is product marketing the same as product management?",
    "No. Product management is primarily responsible for defining and developing the product: its vision, roadmap, requirements and priorities. Product marketing focuses on the market context: who the product is for, how its value is positioned and communicated, and how it is brought to market and adopted. The two roles work closely together and share customer understanding, but their primary responsibilities differ.",
  ],
  [
    "Does product marketing only work on launches?",
    "No. Launches are visible moments, but product marketing also works on customer and market research, competitive understanding, positioning, messaging, sales enablement, adoption and ongoing product performance. The work starts before launch and continues after it.",
  ],
  [
    "Is product marketing the same as brand or growth marketing?",
    "No, although the functions overlap. Brand marketing builds the meaning and reputation of the company or brand. Growth marketing focuses on measurable growth across acquisition, activation, retention and monetisation. Product marketing focuses on the value, audience, differentiation and market success of a particular product or product portfolio. In practice, teams collaborate and the boundaries vary by organisation.",
  ],
  [
    "Who does a product marketing manager work with?",
    "Usually product management, research, marketing, sales, customer success, support and leadership. Depending on the product, the PMM may also work with engineering, design, finance, legal, partnerships and regional teams.",
  ],
  [
    "What are the most important skills for a product marketing manager?",
    "Customer and market research, analytical thinking, positioning, messaging, competitive intelligence, storytelling, product understanding, cross-functional collaboration, sales enablement and the ability to connect work to business and customer outcomes. The relative importance of each skill changes with the role and company.",
  ],
  [
    "How is product marketing measured?",
    "It depends on the objective. Common measures include win/loss rates, conversion, pipeline, sales-cycle length, product or feature adoption, activation, retention and customer satisfaction. A useful measurement plan connects each activity to an agreed outcome and recognises that many outcomes are shared across teams.",
  ],
] as const;

const sources = [
  [
    "Product Marketing Alliance — What is Product Marketing? (2026)",
    `${PMA}/what-is-product-marketing/`,
    "definition, responsibilities and role distinctions.",
  ],
  [
    "McKinsey — The growing importance of software product marketing managers (May 23, 2024)",
    MCKINSEY,
    "PMM role across product, commercial teams, launches and postlaunch performance; includes a correlation analysis of software-company growth and PMM staffing.",
  ],
  [
    "Product Marketing Alliance — The Product Marketing Core Framework",
    "https://support.productmarketingalliance.com/en/articles/10453971-the-product-marketing-core-framework",
    "Discover, Strategize, Define, Get Set and Grow.",
  ],
  [
    "April Dunford — A Quickstart Guide to Positioning",
    "https://www.aprildunford.com/post/a-quickstart-guide-to-positioning",
    "competitive alternatives, differentiated capabilities, customer value, target segmentation and market category.",
  ],
  [
    "Product Marketing Alliance — Product Messaging: Guide to Frameworks, Strategy, and Examples",
    `${PMA}/your-guide-to-messaging/`,
    "messaging, value propositions, message pillars and proof points.",
  ],
  [
    "Product Marketing Alliance — A Practical Guide to Creating a Winning Positioning and Messaging Strategy",
    `${PMA}/a-practical-guide-to-creating-a-winning-positioning-and-messaging-strategy/`,
    "positioning and messaging process and validation.",
  ],
  [
    "Product Marketing Alliance — What is a Go-to-Market Strategy? (July 31, 2026)",
    `${PMA}/your-guide-to-go-to-market-strategies/`,
    "GTM definition and components.",
  ],
  [
    "Gartner — Go-to-Market Strategy Framework",
    "https://www.gartner.com/en/sales/trends/go-to-market-strategy-framework",
    "target markets, customer touchpoints, sales channels and voice of customer.",
  ],
  [
    "Product Marketing Alliance — Measuring Product Marketing Success: Essential Metrics & KPIs",
    `${PMA}/a-guide-to-measuring-product-marketing-success/`,
    "GTM, sales enablement, product adoption and market metrics.",
  ],
  [
    "Aha! — The Basics of Product Marketing: From Positioning to Launch",
    "https://www.aha.io/roadmapping/guide/marketing-methodologies/what-is-product-marketing",
    "deliverables and cross-functional collaboration.",
  ],
] as const;

function SectionHeading({ index }: { index: number }) {
  const section = sections[index];
  if (!section) return null;
  return (
    <h2 className="upm-h2">
      <span className="upm-num" aria-hidden="true">
        {String(index + 1).padStart(2, "0")}
      </span>
      {section.label}
    </h2>
  );
}

function DataTable({
  label,
  head,
  rows,
}: {
  label: string;
  head: readonly string[];
  rows: readonly (readonly string[])[];
}) {
  return (
    <div className="thought-table-wrap upm-table" role="region" aria-label={label} tabIndex={0}>
      <table className="thought-table">
        <thead>
          <tr>
            {head.map((cell) => (
              <th scope="col" key={cell}>
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, i) =>
                i === 0 ? (
                  <th scope="row" key={cell}>
                    {cell}
                  </th>
                ) : (
                  <td key={cell}>{cell}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const Bullets = ({ items }: { items: readonly string[] }) => (
  <ul className="upm-list">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

const Defined = ({ items }: { items: readonly (readonly [string, string])[] }) => (
  <ul className="upm-list">
    {items.map(([term, text]) => (
      <li key={term}>
        <strong>{term}:</strong> {text}
      </li>
    ))}
  </ul>
);

export default function UnderstandingProductMarketing() {
  return (
    <PortfolioLayout>
      <article className="wrap thoughts-page upm">
        <header className="upm-hero">
          <Link
            to={PRODUCT_MARKETING_PATH}
            className="res-more pm-back"
            aria-label="Back to Product Marketing"
          >
            ← Product Marketing
          </Link>
          <p className="thoughts-eyebrow">Product Marketing / Field Guide</p>
          <h1 className="thoughts-h1">Understanding Product Marketing</h1>
          <p className="upm-lead">
            Product marketing connects what a product does with why a specific customer should
            choose it. It turns customer and market understanding into positioning, messaging,
            go-to-market plans and the work required to help a product succeed after launch.
          </p>
          <p className="upm-lead">
            The central questions are straightforward:{" "}
            <strong>
              Who is this product for? What problem does it solve? Why should someone choose it over
              the alternatives? And how will the right people understand, buy and use it?
            </strong>
          </p>

          <section className="upm-flow-block" aria-labelledby="upm-flow-title">
            <h2 id="upm-flow-title" className="upm-flow-title">
              The work, end to end
            </h2>
            <ol className="upm-flow">
              {flow.map(([title, text], index) => (
                <li key={title}>
                  <span className="upm-flow-num" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <strong>{title}</strong>
                  <span className="upm-flow-text">{text}</span>
                </li>
              ))}
            </ol>
            <p className="upm-note">
              These activities overlap and repeat. Product marketing is an ongoing discipline, not a
              checklist that ends on launch day.
            </p>
          </section>
        </header>

        <div className="upm-layout">
          <nav className="upm-toc" aria-label="On this page">
            <p className="upm-toc-title">On this page</p>
            <ol>
              {sections.map((section, index) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>
                    <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                    {section.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="upm-body">
            <section id={sections[0].id} className="upm-section">
              <SectionHeading index={0} />
              <p>
                Product marketing is the discipline of understanding customers, markets and
                competitors, then translating that understanding into how a product is positioned,
                communicated, brought to market and adopted.
              </p>
              <p>
                It connects product development with the teams responsible for taking a product to
                customers. That usually includes product management, marketing, sales and customer
                success. The exact reporting line and ownership vary by company, but the central
                responsibility remains the same: make the product&apos;s value relevant and
                understandable to the people most likely to need it.
              </p>
              <p>
                A product can have useful features and still struggle commercially. Customers may
                not recognise the problem it solves, understand how it differs from other options,
                trust its claims or know how to get value from it. Product marketing works on those
                gaps between product capability and market understanding.
              </p>
              <p>A useful way to think about the discipline is:</p>
              <Defined items={understanding} />
              <p>
                Product marketing is therefore more than writing product copy or announcing a new
                feature. It informs decisions before a product reaches the market and continues to
                support the product as customers adopt it and the market changes.
              </p>

              <h3>Why product marketing matters</h3>
              <p>
                Building a product and getting a market to understand its value are different
                challenges. A product team may know every technical detail, while a prospective
                customer may only want to know whether the product solves a costly or frustrating
                problem. Sales teams need a clear explanation of the value. Marketing teams need a
                differentiated story to take into campaigns and channels. Customer-facing teams need
                consistent answers after the sale.
              </p>
              <p>
                Product marketing helps connect those perspectives. It brings the outside-in view of
                the customer and market into product decisions, then helps the organisation
                communicate the product&apos;s value consistently.
              </p>
              <aside className="upm-callout" aria-label="Research note">
                <p>
                  <strong>Research note:</strong> McKinsey&apos;s analysis of the 100 largest
                  software companies by revenue found that companies in the highest revenue-growth
                  quartile had formal product marketing functions and an average
                  PMM-to-product-manager ratio 25–30% higher than companies in the lowest-growth
                  quartile. This is an observed association, not proof that adding product marketers
                  causes higher growth. The useful point is that the research found product
                  marketing operating as a formal capability in many of the faster-growing software
                  companies. <Ext href={MCKINSEY}>Read McKinsey&apos;s research</Ext>.
                </p>
              </aside>
            </section>

            <section id={sections[1].id} className="upm-section">
              <SectionHeading index={1} />
              <p>
                A Product Marketing Manager (PMM) turns customer, market and product understanding
                into decisions and tools that help a product compete and grow. The role sits between
                product development and go-to-market teams, translating what the market needs into
                product context and what the product can deliver into a compelling market story.
              </p>
              <p>
                The scope changes with the organisation, product, industry and stage of growth. A
                PMM in an early-stage company may cover research, positioning, launches and sales
                materials. A larger organisation may divide those responsibilities across product
                lines, regions or specialist teams.
              </p>
              <p>A practical view of the work follows five connected phases:</p>
              <ol className="upm-phases">
                {phases.map((phase, index) => (
                  <li key={phase.title}>
                    <h3>
                      <span className="upm-num" aria-hidden="true">
                        {index + 1}
                      </span>
                      {phase.title}
                    </h3>
                    <p>{phase.intro}</p>
                    <p className="upm-sub">Typical work includes:</p>
                    <Bullets items={phase.work} />
                    <p>
                      <strong>Typical outputs:</strong> {phase.outputs}
                    </p>
                  </li>
                ))}
              </ol>
              <p>
                This five-phase view is adapted from the Product Marketing Alliance&apos;s Discover,
                Strategize, Define, Get Set and Grow framework. It is a useful map of the
                discipline, not a universal job description.{" "}
                <Ext href="https://support.productmarketingalliance.com/en/articles/10453971-the-product-marketing-core-framework">
                  Explore the Product Marketing Core Framework
                </Ext>
                .
              </p>

              <h3>Where does the PMM role fit?</h3>
              <DataTable
                label="Where the PMM role fits alongside other teams"
                head={["Team or role", "Primary focus", "How it works with product marketing"]}
                rows={roles}
              />
              <p>
                The distinction is about primary focus, not ownership boundaries that are identical
                everywhere. In some companies, product marketing contributes to pricing, website
                management, demand generation, onboarding or roadmap discussions. In others, those
                responsibilities sit elsewhere. The scope should be agreed with the organisation
                rather than assumed from the job title.
              </p>
            </section>

            <section id={sections[2].id} className="upm-section">
              <SectionHeading index={2} />
              <p>
                <strong>
                  Positioning is the strategic decision about where a product fits in the market,
                  who it is most valuable for and why those customers should choose it over the
                  alternatives.
                </strong>
              </p>
              <p>
                It gives the product a clear place in the customer&apos;s mind. It is not a tagline,
                a list of features or a claim that the product is the best. It is the foundation
                that guides the message the company takes to market.
              </p>
              <p>A useful positioning exercise answers five connected questions:</p>
              <ol className="upm-steps">
                {positioningQuestions.map(([term, text]) => (
                  <li key={term}>
                    <strong>{term}:</strong> {text}
                  </li>
                ))}
              </ol>
              <p>
                These five components are associated with April Dunford&apos;s positioning
                methodology. They influence one another: a capability is only differentiated
                relative to an alternative, and a value proposition matters most to customers who
                care about that value.{" "}
                <Ext href="https://www.aprildunford.com/post/a-quickstart-guide-to-positioning">
                  Read April Dunford&apos;s positioning guide
                </Ext>
                .
              </p>

              <h3>A practical way to work through positioning</h3>
              {positioningSteps.map(([lead, text]) => (
                <p key={lead}>
                  <strong>{lead}</strong> {text}
                </p>
              ))}

              <h3>Illustrative example: a payment reconciliation tool</h3>
              <div className="upm-example">
                <p className="upm-example-tag">Hypothetical example</p>
                <p>
                  This is a hypothetical example to show the reasoning, not a claim about a real
                  company or product.
                </p>
                <Defined items={example} />
              </div>
              <p>A working positioning statement can be written as:</p>
              <blockquote className="upm-quote">
                For <strong>[specific audience]</strong> that needs to{" "}
                <strong>[solve a problem or achieve an outcome]</strong>, <strong>[product]</strong>{" "}
                is a <strong>[relevant category]</strong> that{" "}
                <strong>[delivers differentiated value]</strong>. Unlike{" "}
                <strong>[important alternative]</strong>, it{" "}
                <strong>[reason the customer should believe the difference]</strong>.
              </blockquote>
              <p>
                This is a thinking tool, not a copywriting formula. The statement is only useful
                when its audience, alternatives, differentiation and value are supported by customer
                and market evidence.
              </p>
            </section>

            <section id={sections[3].id} className="upm-section">
              <SectionHeading index={3} />
              <p>
                <strong>
                  Messaging is how a company communicates a product&apos;s value to a specific
                  audience.
                </strong>{" "}
                Positioning sets the strategic context; messaging turns that context into clear,
                consistent language that customers and internal teams can use.
              </p>
              <p>
                Good messaging does not simply describe what a product contains. It explains why a
                capability matters to the audience, connects it to a problem or desired outcome, and
                supports the claim with evidence.
              </p>

              <h3>Positioning vs messaging</h3>
              <div className="upm-versus">
                <div className="upm-versus-col">
                  <h4>Positioning</h4>
                  <Bullets items={versus.positioning} />
                </div>
                <div className="upm-versus-col upm-versus-col--msg">
                  <h4>Messaging</h4>
                  <Bullets items={versus.messaging} />
                </div>
              </div>

              <h3>The building blocks of a messaging framework</h3>
              <ol className="upm-blocks">
                {messagingBlocks.map(([title, text], index) => (
                  <li key={title}>
                    <h4>
                      <span className="upm-num" aria-hidden="true">
                        {index + 1}
                      </span>
                      {title}
                    </h4>
                    <p>{text}</p>
                  </li>
                ))}
              </ol>

              <h3>From feature to customer value</h3>
              <p>Use this progression when writing a message:</p>
              <ol className="upm-ladder">
                {ladder.map(([term, text]) => (
                  <li key={term}>
                    <strong>{term}</strong>
                    <span>{text}</span>
                  </li>
                ))}
              </ol>
              <p>
                The feature explains what the product does. The benefit explains why it is useful.
                The outcome explains why the customer should care. Proof makes the claim credible.
              </p>

              <h3>How to test messaging</h3>
              <p>Ask customers and customer-facing teams:</p>
              <Bullets items={messagingTests} />
              <p>
                Use customer interviews, sales feedback, message testing and controlled experiments
                where appropriate. Messaging is not finished when a document is approved; it should
                improve as the company learns how buyers interpret it.{" "}
                <Ext href={`${PMA}/your-guide-to-messaging/`}>
                  See the Product Marketing Alliance guide to product messaging
                </Ext>
                .
              </p>
            </section>

            <section id={sections[4].id} className="upm-section">
              <SectionHeading index={4} />
              <p>
                A <strong>go-to-market (GTM) strategy</strong> is the coordinated plan for how a
                company will reach a target market, communicate a product&apos;s value, make it
                available to customers and support its adoption.
              </p>
              <p>
                It brings together decisions about the market, audience, positioning, pricing,
                distribution, promotion, sales and customer experience. A GTM strategy is not simply
                a launch campaign or a channel plan. It explains how the business intends to connect
                a product with the customers for whom it is relevant.
              </p>

              <h3>The essential questions in a GTM plan</h3>
              <DataTable
                label="The essential questions in a go-to-market plan"
                head={["Decision", "Questions the team needs to answer"]}
                rows={gtmDecisions}
              />
              <p>
                The right mix depends on the product and market. An enterprise product may need
                sales relationships, technical validation and a buying committee. A self-serve
                product may depend more on product discovery, trial experience, onboarding and
                in-product conversion. A partner-led offer needs partner incentives, training and a
                clear distribution model.
              </p>

              <h3>What product marketing contributes to GTM</h3>
              <p>
                The PMM often helps bring the plan together by connecting market evidence to the
                product story and the teams that will execute it. This can include:
              </p>
              <Bullets items={gtmContribution} />
              <p>
                GTM is cross-functional. Product marketing may lead the product narrative and
                coordinate parts of the plan, but it does not independently own every sales,
                marketing, pricing, product or customer-success decision.
              </p>

              <h3>Go-to-market strategy vs product launch</h3>
              <p>
                A go-to-market strategy is the broader plan for reaching and serving a market. A
                product launch is a coordinated introduction of a product, major release or feature
                within that plan.
              </p>
              <p>
                A launch can be one moment in the GTM plan, but the GTM work also includes the
                choices made before launch and the activities that support adoption afterwards.{" "}
                <Ext href={`${PMA}/your-guide-to-go-to-market-strategies/`}>
                  Read the Product Marketing Alliance guide to go-to-market strategy
                </Ext>{" "}
                and{" "}
                <Ext href="https://www.gartner.com/en/sales/trends/go-to-market-strategy-framework">
                  Gartner&apos;s GTM strategy framework
                </Ext>
                .
              </p>
            </section>

            <section id={sections[5].id} className="upm-section">
              <SectionHeading index={5} />
              <p>
                A product launch is the coordinated work of introducing a new product, entering a
                new market or making a significant product change available to its intended
                audience. It is more than publishing an announcement. The organisation needs to be
                ready to explain the product, reach the right people, support evaluation and help
                customers get value from it.
              </p>
              <p>
                Not every release needs the same level of attention. The launch approach should
                reflect the importance of the change, the audience affected, the competitive
                context, customer impact and the organisation&apos;s readiness.
              </p>
              {launchStages.map((stage) => (
                <div key={stage.title}>
                  <h3>{stage.title}</h3>
                  <Bullets items={stage.items} />
                </div>
              ))}
              <p>
                McKinsey describes PMM involvement across alpha and beta testing, prelaunch
                preparation, sales and customer-facing assets, and postlaunch performance tracking
                and customer loyalty. This reinforces why launch work should continue after the
                announcement. <Ext href={MCKINSEY}>Read the McKinsey article</Ext>.
              </p>

              <h3>How do you measure product marketing and launch success?</h3>
              <p>
                There is no single metric that captures every product marketing team&apos;s impact.
                Measures should match the business objective, product stage and responsibility of
                the team. Agree the baseline and measurement window before launch.
              </p>
              <DataTable
                label="Example measures for product marketing and launch goals"
                head={["Goal", "Example measures"]}
                rows={measures}
              />
              <p>
                Use metrics as evidence, not as a disconnected dashboard. For example, a launch may
                generate substantial traffic but still fail if the wrong audience arrives, users do
                not activate or buyers cannot understand the difference. Equally, product marketing
                influences outcomes that are shared with product, sales, marketing and customer
                success. Be clear about what the PMM owns, what the PMM influences and how the team
                will assess contribution.{" "}
                <Ext href={`${PMA}/a-guide-to-measuring-product-marketing-success/`}>
                  See the Product Marketing Alliance guide to measuring product marketing success
                </Ext>
                .
              </p>
            </section>

            <section id="faq" className="upm-section">
              <h2 className="upm-h2">Frequently asked questions</h2>
              <div className="upm-faq">
                {faqs.map(([question, answer]) => (
                  <div key={question}>
                    <h3>{question}</h3>
                    <p>{answer}</p>
                  </div>
                ))}
              </div>
            </section>

            <section id="sources" className="upm-section">
              <h2 className="upm-h2">Sources and further reading</h2>
              <ol className="upm-sources">
                {sources.map(([label, href, note]) => (
                  <li key={href}>
                    <Ext href={href}>{label}</Ext> — {note}
                  </li>
                ))}
              </ol>
              <h3>Related reading on this portfolio</h3>
              <p>
                <Link to={INDUSTRIES_PM_PATH}>
                  Product Marketing by Industry: six real examples
                </Link>
              </p>
              <p>
                <Link to="/thoughts/what-does-a-product-marketer-do">
                  What do your buyers know about your product before talking to sales?
                </Link>
              </p>
            </section>
          </div>
        </div>
      </article>
    </PortfolioLayout>
  );
}
