"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Companies", href: "#companies" },
  { label: "Skills", href: "#skills" },
  { label: "Analytics", href: "#analytics" },
  { label: "Campaigns", href: "#campaigns" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 ${
        scrolled ? "nav-scrolled" : "bg-transparent"
      }`}
    >
      <div className="section-shell h-16 md:h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="#hero" className="group flex items-center gap-3 hover-underline">
          <span
            className="text-xl font-black tracking-[0.25em] uppercase text-[var(--cream)]"
            style={{ fontFamily: "var(--font-syne)" }}
          >
            MO
          </span>
          <span
            className="hidden sm:block text-xs tracking-[0.3em] uppercase text-[var(--cream-muted)] group-hover:text-[var(--accent)] transition-colors duration-300"
          >
            Madelyne Ondiso
          </span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-xs tracking-[0.2em] uppercase text-[var(--cream-muted)] hover:text-[var(--cream)] transition-colors duration-300 hover-underline"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA + Hamburger */}
        <div className="flex items-center gap-4">
          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col gap-[5px] p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span
              className={`block w-6 h-[1.5px] bg-[var(--cream)] transition-all duration-300 ${
                menuOpen ? "rotate-45 translate-y-[6.5px]" : ""
              }`}
            />
            <span
              className={`block w-6 h-[1.5px] bg-[var(--cream)] transition-all duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-6 h-[1.5px] bg-[var(--cream)] transition-all duration-300 ${
                menuOpen ? "-rotate-45 -translate-y-[6.5px]" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
        style={{ background: "rgba(6,6,10,0.97)", backdropFilter: "blur(20px)" }}
      >
        <div className="section-shell py-6 flex flex-col gap-4 border-t border-[var(--border)]">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm tracking-[0.2em] uppercase text-[var(--cream-muted)] hover:text-[var(--cream)] transition-colors duration-300 py-2"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
