import Reveal from "@/components/Reveal";
import ProjectImage from "@/components/ProjectImage";
import Magnetic from "@/components/Magnetic";
import CertificateGallery from "@/components/CertificateGallery";
import { portfolio, type Project } from "@/data/portfolio";

function SectionHeader({ num, label }: { num: string; label: string }) {
  return (
    <div className="mb-12 border-t border-[var(--line)] pt-6">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
        {num} — {label}
      </p>
    </div>
  );
}

function Arrow() {
  return (
    <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1">
      →
    </span>
  );
}

function CertLink({ href }: { href?: string }) {
  if (!href) return null;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent-strong)] underline-offset-4 hover:underline">
      View certificate →
    </a>
  );
}

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <Reveal>
        <SectionHeader num="01" label="ABOUT" />
      </Reveal>
      <div className="grid gap-12 md:grid-cols-12">
        <div className="space-y-6 text-lg leading-relaxed text-[var(--text)]/90 md:col-span-7">
          {portfolio.about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <p>{p}</p>
            </Reveal>
          ))}
        </div>
        <dl className="space-y-5 border-l border-[var(--line)] pl-6 md:col-span-4 md:col-start-9">
          {portfolio.about.facts.map((f) => (
            <div key={f.label}>
              <dt className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--muted)]">{f.label}</dt>
              <dd className="mt-1 text-[var(--text)]">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <Reveal>
        <SectionHeader num="02" label="SKILLS" />
      </Reveal>
      <div className="grid gap-10 md:grid-cols-2">
        {portfolio.skills.map((group, i) => (
          <Reveal key={group.group} delay={i * 0.05}>
            <h3 className="font-display text-2xl font-light text-[var(--heading)]">{group.group}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item} className="rounded-full border border-[var(--line)] bg-[var(--surface-soft)] px-4 py-1.5 font-mono text-xs text-[var(--text)]">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function FeaturedCard({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal delay={index * 0.05} className="group">
      <article className="grid gap-6 md:grid-cols-2 md:items-center">
        <ProjectImage src={project.image} alt={project.title} />
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--muted)]">Featured — 0{index + 1}</p>
          <h3 className="mt-3 font-display text-4xl font-light text-[var(--heading)]">{project.title}</h3>
          {project.outcome && <p className="mt-3 font-mono text-xs text-[var(--accent-strong)]">{project.outcome}</p>}
          <p className="mt-4 leading-relaxed text-[var(--text)]/85">{project.description}</p>
          <ul className="mt-4 flex flex-wrap gap-3">
            {project.tech.map((t) => (
              <li key={t} className="font-mono text-xs text-[var(--muted)]">{t}</li>
            ))}
          </ul>
          {project.note && <p className="mt-3 text-xs italic text-[var(--muted)]">{project.note}</p>}
          <div className="mt-6 flex flex-wrap gap-3">
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90">
                Live Demo <Arrow />
              </a>
            )}
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="rounded-full border border-[var(--line)] px-5 py-2.5 text-sm font-medium text-[var(--text)] transition hover:border-[var(--accent)]">
                Source <Arrow />
              </a>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Work() {
  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <Reveal>
        <SectionHeader num="03" label="SELECTED WORK" />
      </Reveal>

      <div className="space-y-24">
        {portfolio.featured.map((p, i) => (
          <FeaturedCard key={p.title} project={p} index={i} />
        ))}
      </div>

      <h3 className="mb-8 mt-24 font-mono text-xs uppercase tracking-[0.2em] text-[var(--muted)]">Additional projects</h3>
      <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
        {portfolio.projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.05} className="group">
            <article>
              <ProjectImage src={p.image} alt={p.title} />
              <h4 className="mt-5 font-display text-2xl font-light text-[var(--heading)]">{p.title}</h4>
              <p className="mt-2 text-[var(--text)]/85">{p.description}</p>
              <ul className="mt-3 flex flex-wrap gap-3">
                {p.tech.map((t) => (
                  <li key={t} className="font-mono text-xs text-[var(--muted)]">{t}</li>
                ))}
              </ul>
              <div className="mt-4 flex gap-5 text-sm">
                {p.live && (
                  <a href={p.live} target="_blank" rel="noopener noreferrer" className="text-[var(--accent-strong)] underline-offset-4 hover:underline">
                    Live Demo <Arrow />
                  </a>
                )}
                {p.github && (
                  <a href={p.github} target="_blank" rel="noopener noreferrer" className="text-[var(--accent-strong)] underline-offset-4 hover:underline">
                    GitHub <Arrow />
                  </a>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <Reveal>
        <SectionHeader num="04" label="EXPERIENCE" />
      </Reveal>
      <ol className="border-l border-[var(--line)]">
        {portfolio.experience.map((e, i) => (
          <Reveal key={`${e.role}-${e.org}`} delay={i * 0.05}>
            <li className="relative pb-12 pl-8 last:pb-0">
              <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
              <p className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--muted)]">{e.period ?? ""}</p>
              <h3 className="mt-2 font-display text-2xl font-light text-[var(--heading)]">
                {e.role} <span className="text-[var(--muted)]">— {e.org}</span>
              </h3>
              {e.description && <p className="mt-3 max-w-2xl leading-relaxed text-[var(--text)]/85">{e.description}</p>}
              {e.file && <div className="mt-3"><CertLink href={e.file} /></div>}
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

export function Achievements() {
  return (
    <section id="achievements" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <Reveal>
        <SectionHeader num="05" label="ACHIEVEMENTS" />
      </Reveal>
      <ul className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
        {portfolio.achievements.map((a, i) => (
          <Reveal key={a.title} delay={i * 0.05}>
            <li className="grid gap-2 py-6 md:grid-cols-12 md:gap-8">
              <p className="font-mono text-xs text-[var(--muted)] md:col-span-1">0{i + 1}</p>
              <h3 className="font-display text-xl font-light text-[var(--heading)] md:col-span-5">{a.title}</h3>
              <div className="md:col-span-6">
                <p className="text-[var(--text)]/85">{a.result}</p>
                {a.file && <div className="mt-2"><CertLink href={a.file} /></div>}
              </div>
            </li>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

export function Certifications() {
  return (
    <section id="certifications" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <Reveal>
        <SectionHeader num="06" label="CERTIFICATIONS" />
      </Reveal>
      <div className="grid gap-6 md:grid-cols-2">
        {portfolio.certifications.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.05}>
            <div className="h-full rounded-sm border border-[var(--line)] bg-[var(--surface-soft)] p-6">
              <h3 className="font-display text-xl font-light text-[var(--heading)]">{c.title}</h3>
              <p className="mt-2 font-mono text-xs text-[var(--muted)]">{c.issuer}</p>
              {c.file && <div className="mt-4"><CertLink href={c.file} /></div>}
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <h3 className="mb-8 mt-20 font-mono text-xs uppercase tracking-[0.2em] text-[var(--muted)]">All certificates</h3>
        <CertificateGallery />
      </Reveal>
    </section>
  );
}

export function InviteKart() {
  const k = portfolio.invitekart;
  return (
    <section id="invitekart" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <Reveal>
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[var(--muted)]">07 — BUILDING SOMETHING</p>
        <p className="mb-10 font-mono text-xs uppercase tracking-[0.15em] text-[var(--accent-strong)]">Independent Venture</p>
        <h2 className="font-display text-5xl font-light text-[var(--heading)] md:text-7xl">{k.heading}</h2>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[var(--text)]/90">{k.body}</p>
        <ul className="mt-8 flex flex-wrap gap-2">
          {k.chips.map((c) => (
            <li key={c} className="rounded-full border border-[var(--line)] px-4 py-1.5 font-mono text-xs text-[var(--text)]">
              {c}
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <Magnetic>
            <a
              href={k.link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-[var(--accent)] px-6 py-3 text-sm font-medium text-[var(--text)] transition hover:bg-[var(--accent)] hover:text-white"
            >
              {k.link.label} <Arrow />
            </a>
          </Magnetic>
        </div>
      </Reveal>
    </section>
  );
}

export function Contact() {
  const c = portfolio.contact;
  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <Reveal>
        <SectionHeader num="08" label="CONTACT" />
        <h2 className="font-display text-5xl font-light text-[var(--heading)] md:text-7xl">{c.heading}</h2>
        <p className="mt-6 max-w-xl text-lg text-[var(--text)]/85">{c.body}</p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Magnetic>
            <a href={`mailto:${portfolio.email}`} className="inline-block rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-medium text-white transition hover:opacity-90">
              {portfolio.email}
            </a>
          </Magnetic>
          <Magnetic>
            <a href={portfolio.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-block rounded-full border border-[var(--line)] px-6 py-3 text-sm font-medium text-[var(--text)] transition hover:border-[var(--accent)]">
              WhatsApp
            </a>
          </Magnetic>
        </div>
        <ul className="mt-10 flex flex-wrap gap-6 font-mono text-xs uppercase tracking-[0.15em] text-[var(--muted)]">
          <li><a href={portfolio.socials.github} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text)]">GitHub</a></li>
          <li><a href={portfolio.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text)]">LinkedIn</a></li>
          <li><a href={portfolio.socials.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text)]">Instagram</a></li>
        </ul>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-[var(--line)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 font-mono text-xs text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 {portfolio.name}</p>
        <a href="#top" className="uppercase tracking-[0.15em] hover:text-[var(--text)]">Back to top ↑</a>
        <p>Built with Next.js</p>
      </div>
    </footer>
  );
}
