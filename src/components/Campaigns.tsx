"use client";
import { useEffect, useRef } from "react";

const campaigns = [
  {
    title: "Cancer Awareness Month Campaign",
    client: "Community & Health Awareness Initiative",
    objective: "Educate audiences, increase awareness, and drive message sharing.",
    channels: ["Instagram", "Facebook", "LinkedIn"],
    outcome: "Improved awareness reach and strengthened community engagement around the cause.",
  },
  {
    title: "Christmas Campaigns",
    client: "Seasonal Brand Promotions",
    objective: "Boost festive season visibility and increase customer actions.",
    channels: ["Instagram", "Facebook", "TikTok"],
    outcome: "Delivered strong holiday traction with higher engagement and campaign responses.",
  },
  {
    title: "Discount Promotion Campaign",
    client: "Sales & Offer Activation",
    objective: "Drive conversions through time-limited promotional offers.",
    channels: ["Facebook", "Instagram", "WhatsApp"],
    outcome: "Increased conversion intent and improved response rate during promotional windows.",
  },
  {
    title: "Product Launch Campaign",
    client: "Web & Digital Solutions Brand",
    objective: "Build awareness and generate launch inquiries.",
    channels: ["Instagram", "Facebook", "LinkedIn"],
    outcome: "Achieved strong launch visibility and a high volume of qualified DMs.",
  },
  {
    title: "Seasonal Travel Promotion",
    client: "Nuhi Great Travels Ltd",
    objective: "Increase bookings during peak season.",
    channels: ["Facebook", "Instagram", "TikTok"],
    outcome: "Boosted booking inquiries and improved campaign CTR over previous cycle.",
  },
  {
    title: "Property Spotlight Series",
    client: "Goldscent Consultants",
    objective: "Showcase listings and drive property leads.",
    channels: ["Facebook", "Instagram"],
    outcome: "Improved lead quality through targeted creatives and faster follow-up.",
  },
  {
    title: "Brand Repositioning Sprint",
    client: "SME Growth Brand",
    objective: "Refresh brand voice and improve engagement quality.",
    channels: ["Instagram", "LinkedIn", "Blog"],
    outcome: "Increased meaningful engagement and stronger audience retention.",
  },
];

export default function Campaigns() {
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
    <section id="campaigns" ref={sectionRef} className="section-block relative" style={{ background: "var(--bg-2)" }}>
      <div className="section-shell">
        <div className="reveal section-label flex items-center justify-center gap-4">
          <div className="h-px w-8 bg-[var(--accent)] opacity-40 flex-shrink-0" />
          <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--accent)] font-semibold whitespace-nowrap">
            04 / Campaigns
          </span>
          <div className="h-px w-8 bg-[var(--accent)] opacity-40 flex-shrink-0" />
        </div>

        <div className="reveal section-intro text-center" style={{ transitionDelay: "0.1s" }}>
          <h2
            className="text-[clamp(2.5rem,5vw,5rem)] leading-[0.95] font-bold tracking-[-0.02em] mb-4"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Campaigns{" "}
            <span className="text-outline">Delivered</span>
          </h2>
          <p className="text-sm text-[var(--cream-muted)] max-w-xl mx-auto leading-relaxed">
            Campaign work executed across social platforms with clear goals, channel fit, and measurable outcomes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {campaigns.map((campaign, i) => (
            <article
              key={campaign.title}
              className="reveal card-hover content-card border border-[var(--border)] bg-[var(--bg)]"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <p className="text-[10px] tracking-[0.2em] uppercase text-[var(--accent)] mb-3">{campaign.client}</p>
              <h3
                className="text-2xl md:text-3xl font-semibold text-[var(--cream)] leading-tight mb-4"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                {campaign.title}
              </h3>
              <p className="text-sm text-[var(--cream-muted)] leading-relaxed mb-4">
                <span className="text-[var(--cream)]">Objective:</span> {campaign.objective}
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                {campaign.channels.map((channel) => (
                  <span
                    key={channel}
                    className="text-[9px] tracking-[0.15em] uppercase px-2 py-1 border border-[var(--border)] text-[var(--cream-muted)]"
                  >
                    {channel}
                  </span>
                ))}
              </div>
              <p className="text-sm text-[var(--cream-muted)] leading-relaxed">
                <span className="text-[var(--cream)]">Outcome:</span> {campaign.outcome}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
