export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="py-8 border-t"
      style={{ borderColor: "var(--border)", background: "var(--bg-2)" }}
    >
      <div className="section-shell flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span
            className="text-lg font-black tracking-[0.25em] uppercase text-[var(--cream)]"
            style={{ fontFamily: "var(--font-syne)" }}
          >
            MO
          </span>
          <span className="text-xs text-[var(--cream-muted)]">
            © {year} Madelyne Ondiso. All rights reserved.
          </span>
        </div>

        <div className="flex items-center gap-6">
          {["Instagram", "LinkedIn", "TikTok", "Facebook"].map((s) => (
            <a
              key={s}
              href="#"
              className="text-[10px] tracking-[0.2em] uppercase text-[var(--cream-muted)] hover:text-[var(--accent)] transition-colors duration-300"
            >
              {s}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span
            className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]"
            style={{ animation: "pulse-dot 2s ease-in-out infinite" }}
          />
          <span className="text-[10px] tracking-[0.2em] uppercase text-[var(--cream-muted)]">
            Available for hire
          </span>
        </div>
      </div>
    </footer>
  );
}
