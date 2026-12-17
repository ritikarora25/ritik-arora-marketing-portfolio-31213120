import type { ReactNode } from "react";
import PortfolioLayout from "@/components/PortfolioLayout";
import { Link } from "@/lib/router-compat";
import { PRODUCT_MARKETING_PATH, UNDERSTANDING_PM_PATH } from "@/lib/product-marketing";
import {
  industries,
  industriesIntro,
  industriesSummary,
  industryComparisonHead,
  industryComparisonRows,
  industryQuestions,
  industrySources,
} from "@/data/product-marketing-industries";

function External({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function Citations({ indices }: { indices: readonly number[] }) {
  if (!indices.length) return null;
  return (
    <ul className="industry-citations" aria-label="Evidence for this example">
      {indices.map((index) => {
        const source = industrySources[index];
        return source ? (
          <li key={source.url}>
            <External href={source.url}>{source.label}</External>
          </li>
        ) : null;
      })}
    </ul>
  );
}

export default function ProductMarketingIndustries() {
  return (
    <PortfolioLayout>
      <article className="wrap thoughts-page upm industries-guide">
        <header className="upm-hero">
          <Link
            to={PRODUCT_MARKETING_PATH}
            className="res-more pm-back"
            aria-label="Back to Product Marketing"
          >
            ← Product Marketing
          </Link>
          <p className="thoughts-eyebrow">Product Marketing / Field Guide 02</p>
          <h1 className="thoughts-h1">Product Marketing by Industry</h1>
          <p className="upm-lead">{industriesIntro}</p>
          <p className="upm-note">
            By Ritik Arora · Six public examples, with practical interpretation. These are not
            projects I delivered.
          </p>
          <aside className="upm-callout industry-summary" aria-label="The short answer">
            <p className="upm-example-tag">The short answer</p>
            <p>{industriesSummary}</p>
          </aside>
        </header>
        <div className="upm-layout">
          <nav className="upm-toc" aria-label="On this page">
            <p className="upm-toc-title">Explore the industries</p>
            <ol>
              {industries.map((industry, index) => (
                <li key={industry.id}>
                  <a href={`#${industry.id}`}>
                    <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                    {industry.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="upm-body">
            {industries.map((industry, index) => (
              <section
                id={industry.id}
                className="upm-section"
                key={industry.id}
                aria-labelledby={`${industry.id}-heading`}
              >
                <h2 className="upm-h2" id={`${industry.id}-heading`}>
                  <span className="upm-num" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {industry.heading}
                </h2>
                {industry.lead.split("\n\n").map((paragraph, i) => (
                  <p key={paragraph}>{i === 0 ? <strong>{paragraph}</strong> : paragraph}</p>
                ))}
                <h3>Where product marketing focuses</h3>
                <ul className="upm-list">
                  {industry.focus.map((item) => {
                    const split = item.indexOf(": ");
                    return (
                      <li key={item}>
                        <strong>{item.slice(0, split)}:</strong> {item.slice(split + 2)}
                      </li>
                    );
                  })}
                </ul>
                <h3>{industry.note.title}</h3>
                <p>{industry.note.text}</p>
                <Citations indices={industry.note.sources} />
                <div className="upm-example industry-example">
                  <p className="upm-example-tag">Public example · Reported facts</p>
                  <h3>{industry.example.title}</h3>
                  <p>{industry.example.text}</p>
                  <Citations indices={industry.example.sources} />
                  <p>
                    <strong>What to notice — interpretation:</strong> {industry.example.takeaway}
                  </p>
                </div>
                <h3>Common pitfall</h3>
                <p>{industry.pitfall}</p>
                <h3>What to measure</h3>
                <p>{industry.measures}</p>
              </section>
            ))}
            <section id="industry-comparison" className="upm-section">
              <h2 className="upm-h2">What changes across industries</h2>
              <p>
                Use this comparison to adapt the product marketing plan, not to impose a single
                playbook on every company.
              </p>
              <p className="upm-note">
                On a small screen, scroll inside the table to compare industries.
              </p>
              <div
                className="thought-table-wrap upm-table industry-table"
                role="region"
                aria-label="Product marketing industry comparison"
                tabIndex={0}
              >
                <table className="thought-table">
                  <caption className="sr-only">
                    Buyer, evidence, decision rhythm, route to market, outputs, adoption and
                    pitfalls across six industries
                  </caption>
                  <thead>
                    <tr>
                      {industryComparisonHead.map((cell) => (
                        <th scope="col" key={cell}>
                          {cell}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {industryComparisonRows.map((row) => (
                      <tr key={row[0]}>
                        {row.map((cell, index) =>
                          index === 0 ? (
                            <th scope="row" key={index}>
                              {cell}
                            </th>
                          ) : (
                            <td key={index}>{cell}</td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="upm-note">
                These are common patterns, not rules. Decision rhythms are qualitative, not industry
                benchmarks. Metrics are shared outcomes; neither the table nor the examples prove
                that PMM caused a reported result.
              </p>
            </section>
            <section id="industry-questions" className="upm-section">
              <h2 className="upm-h2">Common questions</h2>
              <div className="upm-faq">
                {industryQuestions.map(([question, answer]) => (
                  <div key={question}>
                    <h3>{question}</h3>
                    <p>{answer}</p>
                  </div>
                ))}
              </div>
            </section>
            <section id="industry-sources" className="upm-section">
              <h2 className="upm-h2">Sources and evidence</h2>
              <p>
                Historical dates and company-reported figures are labelled in the examples. A source
                describes a product or practice; it does not establish endorsement, current pricing
                or causal marketing impact.
              </p>
              <ol className="upm-sources">
                {industrySources.map((source) => (
                  <li key={source.url}>
                    <External href={source.url}>{source.label}</External> — {source.note}
                  </li>
                ))}
              </ol>
            </section>
            <section id="industry-next-steps" className="upm-section">
              <h2 className="upm-h2">Put this into practice</h2>
              <p>
                Start with <Link to={UNDERSTANDING_PM_PATH}>Understanding Product Marketing</Link>{" "}
                for positioning, messaging and go-to-market foundations. Choose the buyer, proof and
                adoption assumptions for your industry before writing the launch plan.
              </p>
              <p>
                For measuring an existing customer cohort, use the{" "}
                <Link to="/tools/retention-calculator">Retention &amp; Churn Calculator</Link>. Keep
                the active-customer definition and measurement period consistent; the tool does not
                measure every kind of adoption listed here.
              </p>
              <p>
                <Link to={PRODUCT_MARKETING_PATH}>Explore the Product Marketing guides →</Link>
              </p>
            </section>
          </div>
        </div>
      </article>
    </PortfolioLayout>
  );
}
