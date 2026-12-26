import { useEffect, useRef } from "react";

const PARA1 =
  "I build the messages and journeys that make people stick around — whether that's called CRM, retention, growth, or brand.";
const PARA2 =
  "What I've learned across every role is that people don't respond to messages — they respond to being understood. Get the understanding right first, and the message almost writes itself. Get it wrong, and no amount of creative or budget fixes it.";
const PARA3 =
  "Outside the work, I'm usually in the middle of a learning loop — a cohort, a community, a conversation that shifts how I think. I believe you grow faster through experiences than through time, which is why I'm always up for swapping ideas or brainstorming a journey — ideally over chai.";

const PortfolioAbout = () => {
  const p1Ref = useRef<HTMLParagraphElement>(null);
  const p3Ref = useRef<HTMLParagraphElement>(null);
  // Para 1 + 3 fade-in
  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = [p1Ref.current, p3Ref.current].filter((n): n is HTMLParagraphElement => !!n);
    if (rm) {
      nodes.forEach((n) => n.classList.add("in"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries, o) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            o.unobserve(e.target);
          }
        });
      },
      { threshold: 0.3 },
    );
    nodes.forEach((n) => obs.observe(n));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="about" className="wrap psection">
      <div className="section-head">
        <h2>About</h2>
        <span className="section-tag">Who's behind the numbers</span>
      </div>
      <div className="about-text">
        <p className="reveal-p" ref={p1Ref}>
          {PARA1}
        </p>
        <p>{PARA2}</p>
        <p className="reveal-p" ref={p3Ref}>
          {PARA3}
        </p>
      </div>
    </section>
  );
};

export default PortfolioAbout;
