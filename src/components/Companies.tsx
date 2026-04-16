"use client";
import { useEffect, useRef } from "react";

const companies = [
  {
    name: "Designekta Studios",
    role: "Digital Marketer",
    industry: "Digital Marketing & Digital Solutions",
  },
  {
    name: "Nuhi Great Travels Ltd",
    role: "Business Coordinator",
    industry: "Travel & Tourism",
  },
  {
    name: "Goldscent Consultants",
    role: "Digital Marketer",
    industry: "Real Estate",
  },
  {
    name: "Premium Homes Ltd",
    role: "Marketing Coordinator",
    industry: "Real Estate",
  },
  {
    name: "Dennzy Arts",
    role: "Digital Marketer",
    industry: "Creative & Media",
  },
  {
    name: "Movie Recaps",
    role: "Content Strategist",
    industry: "Entertainment Media",
  },
  {
    name: "Velinex Labs",
    role: "Digital Marketing Support",
    industry: "Tech & Innovation",
  },
  {
    name: "Viva Mind Solutions",
    role: "Digital Marketing Support",
    industry: "Business Solutions",
  },
  {
    name: "St James Memorial Hospital",
    role: "Digital Marketing Support",
    industry: "Healthcare",
  },
  {
    name: "Appex Engeneering",
    role: "Digital Marketing Support",
    industry: "Engineering",
  },
  {
    name: "Creation Office Fitout",
    role: "Digital Marketing Support",
    industry: "Interior & Fit-Out",
  },
  {
    name: "Royal Tech",
    role: "Digital Marketing Support",
    industry: "Technology",
  },
  {
    name: "Guru Digiral",
    role: "Digital Marketing Support",
    industry: "Digital Agency",
  },
];

export default function Companies() {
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
    <section id="companies" ref={sectionRef} className="section-block relative" style={{ background: "var(--bg-2)" }}>
      <div className="section-shell">
        <div className="reveal section-label flex items-center justify-center gap-4">
          <div className="h-px w-8 bg-[var(--accent)] opacity-40 flex-shrink-0" />
          <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--accent)] font-semibold whitespace-nowrap">
            Companies
          </span>
          <div className="h-px w-8 bg-[var(--accent)] opacity-40 flex-shrink-0" />
        </div>

        <div className="reveal section-intro text-center" style={{ transitionDelay: "0.1s" }}>
          <h2
            className="text-[clamp(2.5rem,5vw,5rem)] leading-[0.95] font-bold tracking-[-0.02em] mb-4"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Companies I&apos;ve{" "}
            <span className="gradient-text">Worked With</span>
          </h2>
          <p className="text-sm text-[var(--cream-muted)] max-w-2xl mx-auto leading-relaxed">
            Brands and organizations where I have delivered strategy, content, and measurable digital marketing outcomes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
          {companies.map((company, i) => (
            <article
              key={company.name}
              className="reveal card-hover content-card border border-[var(--border)] bg-[var(--bg)]"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <p className="text-[10px] tracking-[0.2em] uppercase text-[var(--cream-muted)] mb-2">
                {company.industry}
              </p>
              <h3
                className="text-2xl md:text-3xl font-semibold text-[var(--cream)] leading-tight mb-3"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                {company.name}
              </h3>
              <p className="text-sm text-[var(--accent)] tracking-[0.08em] uppercase">{company.role}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
