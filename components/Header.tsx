"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import logoWhite from "../assets/nudgeBigLogo.png";
import { navItems } from "../data/homepage";
import { ButtonLink } from "./ButtonLink";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <header className={`site-header ${scrolled || open ? "site-header--scrolled" : ""}`}>
      <div className="container header-inner">
        <Link href="/top" className="logo-link" aria-label="Nudge Advisors home" onClick={() => setOpen(false)}>
          <Image src={logoWhite} alt="Nudge" priority className="site-logo" />
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <ButtonLink href="/contact" className="desktop-cta">
          Start a Conversation
        </ButtonLink>
        <button className="menu-toggle" type="button" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <div className={`mobile-panel ${open ? "mobile-panel--open" : ""}`}>
        <nav className="container mobile-nav" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          <ButtonLink href="/contact" className="mobile-cta">
            Start a Conversation
          </ButtonLink>
        </nav>
      </div>
    </header>
  );
}
