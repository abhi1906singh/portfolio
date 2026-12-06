"use client";

import { useRef, useState } from "react";
import type { Project } from "@/data/portfolio";
import { ArrowUpRightIcon, CloseIcon } from "./icons";
import { ProjectVisual } from "./project-visual";

interface ProjectsSectionProps {
  projects: Project[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const standardProjects = projects.filter((p) => !p.featuredFull);
  const fullSpotlightProjects = projects.filter((p) => p.featuredFull);

  function openProject(project: Project) {
    setActiveProject(project);
    dialogRef.current?.showModal();
  }

  function closeProject() {
    dialogRef.current?.close();
  }

  return (
    <>
      <div className="space-y-6">
        {/* Featured top spotlight (InterviewAI) */}
        {fullSpotlightProjects.map((project) => (
          <article
            key={project.slug}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7 transition-colors hover:border-[var(--border-strong)]"
          >
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-5 lg:items-start">
              <div className="lg:col-span-2">
                <ProjectVisual
                  type={project.visual}
                  screenshot={project.screenshot}
                  title={project.title}
                />

                <div className="mt-4 flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                  <span className="font-mono text-[var(--accent)]">
                    {project.category}
                  </span>
                  <span className="font-mono tabular-nums">{project.year}</span>
                </div>

                <h3 className="mt-2 text-xl font-semibold tracking-tight text-[var(--text)]">
                  {project.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.tagline}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-[var(--surface-muted)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-[var(--accent)] px-3.5 py-1.5 text-xs font-medium text-white dark:text-[#0c0d10] transition-colors hover:bg-[var(--accent-hover)]"
                    >
                      Live Demo
                      <ArrowUpRightIcon className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] px-3.5 py-1.5 text-xs font-medium text-[var(--text)] transition-colors hover:bg-[var(--surface-muted)]"
                    >
                      GitHub
                      <ArrowUpRightIcon className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => openProject(project)}
                    className="text-xs font-medium text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)] cursor-pointer"
                  >
                    Inspect details →
                  </button>
                </div>
              </div>

              <div className="space-y-4 lg:col-span-3 lg:border-l lg:border-[var(--border)]/70 lg:pl-6">
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.summary}
                </p>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                    Specific Contributions
                  </h4>
                  <ul className="mt-2.5 space-y-2 text-sm text-[var(--text-secondary)]">
                    {project.contributions.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-1 gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg)]/60 p-4 text-xs sm:grid-cols-3">
                  <div>
                    <span className="font-mono uppercase tracking-wider text-[var(--text-muted)]">
                      Frontend
                    </span>
                    <p className="mt-1 leading-relaxed text-[var(--text-secondary)]">
                      {project.architecture.frontend}
                    </p>
                  </div>
                  <div>
                    <span className="font-mono uppercase tracking-wider text-[var(--text-muted)]">
                      AI Pipeline
                    </span>
                    <p className="mt-1 leading-relaxed text-[var(--text-secondary)]">
                      {project.architecture.backend}
                    </p>
                  </div>
                  <div>
                    <span className="font-mono uppercase tracking-wider text-[var(--text-muted)]">
                      Auth &amp; Data
                    </span>
                    <p className="mt-1 leading-relaxed text-[var(--text-secondary)]">
                      {project.architecture.infrastructure}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {standardProjects.map((project) => (
            <article
              key={project.slug}
              className="group flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:shadow-sm"
            >
              <div>
                <button
                  type="button"
                  onClick={() => openProject(project)}
                  className="block w-full text-left cursor-pointer"
                >
                  <ProjectVisual
                    type={project.visual}
                    screenshot={project.screenshot}
                    title={project.title}
                  />

                  <div className="mt-4 flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                    <span className="font-mono">{project.category}</span>
                    <span className="font-mono tabular-nums">{project.year}</span>
                  </div>

                  <h3 className="mt-2 text-lg font-semibold tracking-tight text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                    {project.title}
                  </h3>

                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.summary}
                  </p>
                </button>

                <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {project.contributions.slice(0, 2).map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 border-t border-[var(--border)]/70 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-[var(--surface-muted)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => openProject(project)}
                    className="text-sm font-medium text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)] cursor-pointer"
                  >
                    Architecture &amp; contributions →
                  </button>

                  <div className="flex items-center gap-3 text-xs font-medium text-[var(--text-muted)]">
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 transition-colors hover:text-[var(--text)]"
                      >
                        GitHub
                        <ArrowUpRightIcon className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 transition-colors hover:text-[var(--text)]"
                      >
                        Live
                        <ArrowUpRightIcon className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="project-dialog-title"
        onClose={() => setActiveProject(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            closeProject();
          }
        }}
        className="project-dialog m-auto w-[calc(100%-2rem)] max-w-xl rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-0 text-[var(--text)] shadow-xl"
      >
        {activeProject && (
          <div className="p-6 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-[var(--accent)]">
                  {activeProject.category} · {activeProject.year}
                </p>
                <h3
                  id="project-dialog-title"
                  className="mt-1 text-xl font-semibold tracking-tight text-[var(--text)]"
                >
                  {activeProject.title}
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {activeProject.tagline}
                </p>
              </div>

              <button
                type="button"
                onClick={closeProject}
                aria-label="Close project details"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--text)] cursor-pointer"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 rounded-lg border border-[var(--border)] bg-[var(--surface-muted)]/60 px-3.5 py-2.5 font-mono text-xs text-[var(--text-secondary)]">
              {activeProject.metrics}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
              {activeProject.summary}
            </p>

            <div className="mt-5 space-y-3 rounded-xl border border-[var(--border)] bg-[var(--bg)]/60 p-4 text-sm">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  Frontend
                </span>
                <p className="mt-0.5 text-[var(--text-secondary)]">
                  {activeProject.architecture.frontend}
                </p>
              </div>
              <div className="border-t border-[var(--border)]/60 pt-3">
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  {activeProject.featuredFull ? "Backend / AI" : "Backend & APIs"}
                </span>
                <p className="mt-0.5 text-[var(--text-secondary)]">
                  {activeProject.architecture.backend}
                </p>
              </div>
              <div className="border-t border-[var(--border)]/60 pt-3">
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  Data &amp; Quality
                </span>
                <p className="mt-0.5 text-[var(--text-secondary)]">
                  {activeProject.architecture.infrastructure}
                </p>
              </div>
            </div>

            <div className="mt-5">
              <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                Specific Contributions
              </h4>
              <ul className="mt-2.5 space-y-2 text-sm text-[var(--text-secondary)]">
                {activeProject.contributions.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {activeProject.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md bg-[var(--surface-muted)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            {(activeProject.repoUrl || activeProject.liveUrl) && (
              <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-[var(--border)] pt-4">
                {activeProject.repoUrl && (
                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-3.5 py-2 text-sm font-medium text-[var(--text)] transition-colors hover:bg-[var(--surface-muted)]"
                  >
                    GitHub
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </a>
                )}
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3.5 py-2 text-sm font-medium text-white dark:text-[#0c0d10] transition-colors hover:bg-[var(--accent-hover)]"
                  >
                    Live Demo
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </a>
                )}
              </div>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
