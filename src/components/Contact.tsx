"use client";
import { useEffect, useRef } from "react";

const contactInfo = [
  {
    label: "Email",
    value: "madelyneondiso95@gmail.com",
    href: "mailto:madelyneondiso95@gmail.com",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="1.5" y="3.5" width="15" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
        <path d="M1.5 6l7.5 5 7.5-5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    label: "Phone",
    value: "+254 758 458 035",
    href: "tel:+254758458035",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M3.5 2.5h3l1.5 4-2 1.5a10.5 10.5 0 004.5 4.5l1.5-2 4 1.5v3c0 .83-.67 1.5-1.5 1.5C6.5 16.5 1.5 11.5 1.5 4 1.5 3.17 2.17 2.5 3.5 2.5z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    label: "Phone 2",
    value: "+254 102 421 348",
    href: "tel:+254102421348",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M3.5 2.5h3l1.5 4-2 1.5a10.5 10.5 0 004.5 4.5l1.5-2 4 1.5v3c0 .83-.67 1.5-1.5 1.5C6.5 16.5 1.5 11.5 1.5 4 1.5 3.17 2.17 2.5 3.5 2.5z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    label: "Location",
    value: "Kenya 🇰🇪",
    href: "#",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M9 1.5C6.5 1.5 4.5 3.5 4.5 6c0 3.75 4.5 10.5 4.5 10.5S13.5 9.75 13.5 6c0-2.5-2-4.5-4.5-4.5z" stroke="currentColor" strokeWidth="1.2"/>
        <circle cx="9" cy="6" r="1.5" stroke="currentColor" strokeWidth="1.2"/>
      </svg>
    ),
  },
];

const socialLinks = [
  { label: "Instagram", handle: "@madelyne.ke", href: "#" },
  { label: "LinkedIn", handle: "Madelyne Ondiso", href: "#" },
  { label: "TikTok", handle: "@madelyne.ondiso", href: "#" },
  { label: "Facebook", handle: "Madelyne Ondiso", href: "#" },
];

export default function Contact() {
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
      id="contact"
      ref={sectionRef}
      className="section-block relative overflow-hidden"
    >
      {/* Background accent */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] pointer-events-none"
        style={{
          background: "radial-gradient(circle at right top, rgba(255,77,28,0.05) 0%, transparent 70%)",
        }}
      />

      <div className="section-shell">
        {/* Section label */}
        <div className="reveal section-label flex items-center justify-center gap-4">
          <div className="h-px w-8 bg-[var(--accent)] opacity-40 flex-shrink-0" />
          <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--accent)] font-semibold whitespace-nowrap">
            06 / Contact
          </span>
          <div className="h-px w-8 bg-[var(--accent)] opacity-40 flex-shrink-0" />
        </div>

        {/* Big CTA */}
        <div className="reveal section-intro text-center" style={{ transitionDelay: "0.1s" }}>
          <h2
            className="text-[clamp(3rem,8vw,9rem)] leading-[0.88] font-bold tracking-[-0.02em]"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Let&apos;s{" "}
            <span className="gradient-text">Work</span>
          </h2>
          <h2
            className="text-[clamp(3rem,8vw,9rem)] leading-[0.88] font-bold tracking-[-0.02em] text-outline"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Together.
          </h2>
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Left: Info */}
          <div className="reveal" style={{ transitionDelay: "0.2s" }}>
            <p className="text-sm text-[var(--cream-muted)] leading-relaxed mb-10 max-w-md">
              Whether you need a social media strategy, content creation, or a full brand overhaul —
              I&apos;m ready to bring your vision to life. Let&apos;s connect.
            </p>

            {/* Contact details */}
            <div className="space-y-5 mb-12">
              {contactInfo.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  className="flex items-center gap-4 group"
                >
                  <div
                    className="w-10 h-10 flex items-center justify-center border border-[var(--border)] text-[var(--cream-muted)] group-hover:border-[var(--accent)] group-hover:text-[var(--accent)] transition-all duration-300"
                  >
                    {c.icon}
                  </div>
                  <div>
                    <p className="text-[9px] tracking-[0.25em] uppercase text-[var(--cream-muted)] mb-0.5">
                      {c.label}
                    </p>
                    <p className="text-sm text-[var(--cream)] group-hover:text-[var(--accent)] transition-colors duration-300">
                      {c.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            {/* Social links */}
            <div className="border-t border-[var(--border)] pt-8">
              <p className="text-[10px] tracking-[0.3em] uppercase text-[var(--cream-muted)] mb-5">
                Find Me Online
              </p>
              <div className="grid grid-cols-2 gap-4">
                {socialLinks.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    className="group flex flex-col content-card-compact border border-[var(--border)] hover:border-[var(--accent)] transition-all duration-300 bg-[var(--bg-2)] hover:bg-[var(--bg-3)]"
                  >
                    <span className="text-[9px] tracking-[0.2em] uppercase text-[var(--cream-muted)] group-hover:text-[var(--accent)] transition-colors duration-300 mb-1">
                      {s.label}
                    </span>
                    <span className="text-xs text-[var(--cream)] font-medium">
                      {s.handle}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
