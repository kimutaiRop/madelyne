"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";

const stats = [
  { value: "3+", label: "Years Experience" },
  { value: "4", label: "Platforms Mastered" },
  { value: "3", label: "Industries Served" },
];

const socials = [
  { label: "Instagram", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "TikTok", href: "#" },
  { label: "Facebook", href: "#" },
];

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const lines = containerRef.current?.querySelectorAll<HTMLElement>(".hero-line");
    if (!lines) return;
    lines.forEach((el, i) => {
      el.style.animationDelay = `${i * 0.18}s`;
      el.classList.add("animate-fade-up");
    });
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28"
    >
      {/* Subtle background grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(237,232,223,0.012) 1px, transparent 1px),
            linear-gradient(90deg, rgba(237,232,223,0.012) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />
      {/* Accent blobs */}
      <div
        className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(255,77,28,0.07) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="absolute bottom-1/4 left-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(201,146,42,0.06) 0%, transparent 70%)",
          filter: "blur(50px)",
        }}
      />

      {/* Main content */}
      <div className="relative z-10 max-w-6xl mx-auto px-8 md:px-12 lg:px-20 w-full">

        {/* ── Top layout: photo + text ── */}
        <div className="hero-line opacity-0 grid grid-cols-1 lg:grid-cols-[300px_1fr] items-center gap-12 lg:gap-20 mb-14 md:mb-20">

          {/* Portrait */}
          <div className="relative w-52 h-64 sm:w-60 sm:h-76 lg:w-72 lg:h-88 mx-auto lg:mx-0 overflow-hidden border border-[var(--border-hover)] flex-shrink-0"
               style={{ height: "clamp(260px, 30vw, 360px)" }}>
            <Image
              src="/madelyne.jpg"
              alt="Madelyne Ondiso — Social Media Manager"
              fill
              className="object-cover object-top"
              priority
            />
            {/* Subtle overlay */}
            <div className="absolute inset-0"
                 style={{ background: "linear-gradient(to top, rgba(6,6,10,0.3) 0%, transparent 60%)" }} />
          </div>

          {/* Text block */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">

            {/* Available badge */}
            <div className="flex items-center gap-3 mb-6">
              <span
                className="w-2 h-2 rounded-full bg-[var(--accent)] flex-shrink-0"
                style={{ animation: "pulse-dot 2s ease-in-out infinite" }}
              />
              <span className="text-xs tracking-[0.3em] uppercase text-[var(--cream-muted)]">
                Available for projects
              </span>
            </div>

            {/* Name */}
            <h1
              className="text-[clamp(3.2rem,9vw,9rem)] leading-[0.88] font-bold tracking-[-0.02em] text-[var(--cream)]"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              MADELYNE
            </h1>
            <h1
              className="text-outline text-[clamp(3.2rem,9vw,9rem)] leading-[0.88] font-bold tracking-[-0.02em] mt-1 mb-6"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              ONDISO
            </h1>

            {/* Divider */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-px bg-[var(--gold)] opacity-50" />
              <div className="w-16 h-px bg-[var(--accent)]" />
              <div className="w-10 h-px bg-[var(--gold)] opacity-50" />
            </div>

            {/* Role */}
            <p
              className="text-base md:text-lg text-[var(--accent)] font-semibold tracking-[0.12em] uppercase mb-3"
              style={{ fontFamily: "var(--font-syne)" }}
            >
              Social Media Manager
            </p>

            {/* Bio */}
            <p className="text-sm md:text-base text-[var(--cream-muted)] leading-[1.85] max-w-lg mb-10">
              Digital Marketing & Content Strategist crafting bold brand stories across
              Instagram, TikTok, Facebook & LinkedIn — based in Kenya 🇰🇪
            </p>

            {/* CTA buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <a href="#contact" className="btn-primary">
                Hire Me <span className="text-base">→</span>
              </a>
              <a href="#services" className="btn-outline">
                View Work
              </a>
            </div>
          </div>
        </div>

        {/* ── Stats bar ── */}
        <div className="hero-line opacity-0 border border-[var(--border)] divide-x divide-[var(--border)] flex mb-10">
          {stats.map((stat) => (
            <div key={stat.label} className="flex-1 flex flex-col items-center py-8 px-4 md:px-10">
              <span
                className="text-4xl md:text-5xl font-bold gradient-text"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                {stat.value}
              </span>
              <span className="text-[10px] tracking-[0.2em] uppercase text-[var(--cream-muted)] mt-2 text-center leading-relaxed">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* ── Social links ── */}
        <div className="hero-line opacity-0 flex flex-wrap items-center justify-center gap-8 pt-6 border-t border-[var(--border)]">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              className="text-[10px] tracking-[0.3em] uppercase text-[var(--cream-muted)] hover:text-[var(--accent)] transition-colors duration-300 hover-underline"
            >
              {s.label}
            </a>
          ))}
        </div>

      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="text-[9px] tracking-[0.3em] uppercase text-[var(--cream-muted)]">Scroll</span>
        <svg width="14" height="20" viewBox="0 0 14 20" fill="none">
          <rect x="1" y="1" width="12" height="18" rx="6" stroke="currentColor" strokeWidth="1.2"/>
          <rect x="6" y="5" width="2" height="4" rx="1" fill="currentColor">
            <animate attributeName="y" values="5;9;5" dur="1.5s" repeatCount="indefinite"/>
          </rect>
        </svg>
      </div>
    </section>
  );
}
