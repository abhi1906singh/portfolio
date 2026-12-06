import type { Metadata } from "next";
import Link from "next/link";
import { PrintResumeButton } from "@/components/print-resume-button";
import { EXPERIENCE, PROFILE, PROJECTS, SKILL_GROUPS } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `Resume — ${PROFILE.name}`,
  description: `Printable resume for ${PROFILE.name}, ${PROFILE.role}.`,
};

export default function ResumePage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-8 sm:px-8 sm:py-12">
      <div className="print-hidden mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text)]"
        >
          ← Back to portfolio
        </Link>

        <PrintResumeButton />
      </div>

      <article className="resume-sheet rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-10">
        <header className="border-b border-[var(--border)] pb-5">
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-3xl">
            {PROFILE.name}
          </h1>
          <p className="mt-1 text-sm font-medium text-[var(--accent)]">
            {PROFILE.role}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--text-secondary)]">
            <span>{PROFILE.email}</span>
            <span>{PROFILE.phone}</span>
            <span>{PROFILE.location}</span>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[var(--border-strong)] underline-offset-2"
            >
              github.com/abhi1906singh
            </a>
          </div>
        </header>

        <section className="mt-5">
          <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
            Summary
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
            {PROFILE.bio}
          </p>
        </section>

        <section className="mt-6">
          <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
            Work Experience
          </h2>
          <div className="mt-3 space-y-5">
            {EXPERIENCE.map((item) => (
              <div key={`${item.company}-${item.period}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold text-[var(--text)]">
                    {item.role} · {item.company}
                  </h3>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {item.period} · {item.location}
                  </span>
                </div>
                <ul className="mt-2 space-y-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {item.highlights.map((bullet) => (
                    <li key={bullet} className="flex gap-2">
                      <span>•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
            Selected Projects
          </h2>
          <div className="mt-3 space-y-4">
            {PROJECTS.map((project) => (
              <div key={project.slug}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold text-[var(--text)]">
                    {project.title}
                  </h3>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {project.stack.slice(0, 5).join(" · ")}
                  </span>
                </div>
                <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {project.contributions.slice(0, 3).map((bullet) => (
                    <li key={bullet} className="flex gap-2">
                      <span>•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
            Technical Skills
          </h2>
          <div className="mt-2.5 space-y-1.5 text-xs text-[var(--text-secondary)]">
            {SKILL_GROUPS.map((group) => (
              <p key={group.label}>
                <strong className="font-semibold text-[var(--text)]">
                  {group.label}:
                </strong>{" "}
                {group.items.join(", ")}
              </p>
            ))}
          </div>
        </section>

        <section className="mt-6 border-t border-[var(--border)] pt-4">
          <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
            Education
          </h2>
          <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-2 text-xs">
            <p className="font-medium text-[var(--text)]">
              {PROFILE.education.degree} · {PROFILE.education.institution}
            </p>
            <span className="font-mono text-[var(--text-muted)]">
              {PROFILE.education.period} · {PROFILE.education.location}
            </span>
          </div>
        </section>
      </article>
    </div>
  );
}
