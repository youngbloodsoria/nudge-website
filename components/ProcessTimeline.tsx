"use client";

import { useEffect, useRef, useState } from "react";
import { processSteps } from "../data/homepage";

export function ProcessTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="how-we-work" className={`process-section light-section ${isVisible ? "is-visible" : ""}`} ref={sectionRef}>
      <div className="container process-grid">
        <div className="section-copy">
          <p className="eyebrow">How We Work</p>
          <h2>
            Start small.
            <br />
            Build what matters.
            <br />
            Keep improving.
          </h2>
        </div>
        <ol className="timeline">
          <svg className="timeline-line-svg" viewBox="0 0 1000 120" aria-hidden="true">
            <path className="timeline-line" d="M36 56 C155 18, 250 93, 370 56 S590 18, 704 56 S855 94, 964 56" />
          </svg>
          {processSteps.map((step) => {
            const Icon = step.icon;
            return (
              <li key={step.number} className="timeline-step">
                <span className="timeline-node">
                  <Icon aria-hidden="true" size={44} />
                </span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
