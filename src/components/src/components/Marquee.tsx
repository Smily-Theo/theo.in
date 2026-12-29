import { portfolio } from "@/data/portfolio";

export default function Marquee() {
  const items = [...portfolio.marquee, ...portfolio.marquee];
  return (
    <div className="group overflow-hidden border-y border-[var(--line)] py-5" aria-label="Technologies">
      <div className="flex w-max animate-marquee gap-12 group-hover:[animation-play-state:paused]">
        {items.map((item, i) => (
          <span key={i} className="font-display text-2xl font-light whitespace-nowrap text-[var(--muted)]">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
