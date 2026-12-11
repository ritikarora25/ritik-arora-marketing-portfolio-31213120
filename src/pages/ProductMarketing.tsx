import PortfolioLayout from "@/components/PortfolioLayout";
import { Link } from "@/lib/router-compat";
import { productMarketingCategories } from "@/lib/product-marketing";

export default function ProductMarketing() {
  return (
    <PortfolioLayout>
      <section className="wrap thoughts-page pm-page">
        <Link to="/resources" className="res-more pm-back" aria-label="Back to Resources">
          ← Resources
        </Link>
        <p className="thoughts-eyebrow">Ritik Arora · Resources</p>
        <h1 className="thoughts-h1">Product Marketing</h1>
        <div className="pm-categories">
          {productMarketingCategories.map((category) => (
            <section className="pm-category" key={category.number}>
              <span className="pm-number" aria-hidden="true">
                {category.number}
              </span>
              <h2>
                {category.path ? (
                  <Link to={category.path} className="pm-category-link">
                    {category.name} <span aria-hidden="true">→</span>
                  </Link>
                ) : (
                  category.name
                )}
              </h2>
            </section>
          ))}
        </div>
      </section>
    </PortfolioLayout>
  );
}
