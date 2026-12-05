import PortfolioLayout from "@/components/PortfolioLayout";
import { Link } from "@/lib/router-compat";

export default function Resources() {
  return (
    <PortfolioLayout>
      <section className="wrap thoughts-page">
        <p className="thoughts-eyebrow">Ritik Arora · Resources</p>
        <h1 className="thoughts-h1">Marketing resources</h1>
        <p className="thoughts-lead">
          Tools and field notes on customer journeys, lifecycle marketing and sustainable growth.
        </p>
        <div className="grid max-w-[960px] gap-5 md:grid-cols-2">
          <Link
            to="/tools"
            className="thought-card !rounded-lg"
            aria-label="Explore marketing tools"
          >
            <p className="thoughts-eyebrow">Tools</p>
            <h2 className="thought-title">Put the numbers to work</h2>
            <p className="thought-summary">
              Retention and churn rates, customer counts and cohort projections.
            </p>
            <span className="thought-cta">Explore tools →</span>
          </Link>
          <Link
            to="/thoughts"
            className="thought-card !rounded-lg"
            aria-label="Notes on CRM, Retention & Growth"
          >
            <p className="thoughts-eyebrow">Notes</p>
            <h2 className="thought-title">Notes on CRM, Retention &amp; Growth</h2>
            <p className="thought-summary">
              Practical frameworks, marketing definitions and lessons from work across the funnel.
            </p>
            <span className="thought-cta">Read notes →</span>
          </Link>
        </div>
      </section>
    </PortfolioLayout>
  );
}
