import Image from "next/image";
import type { CSSProperties } from "react";
import handIcon from "../assets/nudge-hand.png";
import { heroExperts, heroInputs, heroOutputs } from "../data/homepage";

export function HeroNetwork() {
  return (
    <div className="hero-network" aria-label="Nudge connects business inputs to expert guidance and measurable outputs">
      <div className="network-column network-column--inputs">
        <p className="network-label">Inputs</p>
        {heroInputs.map((item, index) => {
          const Icon = item.icon;
          return (
            <div className="network-node hero-node" style={{ "--delay": `${index * 90}ms` } as CSSProperties} key={item.label}>
              <Icon aria-hidden="true" size={20} />
              <span>{item.label}</span>
            </div>
          );
        })}
      </div>

      <svg className="hero-connectors" viewBox="0 0 760 430" aria-hidden="true">
        <defs>
          <linearGradient id="lineGradient" x1="0" x2="1">
            <stop offset="0%" stopColor="#c276ff" stopOpacity="0.25" />
            <stop offset="50%" stopColor="#c276ff" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#8d2de2" stopOpacity="0.25" />
          </linearGradient>
        </defs>
        {[122, 172, 224, 276].map((y, index) => (
          <path key={`input-${y}`} className="connector connector--in" style={{ "--delay": `${220 + index * 80}ms` } as CSSProperties} d={`M172 ${y} C260 ${y - 10}, 298 202, 358 214`} />
        ))}
        {[82, 132, 182, 232, 282, 332].map((y, index) => (
          <path key={`expert-${y}`} className="connector connector--out" style={{ "--delay": `${580 + index * 70}ms` } as CSSProperties} d={`M402 214 C482 ${210 + (y - 210) * 0.22}, 510 ${y}, 584 ${y}`} />
        ))}
        {[310, 350, 350, 310].map((y, index) => (
          <path key={`output-${index}`} className="connector connector--down" style={{ "--delay": `${1040 + index * 70}ms` } as CSSProperties} d={`M380 260 C380 292, ${220 + index * 108} ${y - 22}, ${220 + index * 108} ${y}`} />
        ))}
      </svg>

      <div className="nudge-hub">
        <Image src={handIcon} alt="" className="hub-hand" aria-hidden="true" />
        <span>nudge.</span>
      </div>

      <div className="network-column network-column--experts">
        <p className="network-label">Subject Matter Experts</p>
        {heroExperts.map((item, index) => {
          const Icon = item.icon;
          return (
            <div className="network-node hero-node" style={{ "--delay": `${520 + index * 80}ms` } as CSSProperties} key={item.label}>
              <Icon aria-hidden="true" size={20} />
              <span>{item.label}</span>
            </div>
          );
        })}
      </div>

      <div className="output-row">
        <p className="network-label">Outputs</p>
        <div className="output-grid">
          {heroOutputs.map((item, index) => {
            const Icon = item.icon;
            return (
              <div className="network-node output-node" style={{ "--delay": `${980 + index * 90}ms` } as CSSProperties} key={item.label}>
                <Icon aria-hidden="true" size={24} />
                <span>{item.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
