"use client";

import { BarChart3, Brain, CircleDollarSign, Code2, HeartHandshake, Target, Users, Workflow, type LucideIcon } from "lucide-react";
import { useState } from "react";
import { ButtonLink } from "./ButtonLink";

const constellationNodes: { label: string; icon: LucideIcon }[] = [
  { label: "Finance", icon: CircleDollarSign },
  { label: "Operations", icon: Workflow },
  { label: "Technology", icon: Code2 },
  { label: "Revenue", icon: BarChart3 },
  { label: "Analytics", icon: Brain },
  { label: "People", icon: Users },
  { label: "Strategy", icon: Target },
  { label: "Customer", icon: HeartHandshake },
];

export function ExpertiseNetwork() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="expertise" className="expertise-section dark-section">
      <div className="container expertise-grid">
        <div className="section-copy">
          <p className="eyebrow">Deep Expertise. Real Experience.</p>
          <h2>
            The right expertise.
            <br />
            Exactly when you need it.
          </h2>
          <p>We bring together operators who&apos;ve built, fixed, and scaled real businesses.</p>
          <ButtonLink href="#contact" variant="secondary">
            Explore Our Expertise
          </ButtonLink>
        </div>

        <div className="expertise-visual" aria-label="Interactive Nudge subject matter expert constellation" onMouseLeave={() => setActive(null)}>
          <svg className="expertise-lines" viewBox="0 0 900 560" aria-hidden="true">
            {constellationNodes.map((_, index) => {
              const angle = (Math.PI * 2 * index) / constellationNodes.length - Math.PI / 2;
              const x = 450 + Math.cos(angle) * 330;
              const y = 280 + Math.sin(angle) * 205;
              return <line key={index} className={active === index ? "is-active" : ""} x1="450" y1="280" x2={x} y2={y} />;
            })}
          </svg>
          <div className={`expertise-center ${active !== null ? "is-active" : ""}`}>
            <span>nudge.</span>
          </div>
          {constellationNodes.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                className={`expertise-node expertise-node--${index} ${active === index ? "is-active" : ""}`}
                type="button"
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onBlur={() => setActive(null)}
                onClick={() => setActive(index)}
                aria-pressed={active === index}
              >
                <Icon aria-hidden="true" size={22} />
                <span>{item.label}</span>
              </button>
            );
          })}
          <div className="expertise-note font-handwritten">
            Right expertise.
            <br />
            Right time.
            <br />
            Aligned to your goals.
          </div>
        </div>
      </div>
    </section>
  );
}
