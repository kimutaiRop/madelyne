"use client";
import { useEffect, useRef } from "react";

const experiences = [
  {
    company: "Designekta Studios",
    role: "Digital Marketer",
    type: "Part-Time",
    period: "May 2025 – Present",
    industry: "Web Dev & Digital Solutions",
    color: "var(--accent)",
    achievements: [
      "Manage and grow social media pages for a web design & development agency",
      "Create content strategies for websites, branding, UI/UX, and digital solutions",
      "Plan content calendars, captions, and campaign ideas",
      "Research trends, viral formats, and industry-relevant content ideas",
      "Track performance analytics and refine content strategy based on insights",
    ],
  },
  {
    company: "Nuhi Great Travels Ltd",
    role: "Business Coordinator",
    type: "Full-Time",
    period: "September 2025 – Present",
    industry: "Travel & Tourism",
    color: "var(--gold)",
    achievements: [
      "Coordinate daily business operations, sales activities, and client relations",
      "Support marketing campaigns and improve digital visibility",
      "Manage customer communication, inquiries, and bookings",
      "Assist in content planning and brand positioning",
      "Prepare reports and support business growth initiatives",
    ],
  },
  {
    company: "Goldscent Consultants",
    role: "Digital Marketer",
    type: "Current",
    period: "Current",
    industry: "Real Estate",
    color: "#7B6FE8",
    achievements: [
      "Manage social media marketing and online brand presence",
      "Run property marketing campaigns and digital promotions",
      "Handle customer engagement, inquiries, and lead follow-ups",
      "Prepare analytics reports and performance tracking",
      "Support email marketing and affiliate marketing activities",
    ],
  },
  {
    company: "Premium Homes Ltd",
    role: "Marketing Coordinator",
    type: "Full-Time",
    period: "Aug 2023 – Jul 2024",
    industry: "Real Estate",
    color: "#3EC87A",
    achievements: [
      "Coordinated marketing campaigns and property promotions",
      "Managed customer relations and supported sales operations",
      "Assisted in content creation and marketing strategy execution",
    ],
  },
  {
    company: "SME Extreme Connections",
    role: "Sales & Marketing",
    type: "",
    period: "Jan 2023 – Mar 2023",
    industry: "Safaricom Internet",
    color: "var(--cream-muted)",
    achievements: [
      "Conducted sales presentations and customer acquisition",
      "Managed customer inquiries and achieved sales targets",
    ],
  },
];

export default function Experience() {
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
    <section id="experience" ref={sectionRef} className="section-block relative">
      <div className="section-shell">
        {/* Section label */}
        <div className="reveal section-label flex items-center justify-center gap-4">
          <div className="h-px w-8 bg-[var(--accent)] opacity-40 flex-shrink-0" />
          <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--accent)] font-semibold whitespace-nowrap">
            03 / Experience
          </span>
          <div className="h-px w-8 bg-[var(--accent)] opacity-40 flex-shrink-0" />
        </div>

        <div className="space-y-6 md:space-y-8">
            {experiences.map((exp, i) => (
              <div
                key={exp.company}
                className="reveal relative"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <div className="card-hover content-card border border-[var(--border)] bg-[var(--bg-2)] group">
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                      <div>
                        <h3
                          className="text-2xl md:text-3xl font-semibold text-[var(--cream)] leading-tight"
                          style={{ fontFamily: "var(--font-cormorant)" }}
                        >
                          {exp.role}
                        </h3>
                        <div className="flex flex-wrap items-center gap-3 mt-2">
                          <span
                            className="text-sm font-semibold"
                            style={{ color: exp.color }}
                          >
                            {exp.company}
                          </span>
                          {exp.type && (
                            <span className="text-[10px] tracking-[0.15em] uppercase border border-[var(--border)] px-2 py-0.5 text-[var(--cream-muted)]">
                              {exp.type}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="text-left md:text-right">
                        <p
                          className="text-[10px] tracking-[0.15em] uppercase"
                          style={{ color: exp.color }}
                        >
                          {exp.industry}
                        </p>
                      </div>
                    </div>

                    <ul className="space-y-2">
                      {exp.achievements.map((a, j) => (
                        <li key={j} className="flex items-start gap-3 text-sm text-[var(--cream-muted)] leading-relaxed">
                          <span style={{ color: exp.color }} className="mt-1.5 text-[8px]">▶</span>
                          {a}
                        </li>
                      ))}
                    </ul>
                </div>
              </div>
            ))}
        </div>

      </div>
    </section>
  );
}
