import { useState } from "react";
import PortfolioLayout from "@/components/PortfolioLayout";
import MagneticButton from "@/components/MagneticButton";
import { Link } from "@/lib/router-compat";
import { calculatorReadingLinks } from "@/lib/content-links";
import {
  calculateRetention,
  projectRetention,
  type CustomerCounts,
  RETENTION_FORMULA,
  RETENTION_PROJECTION_NOTE,
  retentionQuestions,
} from "@/lib/retention-calculator";

const example: CustomerCounts = { start: "1000", newCustomers: "200", end: "1100" };
const fields = [
  {
    key: "start",
    label: "Customers at the start",
    hint: "Active customers on the first day of the period.",
    symbol: "S",
  },
  {
    key: "newCustomers",
    label: "New customers still active",
    hint: "Acquired during the period and still active on the last day.",
    symbol: "N",
  },
  {
    key: "end",
    label: "Customers at the end",
    hint: "All active customers on the last day, including new customers.",
    symbol: "E",
  },
] as const;
const percent = (value: number) => `${value.toLocaleString("en", { maximumFractionDigits: 2 })}%`;

export default function RetentionCalculator() {
  const [counts, setCounts] = useState<CustomerCounts>(example);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const result = calculateRetention(counts);
  const valid = result.error === undefined;

  async function copyResults() {
    if (!valid) return;
    try {
      await navigator.clipboard.writeText(
        `Customer retention: ${percent(result.retention)}\nCustomer churn: ${percent(result.churn)}\nRetained: ${result.retained}\nLost: ${result.lost}\nStarting: ${counts.start}; new still active: ${counts.newCustomers}; ending: ${counts.end}\n${RETENTION_FORMULA}\nS = starting customers; E = ending customers; N = new customers still active at period end.\nProjection note: ${RETENTION_PROJECTION_NOTE}`,
      );
      setCopied(true);
      setCopyError(false);
    } catch {
      setCopyError(true);
    }
  }

  return (
    <PortfolioLayout>
      <section className="wrap retention-page">
        <p className="retention-eyebrow">Growth tools / Retain</p>
        <h1>
          Retention & Churn
          <br />
          Rate Calculator
        </h1>
        <p className="retention-intro">
          How many customers stayed? How many left? Measure customer retention and churn for the
          same period.
        </p>

        <div className="retention-workspace">
          <div className="retention-inputs">
            <div className="retention-section-heading">
              <h2>Your customer counts</h2>
              <span>One period. One definition.</span>
            </div>
            {fields.map((field) => (
              <div className="retention-field" key={field.key}>
                <label htmlFor={`count-${field.key}`}>
                  <span className="retention-symbol">{field.symbol}</span>
                  {field.label}
                </label>
                <input
                  id={`count-${field.key}`}
                  type="number"
                  inputMode="numeric"
                  min={field.key === "start" ? 1 : 0}
                  step="1"
                  value={counts[field.key]}
                  aria-label={field.label}
                  aria-describedby={`hint-${field.key}`}
                  onChange={(event) => {
                    setCounts({ ...counts, [field.key]: event.target.value });
                    setCopied(false);
                    setCopyError(false);
                  }}
                />
                <p id={`hint-${field.key}`}>{field.hint}</p>
              </div>
            ))}
            <div className="retention-actions">
              <MagneticButton
                as="button"
                type="button"
                className="btn btn-ghost"
                strength={0}
                ariaLabel="Load example customer counts"
                onClick={() => {
                  setCounts(example);
                  setCopied(false);
                  setCopyError(false);
                }}
              >
                ↗ Load example
              </MagneticButton>
              <MagneticButton
                as="button"
                type="button"
                className="btn btn-ghost"
                strength={0}
                ariaLabel="Clear customer counts"
                onClick={() => {
                  setCounts({ start: "", newCustomers: "", end: "" });
                  setCopied(false);
                  setCopyError(false);
                }}
              >
                ↺ Clear
              </MagneticButton>
            </div>
          </div>

          <div className="retention-results" aria-live="polite" aria-atomic="true">
            <h2>Your results</h2>
            {valid ? (
              <>
                <div className="retention-primary-result">
                  <svg
                    className="retention-ring"
                    viewBox="0 0 120 120"
                    role="img"
                    aria-label={`${percent(result.retention)} retained, ${percent(result.churn)} lost`}
                  >
                    <circle
                      className="retention-ring-track"
                      cx="60"
                      cy="60"
                      r="49"
                      pathLength="100"
                    />
                    <circle
                      className="retention-ring-value"
                      cx="60"
                      cy="60"
                      r="49"
                      pathLength="100"
                      strokeDasharray={`${result.retention} 100`}
                      transform="rotate(-90 60 60)"
                    />
                  </svg>
                  <div>
                    <span className="retention-result-label">Customer retention</span>
                    <strong className="retention-percent">{percent(result.retention)}</strong>
                    <span className="retention-result-detail">
                      of your starting customers stayed
                    </span>
                  </div>
                </div>
                <div className="retention-secondary-result">
                  <span>Customer churn</span>
                  <strong>{percent(result.churn)}</strong>
                </div>
                <dl className="retention-totals">
                  <div>
                    <dt>Customers retained</dt>
                    <dd>{result.retained.toLocaleString("en")}</dd>
                  </div>
                  <div>
                    <dt>Customers lost</dt>
                    <dd>{result.lost.toLocaleString("en")}</dd>
                  </div>
                </dl>
                <p className="retention-equation">
                  ({counts.end} − {counts.newCustomers}) ÷ {counts.start} × 100 ={" "}
                  {percent(result.retention)}
                </p>
                <div className="retention-projection">
                  <h3>If this rate holds each month</h3>
                  <ul aria-label="Projected share of starting customers still active">
                    {projectRetention(Number(counts.start), result.retention).map((row) => (
                      <li key={row.period}>
                        <span className="retention-projection-label">
                          {row.period === 12
                            ? "1 year"
                            : `${row.period} month${row.period > 1 ? "s" : ""}`}
                        </span>
                        <span className="retention-projection-track" aria-hidden="true">
                          <span style={{ width: `${row.retention}%` }} />
                        </span>
                        <span className="retention-projection-value">
                          {percent(row.retention)}
                          <small>{row.customers.toLocaleString("en")} left</small>
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p>{RETENTION_PROJECTION_NOTE}</p>
                </div>
                <MagneticButton
                  as="button"
                  type="button"
                  className="btn btn-solid"
                  strength={0}
                  ariaLabel="Copy retention and churn results"
                  onClick={copyResults}
                >
                  {copied ? "✓ Copied" : "⧉ Copy results"}
                </MagneticButton>
                {copyError && (
                  <p className="retention-copy-error">
                    Copy unavailable. Select the results above to copy them manually.
                  </p>
                )}
              </>
            ) : (
              <div className="retention-empty">
                <p>{result.error}</p>
                <span>Results appear when the counts form a valid customer cohort.</span>
              </div>
            )}
          </div>
        </div>

        <div className="retention-notes">
          <section>
            <h2>How to calculate retention rate</h2>
            <p className="retention-formula">{RETENTION_FORMULA}</p>
            <p>
              Subtract new customers still active at the end from total ending customers. Divide by
              starting customers and multiply by 100. Churn is 100% minus retention.
            </p>
            <p>
              For example, 1,000 starting customers, 200 new customers still active and 1,100 ending
              customers means 900 retained: <strong>90% retention and 10% churn.</strong>
            </p>
          </section>
          <section>
            <h2>Keep the comparison consistent</h2>
            <p>
              Use the same definition of “active” at both ends of a month, quarter or year. Count
              unique customers, not purchases or sessions.
            </p>
            <p>
              If newly acquired customers also leave during the period, exclude them from N. If
              older inactive customers reactivate, track the original starting cohort separately
              rather than counting them as retained.
            </p>
            <p>
              This measures customer retention, not net revenue retention. It does not measure
              expansion revenue or predict future churn.
            </p>
          </section>
        </div>
        <section
          className="retention-reading retrieval-sections"
          aria-labelledby="retention-questions"
        >
          <h2 id="retention-questions">Customer retention calculation questions</h2>
          {retentionQuestions.map((item) => (
            <section key={item.id} aria-labelledby={item.id}>
              <h3 id={item.id}>{item.question}</h3>
              <p>{item.answer}</p>
            </section>
          ))}
        </section>
        <section className="retention-reading">
          <h2>Behind the numbers</h2>
          <div>
            {calculatorReadingLinks.map((resource) => (
              <Link key={resource.path} to={resource.path} aria-label={resource.label}>
                {resource.label} →
              </Link>
            ))}
          </div>
        </section>
      </section>
    </PortfolioLayout>
  );
}
