"use client";

import { useState } from "react";
import { portfolio, type Certificate } from "@/data/portfolio";

type Tab = "all" | Certificate["category"];

const tabs: { id: Tab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "internship", label: "Internships" },
  { id: "course", label: "Courses" },
  { id: "hackathon", label: "Hackathons" },
];

const categoryLabel: Record<Certificate["category"], string> = {
  internship: "Internship",
  course: "Course",
  hackathon: "Hackathon",
};

export default function CertificateGallery() {
  const [tab, setTab] = useState<Tab>("all");
  const count = (t: Tab) => portfolio.certificates.filter((c) => t === "all" || c.category === t).length;
  const items = portfolio.certificates.filter((c) => tab === "all" || c.category === tab);

  return (
    <div>
      <div role="tablist" aria-label="Filter certificates" className="mb-8 flex flex-wrap gap-2">
        {tabs.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(t.id)}
              className={`rounded-full border px-4 py-1.5 font-mono text-xs uppercase tracking-[0.12em] transition ${
                active
                  ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                  : "border-[var(--line)] text-[var(--muted)] hover:text-[var(--text)]"
              }`}
            >
              {t.label} ({count(t.id)})
            </button>
          );
        })}
      </div>

      <ul className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
        {items.map((c) => (
          <li key={c.file} className="group grid gap-1 py-4 md:grid-cols-12 md:gap-6">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted)] md:col-span-2">
              {categoryLabel[c.category]}
            </p>
            <div className="md:col-span-7">
              <p className="text-[var(--heading)]">{c.title}</p>
              <p className="font-mono text-xs text-[var(--muted)]">{c.issuer}</p>
            </div>
            <a
              href={c.file}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent-strong)] underline-offset-4 hover:underline md:col-span-3 md:justify-self-end"
            >
              View certificate →
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
