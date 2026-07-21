import Image from "next/image";
import logoWhite from "../assets/NudgeWhite.png";
import { company, expertiseNodes, whatWeDo } from "../data/homepage";

const email = "hello@nudge.team"; // Temporary contact email until the production address is supplied.

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a href="#top" aria-label="Nudge Advisors home">
            <Image src={logoWhite} alt="Nudge" className="footer-logo" />
          </a>
          <div className="social-row" aria-label="Social links">
            <a href="#contact" aria-label="LinkedIn">
              in
            </a>
            <a href="#contact" aria-label="X">
              X
            </a>
          </div>
        </div>
        <FooterColumn title="What We Do" items={whatWeDo} />
        <FooterColumn title="Expertise" items={expertiseNodes.map((item) => item.label)} />
        <FooterColumn title="Company" items={company} />
        <div className="footer-talk">
          <h2>Let&apos;s Talk</h2>
          <p>Ready to uncover what&apos;s next? Schedule a discovery call and let&apos;s explore how we can help.</p>
          <a href="#contact">Start a Conversation</a>
          <a href={`mailto:${email}`}>{email}</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© {year} Nudge Advisors, LLC. All rights reserved.</p>
        <div>
          <a href="#contact">Privacy Policy</a>
          <a href="#contact">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="footer-column">
      <h2>{title}</h2>
      {items.map((item) => (
        <a href="#contact" key={item}>
          {item}
        </a>
      ))}
    </div>
  );
}
