"use client";

import { useEffect, useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";
import { portfolio } from "@/data/portfolio";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#achievements", label: "Achievements" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-[var(--bg)]/90 backdrop-blur-sm" : ""
      }`}
    >
      <div
        className="absolute bottom-0 left-0 h-[2px] bg-[var(--accent)]"
        style={{ width: `${progress * 100}%` }}
        aria-hidden="true"
      />
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <a href="#top" className="font-display text-xl font-light text-[var(--heading)]">
          {portfolio.shortName}
        </a>

        <ul className="hidden items-center gap-6 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--muted)] transition hover:text-[var(--text)]">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={portfolio.resume}
            download
            className="hidden rounded-full border border-[var(--line)] px-4 py-2 font-mono text-xs uppercase tracking-[0.15em] text-[var(--text)] transition hover:border-[var(--accent)] sm:inline-block"
          >
            Resume
          </a>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Toggle menu"
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 lg:hidden"
          >
            <span className={`h-px w-5 bg-[var(--text)] transition ${open ? "translate-y-[3px] rotate-45" : ""}`} />
            <span className={`h-px w-5 bg-[var(--text)] transition ${open ? "-translate-y-[3px] -rotate-45" : ""}`} />
          </button>
        </div>
      </nav>

      {open && (
        <ul id="mobile-menu" className="border-t border-[var(--line)] bg-[var(--bg)] px-6 py-4 lg:hidden">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-3 font-display text-2xl font-light text-[var(--heading)]"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href={portfolio.resume} download className="block py-3 font-mono text-xs uppercase tracking-[0.15em] text-[var(--muted)]">
              Download resume
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
