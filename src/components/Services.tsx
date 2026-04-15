"use client";
import { useEffect, useRef } from "react";

const services = [
  {
    number: "01",
    title: "Social Media Management",
    description:
      "Full-service management of your brand's Instagram, TikTok, Facebook, and LinkedIn. From content creation to community engagement — all handled.",
    tags: ["Content Calendar", "Daily Posting", "Community Mgmt", "Analytics"],
    color: "var(--accent)",
  },
  {
    number: "02",
    title: "Content Strategy & Planning",
    description:
      "Data-driven content strategies built around your brand goals. Trend research, competitor analysis, and editorial calendars that convert.",
    tags: ["Strategy", "Calendars", "Trend Research", "Competitor Analysis"],
    color: "var(--gold)",
  },
  {
    number: "03",
    title: "Campaign Creation & Management",
    description:
      "End-to-end campaign ideation, creation, and execution. Promotional launches, seasonal campaigns, and product showcases that perform.",
    tags: ["Campaign Design", "Paid Ads", "Launches", "Reporting"],
    color: "#7B6FE8",
  },
  {
    number: "04",
    title: "Copywriting & Captions",
    description:
      "Persuasive, on-brand copy that speaks to your audience. From punchy captions to long-form brand messaging in flawless English.",
    tags: ["Captions", "Ad Copy", "Brand Voice", "CTAs"],
    color: "#3EC87A",
  },
  {
    number: "05",
    title: "Brand Positioning & Growth",
    description:
      "Strategic brand audits and growth plans. Account setup, optimization, profile revamps, and positioning for maximum visibility.",
    tags: ["Brand Audit", "Account Setup", "Profile Optimization", "Growth Strategy"],
    color: "#FF6BA8",
  },
  {
    number: "06",
    title: "Analytics & Performance Reports",
    description:
      "Monthly performance reports with actionable insights. Track what works, understand your audience, and refine strategy based on real data.",
    tags: ["Monthly Reports", "Insights", "KPI Tracking", "Strategy Refinement"],
    color: "#00C9A7",
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.1 }
    );
    const reveals = sectionRef.current?.querySelectorAll(".reveal");
    reveals?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="section-block relative"
      style={{ background: "var(--bg-2)" }}
    >
      <div className="section-shell">
        {/* Section label */}
        <div className="reveal section-label flex items-center justify-center gap-4">
          <div className="h-px w-8 bg-[var(--accent)] opacity-40 flex-shrink-0" />
          <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--accent)] font-semibold whitespace-nowrap">
            05 / Services
          </span>
          <div className="h-px w-8 bg-[var(--accent)] opacity-40 flex-shrink-0" />
        </div>

        <div className="reveal section-intro text-center" style={{ transitionDelay: "0.1s" }}>
          <h2
            className="text-[clamp(2.5rem,5vw,5rem)] leading-[0.95] font-bold tracking-[-0.02em] mb-4"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            What I{" "}
            <span className="gradient-text">Offer</span>
          </h2>
          <p className="text-sm text-[var(--cream-muted)] max-w-sm mx-auto leading-relaxed">
            Comprehensive digital marketing services tailored for brands ready to grow their online presence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[var(--border)]">
          {services.map((service, i) => (
            <div
              key={service.number}
              className="reveal card-hover content-card border-b border-r border-[var(--border)] relative overflow-hidden group"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              {/* Hover accent */}
              <div
                className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-500"
                style={{ background: service.color }}
              />

              <div className="flex items-start justify-between mb-6">
                <span
                  className="text-4xl md:text-5xl font-bold opacity-15"
                  style={{
                    fontFamily: "var(--font-cormorant)",
                    color: service.color,
                  }}
                >
                  {service.number}
                </span>
                <div
                  className="w-8 h-8 flex items-center justify-center border opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ borderColor: service.color, color: service.color }}
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 10L10 2M10 2H4M10 2v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>

              <h3
                className="text-xl md:text-2xl font-semibold text-[var(--cream)] mb-3 leading-tight"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                {service.title}
              </h3>
              <p className="text-sm text-[var(--cream-muted)] leading-relaxed mb-6">
                {service.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[9px] tracking-[0.15em] uppercase px-2 py-1 border"
                    style={{
                      borderColor: "rgba(255,255,255,0.06)",
                      color: "var(--cream-muted)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="reveal mt-24 text-center" style={{ transitionDelay: "0.4s" }}>
          <p className="text-sm text-[var(--cream-muted)] mb-6">
            Ready to elevate your brand&apos;s digital presence?
          </p>
          <a href="#contact" className="btn-primary inline-flex">
            Start a Conversation <span className="text-base">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
