import PortfolioLayout from "@/components/PortfolioLayout";
import { Link } from "@/lib/router-compat";
import { calculatorReadingLinks } from "@/lib/content-links";

export default function Tools() {
  return (
    <PortfolioLayout>
      <section className="wrap thoughts-page">
        <Link to="/resources" className="thought-cta" aria-label="Back to Resources">
          ← Resources
        </Link>
        <p className="thoughts-eyebrow mt-6">Tools</p>
        <h1 className="thoughts-h1">Marketing tools</h1>
        <p className="thoughts-lead">
          Free calculators for understanding customer retention and making growth decisions.
        </p>
        <div className="thoughts-list">
          <Link
            to="/tools/retention-calculator"
            className="thought-card !rounded-lg"
            aria-label="Open Retention & Churn Calculator"
          >
            <p className="thoughts-eyebrow">Customer retention</p>
            <h2 className="thought-title">Retention &amp; Churn Calculator</h2>
            <p className="thought-summary">
              Calculate retention and churn rates, then see how a monthly rate compounds over 3, 6
              and 12 months.
            </p>
            <span className="thought-cta">Open calculator →</span>
          </Link>
        </div>
        <section className="retention-reading" aria-labelledby="tool-guides-h">
          <h2 id="tool-guides-h" className="thought-h2">
            Guides behind the tools
          </h2>
          <div>
            {calculatorReadingLinks.slice(0, 2).map((resource) => (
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
