import React, { lazy, Suspense, useEffect, useState } from "react";
import { Link } from "@/lib/router-compat";
import BackToTopButton from "./BackToTopButton";
import ScrollProgress from "./ScrollProgress";
import MagneticButton from "./MagneticButton";

const CustomCursor = lazy(() => import("./CustomCursor"));

const PortfolioLayout = ({ children }: { children: React.ReactNode }) => {
  const [cursorReady, setCursorReady] = useState(false);
  useEffect(() => {
    if (
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const timer = window.setTimeout(() => setCursorReady(true), 1000);
    return () => window.clearTimeout(timer);
  }, []);
  return (
    <div className="min-h-dvh relative">
      {cursorReady && (
        <Suspense fallback={null}>
          <CustomCursor />
        </Suspense>
      )}
      <ScrollProgress />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-0 focus:left-0 focus:z-[300] focus:bg-ink focus:text-white focus:px-4 focus:py-2 focus:rounded-br"
      >
        Skip to content
      </a>

      <header className="topbar">
        <div className="wrap topbar-inner">
          <Link to="/" className="brand" aria-label="Ritik Arora — home">
            Ritik Arora<span>.</span>
          </Link>
          <div className="top-btns">
            <Link className="btn btn-ghost" to="/resources" aria-label="Marketing resources">
              Resources
            </Link>
            <MagneticButton className="btn btn-ghost" href="/#contact">
              Contact
            </MagneticButton>
            <MagneticButton
              className="btn btn-solid"
              href="/ritik-arora-resume.pdf"
              target="_blank"
              rel="noopener"
            >
              Resume
            </MagneticButton>
          </div>
        </div>
      </header>

      <main id="main" style={{ position: "relative", zIndex: 1 }}>
        {children}
      </main>

      <footer className="pfooter wrap" style={{ position: "relative", zIndex: 1 }}>
        <nav aria-label="Resource links" className="mb-4 flex flex-wrap gap-5">
          <Link to="/resources" aria-label="Resources">
            Resources
          </Link>
          <Link to="/product-marketing" aria-label="Product Marketing guides">
            Product Marketing
          </Link>
          <Link to="/thoughts" aria-label="Notes on CRM, Retention & Growth">
            Notes
          </Link>
          <Link to="/tools" aria-label="Marketing tools">
            Tools
          </Link>
          <Link to="/#contact" aria-label="Contact Ritik Arora">
            Contact
          </Link>
        </nav>
        © 2026 Ritik Arora — built stage by stage, narrowing on purpose.
      </footer>

      <BackToTopButton />
    </div>
  );
};

export default PortfolioLayout;
