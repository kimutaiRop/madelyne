"use client";
import { useEffect, useRef } from "react";

const highlights = [
  { label: "English", desc: "Fluent" },
  { label: "Kiswahili", desc: "Fluent" },
  { label: "Tools", desc: "Canva, CapCut, Meta Suite" },
  { label: "Location", desc: "Kenya 🇰🇪" },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.15 }
    );
    const reveals = sectionRef.current?.querySelectorAll(".reveal");
    reveals?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="section-block relative">
      <div className="section-shell">
        {/* Section label */}
        <div className="reveal section-label flex items-center justify-center gap-4">
          <div className="h-px w-8 bg-[var(--accent)] opacity-40 flex-shrink-0" />
          <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--accent)] font-semibold whitespace-nowrap">
            01 / About
          </span>
          <div className="h-px w-8 bg-[var(--accent)] opacity-40 flex-shrink-0" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start mx-auto w-full">
          {/* Left */}
          <div>
            <div className="reveal" style={{ transitionDelay: "0.1s" }}>
              <h2
                className="text-[clamp(3rem,7vw,6rem)] leading-[0.9] font-bold tracking-[-0.02em] text-[var(--cream)] mb-2"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                Creative.
              </h2>
              <h2
                className="text-[clamp(3rem,7vw,6rem)] leading-[0.9] font-bold tracking-[-0.02em] text-outline mb-2"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                Strategic.
              </h2>
              <h2
                className="text-[clamp(3rem,7vw,6rem)] leading-[0.9] font-bold tracking-[-0.02em] gradient-text mb-10"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                Results-Driven.
              </h2>
            </div>

            <div className="reveal" style={{ transitionDelay: "0.2s" }}>
              <p className="text-[var(--cream-muted)] leading-[1.9] text-sm md:text-base max-w-xl">
                Creative and results-driven Social Media Manager with hands-on experience in
                <span className="text-[var(--cream)]"> Website Development & Digital Solutions</span> and
                <span className="text-[var(--cream)]"> Travel industries</span>. Skilled in managing digital
                brands, building content strategies, running campaigns, and growing online presence across
                every major platform.
              </p>
              <p className="text-[var(--cream-muted)] leading-[1.9] text-sm md:text-base max-w-xl mt-4">
                With a sharp eye for trends and a passion for storytelling, I transform brand visions into
                <span className="text-[var(--accent)]"> measurable growth</span> — building communities,
                driving engagement, and converting followers into customers.
              </p>
            </div>

            {/* Quick facts */}
            <div className="reveal mt-12 grid grid-cols-2 gap-5" style={{ transitionDelay: "0.3s" }}>
              {highlights.map((h) => (
                <div
                  key={h.label}
                  className="content-card-compact border border-[var(--border)] bg-[var(--bg-2)] rounded-none"
                >
                  <p className="text-[10px] tracking-[0.3em] uppercase text-[var(--cream-muted)] mb-1">
                    {h.label}
                  </p>
                  <p className="text-sm font-semibold text-[var(--cream)]">{h.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right */}
          <div>
            {/* Personal attributes */}
            <div className="reveal space-y-6" style={{ transitionDelay: "0.2s" }}>
              <h3
                className="text-xl md:text-2xl font-semibold text-[var(--cream)] tracking-tight mb-8"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                Personal Attributes
              </h3>
              {[
                { icon: "✦", text: "Highly creative and detail-oriented" },
                { icon: "✦", text: "Fast learner and strong multitasker" },
                { icon: "✦", text: "Excellent English communication skills" },
                { icon: "✦", text: "Trend-aware and strategy-driven" },
                { icon: "✦", text: "Strong research and analytical skills" },
              ].map((attr, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 py-4 border-b border-[var(--border)] group"
                >
                  <span className="text-[var(--accent)] text-xs mt-0.5 group-hover:scale-125 transition-transform duration-200">
                    {attr.icon}
                  </span>
                  <span className="text-sm text-[var(--cream-muted)] group-hover:text-[var(--cream)] transition-colors duration-300 leading-relaxed">
                    {attr.text}
                  </span>
                </div>
              ))}
            </div>

            {/* Contact info */}
            <div className="reveal mt-12 content-card border border-[var(--border)] bg-[var(--bg-2)]" style={{ transitionDelay: "0.3s" }}>
              <p className="text-[10px] tracking-[0.3em] uppercase text-[var(--cream-muted)] mb-4">
                Get in Touch
              </p>
              <div className="space-y-3">
                <a
                  href="mailto:madelyneondiso95@gmail.com"
                  className="flex items-center gap-3 text-sm text-[var(--cream)] hover:text-[var(--accent)] transition-colors duration-300"
                >
                  <span className="text-[var(--accent)] text-base">@</span>
                  madelyneondiso95@gmail.com
                </a>
                <a
                  href="tel:+254758458035"
                  className="flex items-center gap-3 text-sm text-[var(--cream)] hover:text-[var(--accent)] transition-colors duration-300"
                >
                  <span className="text-[var(--accent)] text-base">☎</span>
                  +254 758 458 035
                </a>
                <a
                  href="tel:+254102421348"
                  className="flex items-center gap-3 text-sm text-[var(--cream)] hover:text-[var(--accent)] transition-colors duration-300"
                >
                  <span className="text-[var(--accent)] text-base">☎</span>
                  +254 102 421 348
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
