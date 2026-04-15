"use client";
import { useEffect, useRef } from "react";

const skillGroups = [
  {
    category: "Strategy & Planning",
    color: "var(--accent)",
    skills: [
      { name: "Social Media Strategy", level: 95 },
      { name: "Content Planning & Calendars", level: 92 },
      { name: "Campaign Creation", level: 88 },
      { name: "Brand Positioning", level: 85 },
    ],
  },
  {
    category: "Platforms & Channels",
    color: "var(--gold)",
    skills: [
      { name: "Instagram & Facebook", level: 96 },
      { name: "TikTok Marketing", level: 90 },
      { name: "Blogging", level: 85 },
      { name: "LinkedIn Growth", level: 82 },
      { name: "Page Setup & Optimization", level: 94 },
    ],
  },
  {
    category: "Content & Creative",
    color: "#7B6FE8",
    skills: [
      { name: "Copywriting (English)", level: 97 },
      { name: "Canva & Visual Design", level: 88 },
      { name: "CapCut Video Editing", level: 80 },
      { name: "Trend Research", level: 93 },
    ],
  },
  {
    category: "Analytics & Growth",
    color: "#3EC87A",
    skills: [
      { name: "Analytics & Insights", level: 85 },
      { name: "Community Management", level: 91 },
      { name: "Lead Generation", level: 83 },
      { name: "Competitor Analysis", level: 87 },
    ],
  },
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            // Animate bars inside this element
            const bars = entry.target.querySelectorAll(".skill-bar-inner[data-level]");
            bars.forEach((bar) => {
              const el = bar as HTMLElement;
              el.style.width = el.dataset.level + "%";
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    const reveals = sectionRef.current?.querySelectorAll(".reveal");
    reveals?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="section-block relative" style={{ background: "var(--bg-2)" }}>
      <div className="section-shell">
        {/* Section label */}
        <div className="reveal section-label flex items-center justify-center gap-4">
          <div className="h-px w-8 bg-[var(--accent)] opacity-40 flex-shrink-0" />
          <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--accent)] font-semibold whitespace-nowrap">
            02 / Skills
          </span>
          <div className="h-px w-8 bg-[var(--accent)] opacity-40 flex-shrink-0" />
        </div>

        <div className="reveal section-intro text-center" style={{ transitionDelay: "0.1s" }}>
          <h2
            className="text-[clamp(2.5rem,5vw,5rem)] leading-[0.95] font-bold tracking-[-0.02em]"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Core{" "}
            <span className="gradient-text">Expertise</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {skillGroups.map((group, gi) => (
            <div
              key={group.category}
              className="reveal card-hover content-card border border-[var(--border)] bg-[var(--bg)]"
              style={{ transitionDelay: `${gi * 0.1}s` }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ background: group.color }}
                />
                <h3
                  className="text-sm tracking-[0.2em] uppercase font-semibold text-[var(--cream-muted)]"
                >
                  {group.category}
                </h3>
              </div>
              <div className="space-y-7">
                {group.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-[var(--cream)]">{skill.name}</span>
                      <span
                        className="text-xs font-mono"
                        style={{ color: group.color }}
                      >
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-px bg-[var(--border)] relative overflow-hidden">
                      <div
                        className="skill-bar-inner h-full absolute left-0 top-0"
                        data-level={skill.level}
                        style={{ background: group.color, width: "0%" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tags cloud */}
        <div className="reveal mt-24 pt-16 border-t border-[var(--border)]" style={{ transitionDelay: "0.3s" }}>
          <p className="text-[10px] tracking-[0.3em] uppercase text-[var(--cream-muted)] mb-6">
            All Skills
          </p>
          <div className="flex flex-wrap gap-3">
            {[
              "Instagram", "TikTok", "Facebook", "LinkedIn", "Canva", "CapCut",
              "Content Strategy", "Copywriting", "Analytics", "Community Management",
              "Lead Generation", "Brand Positioning", "Trend Research", "Campaign Management",
              "Page Optimization", "Scheduling", "Reporting", "Competitor Analysis",
              "Digital Marketing", "Email Marketing", "Affiliate Marketing",
            ].map((tag) => (
              <span
                key={tag}
                className="px-4 py-2 text-xs tracking-[0.15em] uppercase border border-[var(--border)] text-[var(--cream-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all duration-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
