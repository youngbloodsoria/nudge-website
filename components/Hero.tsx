import { PlayCircle, ShieldCheck } from "lucide-react";
import { ButtonLink } from "./ButtonLink";
import { HeroNetwork } from "./HeroNetwork";

export function Hero() {
  return (
    <section id="top" className="hero-section">
      <div className="orbital-field" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy reveal">
          <p className="eyebrow">AI • Automation • Data • Operations</p>
          <h1>
            Know what
            <br />
            you <span>DON&apos;T</span> know.
          </h1>
          <p className="hero-lede">
            We connect what your business knows with the people who know what to do about it, then build systems that turn insight into real impact.
          </p>
          <div className="hero-actions">
            <ButtonLink href="#contact">Find the Opportunity</ButtonLink>
            <a className="button-link button-link--secondary" href="#work">
              <span>See Our Work</span>
              <PlayCircle aria-hidden="true" size={18} />
            </a>
          </div>
          <p className="trust-line">
            <ShieldCheck aria-hidden="true" size={19} />
            Trusted by operators. Built for results.
          </p>
        </div>
        <HeroNetwork />
      </div>
    </section>
  );
}
