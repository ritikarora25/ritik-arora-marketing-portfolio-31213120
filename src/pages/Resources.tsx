import PortfolioLayout from "@/components/PortfolioLayout";
import { Link } from "@/lib/router-compat";
import { thoughts } from "@/data/thoughts";
import { RETENTION_PATH } from "@/lib/retention-calculator";

const featuredNotes = ["growth-marketing-audit-checklist", "marketing-glossary"]
  .map((slug) => thoughts.find((t) => t.slug === slug))
  .filter((t): t is (typeof thoughts)[number] => Boolean(t));

export default function Resources() {
  return (
    <PortfolioLayout>
      <section className="wrap thoughts-page">
        <p className="thoughts-eyebrow">Ritik Arora · Resources</p>
        <h1 className="thoughts-h1">Marketing resources</h1>
        <p className="thoughts-lead">
          Tools and field notes on customer journeys, lifecycle marketing and sustainable growth.
        </p>
        <div className="res-grid">
          <article className="res-card res-card--tools">
            <p className="res-badge">Interactive · 1 tool</p>
            <h2 className="thought-title">Put the numbers to work</h2>
            <p className="thought-summary">
              Retention and churn rates, customer counts and cohort projections.
            </p>
            <h3 className="res-sub">Featured</h3>
            <ul className="res-list">
              <li>
                <Link to={RETENTION_PATH} className="res-item">
                  <span className="res-item-tag">Cohort decay &amp; projection</span>
                  <span className="res-item-title">Retention &amp; Churn Calculator</span>
                  <span className="res-item-cta">Open tool →</span>
                </Link>
              </li>
            </ul>
            <Link to="/tools" className="res-more">
              Browse all tools →
            </Link>
          </article>
          <article className="res-card res-card--notes">
            <p className="res-badge">Field notes · {thoughts.length} articles</p>
            <h2 className="thought-title">Notes on CRM, Retention &amp; Growth</h2>
            <p className="thought-summary">
              Practical frameworks, marketing definitions and lessons from work across the funnel.
            </p>
            <h3 className="res-sub">Featured</h3>
            <ul className="res-list">
              {featuredNotes.map((t) => (
                <li key={t.slug}>
                  <Link to={`/thoughts/${t.slug}`} className="res-item">
                    <span className="res-item-title">{t.title}</span>
                    <span className="res-item-cta">Read note →</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link to="/thoughts" className="res-more">
              Browse all notes →
            </Link>
          </article>
        </div>
      </section>
    </PortfolioLayout>
  );
}
