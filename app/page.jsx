import {
  ArrowUpRight,
  Award,
  Briefcase,
  Code2,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  Mail,
  MapPin,
  Terminal,
} from "lucide-react";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { Navbar } from "@/components/Navbar";
import { Reveal } from "@/components/Reveal";
import {
  GitHubIcon,
  LeetCodeIcon,
  LinkedInIcon,
} from "@/components/SocialIcons";
import { SpotlightCard } from "@/components/SpotlightCard";
import {
  ACHIEVEMENTS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from "@/lib/portfolio-data";

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      {/* Subtle radial glow backdrop */}
      <div
        aria-hidden="true"
        className="animate-glow-drift pointer-events-none absolute inset-x-0 top-0 h-[520px] opacity-35"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(52,211,153,0.16), transparent 75%)",
        }}
      />

      <Navbar />

      <main className="relative mx-auto max-w-6xl space-y-24 px-6 pb-24 pt-16 sm:pt-20">
        {/* Hero */}
        <section className="grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div
              className="animate-hero-up inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated px-3.5 py-1.5 text-xs text-muted"
              style={{ animationDelay: "40ms" }}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-status-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
              </span>
              <span>
                {PROFILE.role} @{" "}
                <a
                  href={PROFILE.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-accent"
                >
                  {PROFILE.company}
                </a>
              </span>
              <span className="text-border">&middot;</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                {PROFILE.location}
              </span>
            </div>

            <h1
              className="animate-hero-up text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
              style={{ animationDelay: "120ms" }}
            >
              {PROFILE.headline}
            </h1>

            <p
              className="animate-hero-up max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
              style={{ animationDelay: "200ms" }}
            >
              {PROFILE.summary}
            </p>

            <div
              className="animate-hero-up flex flex-wrap items-center gap-3 pt-1"
              style={{ animationDelay: "280ms" }}
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-background transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent hover:shadow-[0_10px_28px_-10px_rgba(52,211,153,0.55)] active:scale-95"
              >
                View Projects
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground active:scale-95"
              >
                Get in Touch
              </a>
            </div>

            <div
              className="animate-hero-up flex flex-wrap items-center gap-3 pt-2"
              style={{ animationDelay: "360ms" }}
            >
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="group inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface-elevated text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent hover:shadow-[0_0_16px_rgba(52,211,153,0.18)]"
              >
                <GitHubIcon className="h-[18px] w-[18px] transition-transform duration-200 group-hover:scale-110" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="group inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface-elevated text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent hover:shadow-[0_0_16px_rgba(52,211,153,0.18)]"
              >
                <LinkedInIcon className="h-[17px] w-[17px] transition-transform duration-200 group-hover:scale-110" />
              </a>
              <a
                href={PROFILE.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode"
                className="group inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface-elevated text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent hover:shadow-[0_0_16px_rgba(52,211,153,0.18)]"
              >
                <LeetCodeIcon className="h-[18px] w-[18px] transition-transform duration-200 group-hover:scale-110" />
              </a>
            </div>
          </div>

          {/* Engineering Snapshot Card */}
          <div
            className="animate-hero-card lg:col-span-5"
            style={{ animationDelay: "260ms" }}
          >
            <div className="animate-float-subtle">
              <SpotlightCard className="card-lift rounded-2xl border border-border bg-surface p-6 shadow-xl">
                <div className="mb-4 flex items-center justify-between border-b border-border pb-3 font-mono text-xs text-muted">
                  <span className="inline-flex items-center gap-2 text-foreground">
                    <Terminal className="h-3.5 w-3.5 text-accent" />
                    vishesh.profile
                    <span
                      aria-hidden="true"
                      className="animate-cursor-blink inline-block h-3.5 w-[2px] bg-accent"
                    />
                  </span>
                  <span>2026</span>
                </div>
                <dl className="space-y-3 font-mono text-xs">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-muted">role</dt>
                    <dd className="text-right text-foreground">
                      Jr. Software Engineer
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-muted">company</dt>
                    <dd className="text-right text-accent">Vigocare</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-muted">mobile</dt>
                    <dd className="text-right text-foreground">
                      Kotlin · Compose · Flutter
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-muted">web</dt>
                    <dd className="text-right text-foreground">
                      Next.js · React · TypeScript
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-muted">recognition</dt>
                    <dd className="text-right text-foreground">
                      Rising Star · SIH &apos;22 Winner
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-muted">education</dt>
                    <dd className="text-right text-foreground">
                      B.Tech CSE (&apos;25)
                    </dd>
                  </div>
                </dl>
              </SpotlightCard>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="scroll-mt-24 space-y-8">
          <Reveal>
            <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              <Briefcase className="h-4 w-4" />
              <span>Experience</span>
            </div>
          </Reveal>

          <div className="space-y-6">
            {EXPERIENCE.map((exp, idx) => (
              <Reveal key={exp.company} delay={idx * 90}>
                <SpotlightCard className="card-lift rounded-2xl border border-border bg-surface p-6 sm:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-4">
                    <div>
                      <h2 className="text-xl font-bold text-foreground sm:text-2xl">
                        {exp.role} &middot;{" "}
                        <a
                          href={exp.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-accent hover:underline"
                        >
                          {exp.company}
                        </a>
                      </h2>
                      <p className="mt-1 text-xs text-muted">{exp.location}</p>
                    </div>
                    <span className="font-mono text-xs text-muted">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-zinc-300">
                    {exp.highlights.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-border bg-surface-elevated px-3 py-1 font-mono text-[11px] text-zinc-300 transition-colors hover:border-accent/50 hover:text-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="scroll-mt-24 space-y-8">
          <Reveal>
            <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              <FolderGit2 className="h-4 w-4" />
              <span>Featured Projects</span>
            </div>
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-3">
            {PROJECTS.map((project, idx) => (
              <Reveal key={project.title} delay={idx * 100} className="h-full">
                <SpotlightCard className="card-lift flex h-full flex-col rounded-2xl border border-border bg-surface p-6">
                  <article className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="text-xl font-bold text-foreground">
                            {project.title}
                          </h3>
                          <p className="mt-1 text-xs text-accent">
                            {project.subtitle}
                          </p>
                        </div>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-muted">
                        {project.description}
                      </p>

                      <ul className="mt-4 space-y-1.5 text-xs text-zinc-300">
                        {project.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 space-y-4 border-t border-border pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-border bg-surface-elevated px-2 py-0.5 font-mono text-[10px] text-zinc-300 transition-colors hover:border-accent/50 hover:text-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {(project.liveUrl || project.githubUrl) && (
                        <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group/link inline-flex items-center gap-1 text-foreground transition-colors hover:text-accent"
                            >
                              Live Site
                              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                            </a>
                          )}
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group/link inline-flex items-center gap-1 text-muted transition-colors hover:text-foreground"
                            >
                              Source Code
                              <ExternalLink className="h-3 w-3 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </article>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="scroll-mt-24 space-y-8">
          <Reveal>
            <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              <Code2 className="h-4 w-4" />
              <span>Skills &amp; Tech Stack</span>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SKILL_GROUPS.map((group, idx) => (
              <Reveal key={group.title} delay={idx * 70} className="h-full">
                <div className="card-lift h-full rounded-2xl border border-border bg-surface p-5">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                    {group.title}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-border bg-surface-elevated px-3 py-1 text-xs text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Achievements & Education */}
        <section
          id="achievements"
          className="scroll-mt-24 grid gap-8 lg:grid-cols-12"
        >
          <div className="space-y-6 lg:col-span-7">
            <Reveal>
              <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                <Award className="h-4 w-4" />
                <span>Achievements</span>
              </div>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2">
              {ACHIEVEMENTS.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 80} className="h-full">
                  <SpotlightCard className="card-lift h-full rounded-2xl border border-border bg-surface p-5">
                    <span className="inline-block rounded-full border border-border bg-surface-elevated px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent">
                      {item.badge}
                    </span>
                    <h3 className="mt-3 text-sm font-bold text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      {item.detail}
                    </p>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <Reveal>
              <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                <GraduationCap className="h-4 w-4" />
                <span>Education</span>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <SpotlightCard className="card-lift rounded-2xl border border-border bg-surface p-6">
                <span className="font-mono text-xs text-accent">
                  {EDUCATION.period}
                </span>
                <h3 className="mt-2 text-lg font-bold text-foreground">
                  {EDUCATION.degree}
                </h3>
                <p className="mt-1 text-sm text-muted">{EDUCATION.school}</p>
                <p className="mt-4 inline-block rounded-full border border-border bg-surface-elevated px-3 py-1 font-mono text-xs text-foreground">
                  {EDUCATION.cgpa}
                </p>
              </SpotlightCard>
            </Reveal>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-24">
          <Reveal>
            <SpotlightCard className="card-lift rounded-3xl border border-border bg-surface p-8 text-center sm:p-12">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Get in Touch
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Let&apos;s build something impactful.
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted">
                Open to discussing Android, Flutter, full-stack Next.js systems,
                or collaborating on interesting software products.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-background transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent hover:shadow-[0_10px_28px_-10px_rgba(52,211,153,0.55)] active:scale-95"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Email Me
                </a>
                <CopyEmailButton email={PROFILE.email} />
              </div>
            </SpotlightCard>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-border py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 text-xs text-muted">
          <p>
            &copy; {new Date().getFullYear()} {PROFILE.name}
          </p>
          <div className="flex items-center gap-3">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface-elevated text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface-elevated text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface-elevated text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
            >
              <LeetCodeIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
