const items = [
  "Social Media Strategy",
  "Content Planning",
  "Instagram Growth",
  "TikTok Marketing",
  "Brand Positioning",
  "Copywriting",
  "Analytics & Reporting",
  "Campaign Creation",
  "Community Management",
  "Lead Generation",
  "Canva Design",
  "Facebook Ads",
  "LinkedIn Marketing",
  "Trend Research",
];

export default function MarqueeBanner() {
  const doubled = [...items, ...items];

  return (
    <div
      className="relative py-4 overflow-hidden border-y border-[var(--border)]"
      style={{ background: "var(--bg-2)" }}
    >
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
           style={{ background: "linear-gradient(to right, var(--bg-2), transparent)" }} />
      <div className="absolute right-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
           style={{ background: "linear-gradient(to left, var(--bg-2), transparent)" }} />

      <div className="flex whitespace-nowrap marquee-track" style={{ width: "max-content" }}>
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-4 px-6">
            <span
              className="text-xs tracking-[0.25em] uppercase font-semibold"
              style={{
                color: i % 4 === 0 ? "var(--accent)" : "var(--cream-muted)",
                fontFamily: "var(--font-syne)",
              }}
            >
              {item}
            </span>
            <span className="text-[var(--accent)] opacity-50">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
