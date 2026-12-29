"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import Magnetic from "@/components/Magnetic";
import ParticlePortrait from "@/components/ParticlePortrait";

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setRoleIndex((i) => (i + 1) % portfolio.roles.length), 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="top" className="relative mx-auto grid max-w-6xl gap-12 px-6 pb-20 pt-36 md:grid-cols-12 md:pt-44">
      <div className="md:col-span-7 md:self-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--muted)]"
        >
          {portfolio.eyebrow}
        </motion.p>

        <h1 className="mt-6 whitespace-nowrap font-display text-[clamp(3.5rem,10vw,8.5rem)] font-light leading-[0.9] text-[var(--heading)]">
          {portfolio.heroHeading}
        </h1>

        <div className="mt-8 h-8 overflow-hidden text-xl text-[var(--text)] md:text-2xl" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.p
              key={roleIndex}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
            >
              {portfolio.roles[roleIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text)]/85 md:text-lg">{portfolio.welcome}</p>

        {portfolio.availability && (
          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-4 py-1.5 font-mono text-xs text-[var(--muted)]">
            <span className="h-2 w-2 rounded-full bg-[var(--accent)]" aria-hidden="true" />
            {portfolio.status}
          </p>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Magnetic>
            <a href="#projects" className="inline-block rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-medium text-white transition hover:opacity-90">
              View My Work
            </a>
          </Magnetic>
          <Magnetic>
            <a href={portfolio.resume} download className="inline-block rounded-full border border-[var(--line)] px-6 py-3 text-sm font-medium text-[var(--text)] transition hover:border-[var(--accent)]">
              Download Resume
            </a>
          </Magnetic>
          <Magnetic>
            <a href="#contact" className="inline-block rounded-full border border-[var(--line)] px-6 py-3 text-sm font-medium text-[var(--text)] transition hover:border-[var(--accent)]">
              Contact Me
            </a>
          </Magnetic>
        </div>

        <ul className="mt-8 flex flex-wrap gap-6 font-mono text-xs uppercase tracking-[0.15em] text-[var(--muted)]">
          <li><a href={portfolio.socials.github} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text)]">GitHub</a></li>
          <li><a href={portfolio.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text)]">LinkedIn</a></li>
          <li><a href={portfolio.socials.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text)]">Instagram</a></li>
        </ul>

        <p className="mt-8 font-mono text-xs text-[var(--muted)]">{portfolio.location}</p>
      </div>

      <div className="md:col-span-5">
        <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-t-[999px] border border-[var(--line)] bg-[var(--surface-soft)]">
          <ParticlePortrait src={portfolio.photo} alt="Portrait of Theo A, full-stack developer" />
        </div>
      </div>
    </section>
  );
}
