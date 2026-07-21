"use client";

import Image from "next/image";
import { useState } from "react";
import handIcon from "../assets/nudge-hand.png";
import { expertiseNodes } from "../data/homepage";
import { ButtonLink } from "./ButtonLink";

export function ExpertiseNetwork() {
  const [active, setActive] = useState(0);
  const activeNode = expertiseNodes[active];

  return (
    <section id="expertise" className="expertise-section dark-section">
      <div className="container expertise-grid">
        <div className="section-copy">
          <p className="eyebrow">Deep Expertise. Real Experience.</p>
          <h2>
            A network of operators
            <br />
            who&apos;ve done the work.
          </h2>
          <p>Our subject matter experts bring real-world experience across every critical part of your business.</p>
          <ButtonLink href="#contact" variant="secondary">
            Explore Our Expertise
          </ButtonLink>
        </div>

        <div className="expertise-visual" aria-label="Interactive Nudge subject matter expert network">
          <svg className="expertise-lines" viewBox="0 0 700 430" aria-hidden="true">
            {expertiseNodes.map((_, index) => {
              const angle = (Math.PI * 2 * index) / expertiseNodes.length - Math.PI / 2;
              const x = 350 + Math.cos(angle) * 235;
              const y = 215 + Math.sin(angle) * 148;
              return <line key={index} className={active === index ? "is-active" : ""} x1="350" y1="215" x2={x} y2={y} />;
            })}
          </svg>
          <div className="expertise-center">
            <Image src={handIcon} alt="" aria-hidden="true" />
          </div>
          {expertiseNodes.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                className={`expertise-node expertise-node--${index} ${active === index ? "is-active" : ""}`}
                type="button"
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onClick={() => setActive(index)}
                aria-pressed={active === index}
              >
                <Icon aria-hidden="true" size={24} />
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
          <div className="expertise-description" aria-live="polite">
            <strong>{activeNode.label}</strong>
            <p>{activeNode.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
