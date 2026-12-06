import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { CopyEmailButton } from "@/components/copy-email-button";
import { ArrowUpRightIcon, DownloadIcon, MailIcon } from "@/components/icons";
import { Navbar } from "@/components/navbar";
import { ProjectsSection } from "@/components/projects-section";
import {
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from "@/data/portfolio";

function SectionHeader({
  index,
  title,
  subtitle,
}: {
  index: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="mb-8 flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between">
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-xs font-medium text-[var(--accent)] tabular-nums">
          {index}
        </span>
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--text)]">
          {title}
        </h2>
      </div>
      <p className="text-sm text-[var(--text-muted)]">{subtitle}</p>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Navbar />

      <main
        id="main-content"
        className="mx-auto w-full max-w-4xl flex-1 px-5 sm:px-8"
      >
        {/* Hero */}
        <section className="pt-14 pb-16 sm:pt-20 sm:pb-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs text-[var(--text-secondary)]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
            </span>
            <span>{PROFILE.availability}</span>
          </div>

          <h1 className="mt-6 max-w-2xl text-3xl font-semibold leading-[1.14] tracking-tight text-[var(--text)] sm:text-5xl">
            {PROFILE.headline}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {PROFILE.bio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center justify-center rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white dark:text-[#0c0d10] transition-colors hover:bg-[var(--accent-hover)]"
            >
              View selected work
            </a>

            <Link
              href={PROFILE.resumeUrl}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-muted)]"
            >
              <DownloadIcon className="h-4 w-4 text-[var(--accent)]" />
              <span>Download Resume</span>
            </Link>

            <CopyEmailButton email={PROFILE.email} />

            <div className="flex items-center gap-4 pl-1 sm:ml-1">
              {PROFILE.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--text)]"
                >
                  {social.label}
                  <ArrowUpRightIcon className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                </a>
              ))}
            </div>
          </div>

          <dl className="mt-12 grid grid-cols-1 gap-4 border-t border-[var(--border)] pt-7 sm:grid-cols-3">
            <div>
              <dt className="font-mono text-xs text-[var(--text-muted)]">
                Production Frameworks
              </dt>
              <dd className="mt-1 text-sm font-medium text-[var(--text)]">
                SvelteKit, React.js, Vue.js &amp; Next.js
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-[var(--text-muted)]">
                UI &amp; Accessibility
              </dt>
              <dd className="mt-1 text-sm font-medium text-[var(--text)]">
                Design systems, WCAG 2.2 AA &amp; code splitting
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-[var(--text-muted)]">
                Location
              </dt>
              <dd className="mt-1 text-sm font-medium text-[var(--text)]">
                {PROFILE.location}
              </dd>
            </div>
          </dl>
        </section>

        {/* Selected Work */}
        <section id="work" className="scroll-mt-24 border-t border-[var(--border)] py-16">
          <SectionHeader
            index="01"
            title="Selected Work"
            subtitle="Frontend interfaces, design systems & full-stack execution"
          />
          <ProjectsSection projects={PROJECTS} />
        </section>

        {/* Technical Stack */}
        <section id="stack" className="scroll-mt-24 border-t border-[var(--border)] py-16">
          <SectionHeader
            index="02"
            title="Technical Stack"
            subtitle="Frontend architecture, state tooling & full-stack foundations"
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.label}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
              >
                <h3 className="text-base font-semibold tracking-tight text-[var(--text)]">
                  {group.label}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {group.description}
                </p>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md bg-[var(--surface-muted)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Experience & Education */}
        <section id="experience" className="scroll-mt-24 border-t border-[var(--border)] py-16">
          <SectionHeader
            index="03"
            title="Experience & Education"
            subtitle="2.5+ years building accessible, high-performance web interfaces"
          />

          <div className="space-y-6">
            {EXPERIENCE.map((item) => (
              <article
                key={`${item.company}-${item.period}`}
                className="flex flex-col gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:flex-row sm:gap-8 sm:p-6"
              >
                <div className="shrink-0 sm:w-44">
                  <p className="font-mono text-xs font-medium text-[var(--accent)] tabular-nums">
                    {item.period}
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    {item.location}
                  </p>
                </div>

                <div className="flex-1">
                  <h3 className="text-base font-semibold tracking-tight text-[var(--text)]">
                    {item.role}{" "}
                    <span className="font-normal text-[var(--text-secondary)]">
                      · {item.company}
                    </span>
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.summary}
                  </p>

                  <ul className="mt-3 space-y-1.5 text-sm text-[var(--text-secondary)]">
                    {item.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--border-strong)]" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-[var(--surface-muted)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}

            {/* Education */}
            <div className="flex flex-col gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)]/70 p-5 sm:flex-row sm:items-center sm:gap-8 sm:p-6">
              <div className="shrink-0 sm:w-44">
                <p className="font-mono text-xs font-medium text-[var(--text-muted)] tabular-nums">
                  {PROFILE.education.period}
                </p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  {PROFILE.education.location}
                </p>
              </div>
              <div className="flex-1">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
                  Education
                </p>
                <h3 className="mt-1 text-base font-semibold tracking-tight text-[var(--text)]">
                  {PROFILE.education.degree}{" "}
                  <span className="font-normal text-[var(--text-secondary)]">
                    · {PROFILE.education.institution}
                  </span>
                </h3>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-24 border-t border-[var(--border)] py-16">
          <SectionHeader
            index="04"
            title="Get in Touch"
            subtitle="Open to frontend & full-stack roles"
          />

          <div className="grid grid-cols-1 gap-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 lg:grid-cols-5">
            <div className="flex flex-col justify-between gap-6 lg:col-span-2">
              <div>
                <h3 className="text-lg font-semibold tracking-tight text-[var(--text)]">
                  Let&apos;s build something dependable.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Whether you are hiring a frontend-focused full-stack developer
                  or need help crafting fast, accessible web products, reach out
                  here or email me directly.
                </p>
              </div>

              <div className="space-y-2.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
                >
                  <MailIcon className="h-4 w-4" />
                  <span>{PROFILE.email}</span>
                </a>

                <p className="font-mono text-xs text-[var(--text-muted)]">
                  {PROFILE.phone}
                </p>

                <div className="flex flex-wrap gap-4 pt-1 text-xs font-medium text-[var(--text-muted)]">
                  {PROFILE.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 transition-colors hover:text-[var(--text)]"
                    >
                      {social.label}
                      <ArrowUpRightIcon className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-3">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--border)] py-8">
        <div className="mx-auto flex max-w-4xl flex-col items-start justify-between gap-3 px-5 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:px-8">
          <p>
            © {PROFILE.copyrightYear} {PROFILE.name}. Built with Next.js &amp;
            Tailwind CSS.
          </p>
          <a
            href="#"
            className="transition-colors hover:text-[var(--text)]"
          >
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  );
}
