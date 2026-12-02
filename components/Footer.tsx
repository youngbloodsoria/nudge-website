import { Linkedin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import logo from "../assets/nudgeBigLogo.png";

const email = "hello@nudge.team"; // Temporary contact email until the production address is supplied.

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-about">
          <Link href="/" aria-label="Nudge Advisors home" className="footer-logo-link">
            <Image src={logo} alt="Nudge" className="footer-logo" />
          </Link>
          <p>Fractional leaders with decades of impact. Simple, elegant execution across industries.</p>
          <a href={`mailto:${email}`}>{email}</a>
        </div>
        <div className="footer-col">
          <h2>Company</h2>
          <Link href="/about">About</Link>
          <Link href="/what-we-do">What We Do</Link>
          <Link href="/work">Our Work</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div className="footer-col">
          <h2>Resources</h2>
          <Link href="/insights">Insights</Link>
          <a href="https://www.nudgeadvisors.com/privacy" target="_blank" rel="noopener noreferrer">
            Privacy
          </a>
          <a href="https://www.nudgeadvisors.com/terms" target="_blank" rel="noopener noreferrer">
            Terms
          </a>
          <a
            href="https://www.linkedin.com/company/nudgeadvisors/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin size={20} />
          </a>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© {year} Nudge Advisors, LLC. All rights reserved.</p>
      </div>
    </footer>
  );
}