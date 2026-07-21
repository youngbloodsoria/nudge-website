import Image from "next/image";
import handIcon from "../assets/nudge-hand.png";

export function TechnologyPeopleSection() {
  const scatter = Array.from({ length: 15 }, (_, index) => index);
  const organized = Array.from({ length: 9 }, (_, index) => index);

  return (
    <section id="what-we-do" className="people-section light-section">
      <div className="container people-grid">
        <div className="section-copy">
          <h2>
            Technology doesn&apos;t
            <br />
            solve business problems.
            <br />
            <span>People do.</span>
          </h2>
          <p>Technology simply helps the right people solve more of them.</p>
          <svg className="underline-mark" viewBox="0 0 210 22" aria-hidden="true">
            <path d="M4 15 C42 2, 94 4, 205 11" />
          </svg>
        </div>
        <div className="clarity-visual" aria-label="Disconnected information becomes connected action with Nudge">
          <div className="messy-cluster">
            {scatter.map((item) => (
              <span key={item} className={`shape shape-${item % 4}`} />
            ))}
          </div>
          <svg className="clarity-lines" viewBox="0 0 460 150" aria-hidden="true">
            <path d="M20 35 C120 8, 135 75, 208 65" />
            <path d="M26 70 C115 52, 140 82, 207 82" />
            <path d="M26 108 C110 120, 130 94, 207 99" />
            <path d="M252 64 C328 72, 348 23, 438 38" />
            <path d="M252 84 C330 83, 348 77, 438 76" />
            <path d="M252 102 C322 118, 346 122, 438 106" />
          </svg>
          <div className="clarity-hub">
            <Image src={handIcon} alt="" aria-hidden="true" />
          </div>
          <div className="ordered-cluster">
            {organized.map((item) => (
              <span key={item} className={`shape shape-${item % 4}`} />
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
