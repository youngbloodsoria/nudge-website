import { PlayCircle, ShieldCheck } from "lucide-react";
import Image from "next/image";
import heroOrb from "../assets/hero-network-orb.png";
import { ButtonLink } from "./ButtonLink";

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
        <div className="hero-orb-shell" aria-label="Clarity emerging from complex business inputs">
          <Image src={heroOrb} alt="" priority className="hero-orb-image" sizes="(max-width: 760px) 88vw, (max-width: 1180px) 66vw, 760px" />
        </div>
      </div>
    </section>
  );
}
