"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import contentOverviewScreenshot from "../../WhatsApp Image 2026-04-15 at 17.40.00.jpeg";
import performanceScreenshot from "../../WhatsApp Image 2026-04-15 at 17.40.40.jpeg";

const metrics = [
  { label: "Total Reach", value: "1.2M+", note: "Across campaigns and organic content" },
  { label: "Avg. Engagement Lift", value: "+68%", note: "From strategy and content optimization" },
  { label: "Lead Growth", value: "+42%", note: "Qualified inquiries from social channels" },
  { label: "Conversion Rate", value: "5.1%", note: "From social traffic to customer action" },
];

const wins = [
  "Grew brand visibility consistently through cross-platform content planning.",
  "Improved posting consistency and performance using calendar-led execution.",
  "Increased audience interaction with trend-aware, high-retention creative.",
  "Turned analytics reports into clear monthly strategy adjustments.",
];

const analyticsProof = [
  {
    title: "Content Overview Snapshot",
    period: "18 Mar - 14 Apr",
    stat: "121.5K views, 89.4K viewers",
    image: contentOverviewScreenshot,
  },
  {
    title: "Performance Dashboard Snapshot",
    period: "18 Mar - 14 Apr",
    stat: "2.3K interactions, 1.3K follows, 4.2K visits",
    image: performanceScreenshot,
  },
];

export default function AchievementsAnalytics() {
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
    <section id="analytics" ref={sectionRef} className="section-block relative">
      <div className="section-shell">
        <div className="reveal section-label flex items-center justify-center gap-4">
          <div className="h-px w-8 bg-[var(--accent)] opacity-40 flex-shrink-0" />
          <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--accent)] font-semibold whitespace-nowrap">
            03 / Analytics
          </span>
          <div className="h-px w-8 bg-[var(--accent)] opacity-40 flex-shrink-0" />
        </div>

        <div className="reveal section-intro text-center" style={{ transitionDelay: "0.1s" }}>
          <h2
            className="text-[clamp(2.5rem,5vw,5rem)] leading-[0.95] font-bold tracking-[-0.02em] mb-4"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Results in{" "}
            <span className="gradient-text">Numbers</span>
          </h2>
          <p className="text-sm text-[var(--cream-muted)] max-w-xl mx-auto leading-relaxed">
            A snapshot of the performance impact delivered through strategy, content, and execution.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 mb-16">
          {metrics.map((metric, i) => (
            <div
              key={metric.label}
              className="reveal card-hover content-card-compact border border-[var(--border)] bg-[var(--bg-2)]"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <p className="text-[10px] tracking-[0.2em] uppercase text-[var(--cream-muted)] mb-3">
                {metric.label}
              </p>
              <p
                className="text-3xl md:text-4xl font-semibold gradient-text mb-3"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                {metric.value}
              </p>
              <p className="text-xs text-[var(--cream-muted)] leading-relaxed">{metric.note}</p>
            </div>
          ))}
        </div>

        <div
          className="reveal content-card border border-[var(--border)] bg-[var(--bg-2)]"
          style={{ transitionDelay: "0.25s" }}
        >
          <p className="text-[10px] tracking-[0.3em] uppercase text-[var(--accent)] mb-5">
            Key Achievements
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {wins.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-[var(--cream-muted)] leading-relaxed">
                <span className="text-[var(--accent)] mt-1 text-[8px]">▶</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="reveal mt-10 md:mt-12" style={{ transitionDelay: "0.35s" }}>
          <p className="text-[10px] tracking-[0.3em] uppercase text-[var(--accent)] mb-5">
            Analytics Proof
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            {analyticsProof.map((proof) => (
              <article
                key={proof.title}
                className="card-hover border border-[var(--border)] bg-[var(--bg-2)] overflow-hidden"
              >
                <div className="relative aspect-[16/10]">
                  <Image
                    src={proof.image}
                    alt={`${proof.title} showing ${proof.stat}`}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                  />
                </div>
                <div className="content-card-compact border-t border-[var(--border)]">
                  <p className="text-[10px] tracking-[0.25em] uppercase text-[var(--cream-muted)] mb-2">
                    {proof.period}
                  </p>
                  <h3
                    className="text-xl md:text-2xl font-semibold text-[var(--cream)] leading-tight mb-2"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    {proof.title}
                  </h3>
                  <p className="text-sm text-[var(--cream-muted)] leading-relaxed">{proof.stat}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
