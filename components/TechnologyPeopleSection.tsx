import Image from "next/image";
import handIcon from "../assets/nudge-hand.png";

export function TechnologyPeopleSection() {
  const scatter = Array.from({ length: 13 }, (_, index) => index);
  const organized = Array.from({ length: 9 }, (_, index) => index);

  return (
    <section id="what-we-do" className="people-section light-section">
      <div className="container people-grid">
        <div className="section-copy">
          <h2>
            Technology doesn&apos;t solve business problems.
            <span>People do.</span>
          </h2>
          <p>Technology simply helps the right people solve more of them.</p>
          <svg className="underline-mark" viewBox="0 0 170 18" aria-hidden="true">
            <path d="M4 12 C38 4, 86 4, 166 9" />
          </svg>
        </div>
        <div className="clarity-visual" aria-label="Disconnected information becomes connected action with Nudge">
          <div className="messy-cluster">
            {scatter.map((item) => (
              <span key={item} className={`shape shape-${item % 3}`} />
            ))}
          </div>
          <svg className="clarity-lines" viewBox="0 0 620 190" aria-hidden="true">
            <path className="clarity-path clarity-path--upper" d="M42 74 C166 28, 214 87, 292 92 S452 64, 578 52" />
            <path className="clarity-path clarity-path--lower" d="M42 124 C164 158, 220 112, 300 110 S456 126, 578 112" />
            <circle className="clarity-particle clarity-particle--one" r="4" />
            <circle className="clarity-particle clarity-particle--two" r="3" />
          </svg>
          <div className="clarity-hub">
            <Image src={handIcon} alt="" aria-hidden="true" />
          </div>
          <div className="ordered-cluster">
            {organized.map((item) => (
              <span key={item} className={`shape shape-${item % 3}`} />
            ))}
          </div>
          <div className="clarity-label clarity-label--left">
            <strong>Disconnected.</strong>
            <span>Hard to see.</span>
          </div>
          <div className="clarity-label clarity-label--center">
            <strong>We bring clarity,</strong>
            <span>expertise, and focus.</span>
          </div>
          <div className="clarity-label clarity-label--right">
            <strong>Connected.</strong>
            <span>Ready to act.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
