import Image from "next/image";
import type { ProjectVisualType } from "@/data/portfolio";

interface ProjectVisualProps {
  type: ProjectVisualType;
  screenshot?: string;
  title?: string;
}

export function ProjectVisual({ type, screenshot, title }: ProjectVisualProps) {
  if (screenshot) {
    return (
      <div className="relative h-40 w-full overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface-muted)]">
        <Image
          src={screenshot}
          alt={title ? `${title} interface preview` : "Project preview"}
          fill
          className="object-cover object-top"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative flex h-36 w-full flex-col justify-between overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3"
    >
      {/* Subtle window chrome */}
      <div className="flex items-center justify-between border-b border-[var(--border)]/70 pb-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
          <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
          <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
        </div>
        <span className="font-mono text-[10px] text-[var(--text-muted)]">
          {type === "interview"
            ? "interview-ai-chi-five.vercel.app"
            : type === "account"
              ? "account / security-mfa"
              : "business-in-a-box.com"}
        </span>
      </div>

      {type === "interview" && (
        <div className="mt-2.5 grid flex-1 grid-cols-5 gap-2.5 text-[10px]">
          <div className="col-span-2 flex flex-col justify-between rounded-md border border-[var(--border)] bg-[var(--surface)] p-2">
            <div>
              <span className="font-mono text-[9px] text-[var(--accent)]">
                PARSED PDF
              </span>
              <p className="mt-1 font-medium text-[var(--text)] truncate">
                resume.pdf
              </p>
            </div>
            <div className="space-y-1">
              <div className="h-1.5 w-full rounded bg-[var(--surface-muted)]" />
              <div className="h-1.5 w-3/4 rounded bg-[var(--surface-muted)]" />
            </div>
          </div>

          <div className="col-span-3 flex flex-col justify-between rounded-md border border-[var(--border)] bg-[var(--surface)] p-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9px] text-[var(--text-muted)]">
                TAILORED QUESTIONS
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            </div>
            <div className="space-y-1.5">
              <div className="rounded bg-[var(--accent-soft)] px-2 py-1 font-mono text-[9px] text-[var(--accent)] truncate">
                1. Explain Next.js SSR vs RSC...
              </div>
              <div className="rounded bg-[var(--surface-muted)] px-2 py-1 font-mono text-[9px] text-[var(--text-secondary)] truncate">
                2. Prisma indexing &amp; Auth flow...
              </div>
            </div>
          </div>
        </div>
      )}

      {type === "account" && (
        <div className="mt-2.5 flex flex-1 flex-col justify-between rounded-md border border-[var(--border)] bg-[var(--surface)] p-2.5 text-[10px]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="h-5 w-5 rounded-full bg-[var(--accent-soft)] ring-1 ring-[var(--accent)]/40" />
              <div>
                <p className="font-medium text-[var(--text)] leading-none">
                  Two-Factor Auth
                </p>
                <p className="mt-0.5 font-mono text-[9px] text-[var(--accent)] leading-none">
                  MFA Verified
                </p>
              </div>
            </div>
            <span className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-2 py-0.5 font-mono text-[9px] text-[var(--text-secondary)]">
              Light / Dark
            </span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 pt-2">
            <div className="h-4 rounded bg-[var(--surface-muted)]" />
            <div className="h-4 rounded bg-[var(--surface-muted)]" />
            <div className="h-4 rounded bg-[var(--accent-soft)]" />
          </div>
        </div>
      )}

      {type === "chat" && (
        <div className="mt-2.5 flex flex-1 flex-col justify-between rounded-md border border-[var(--border)] bg-[var(--surface)] p-2.5 text-[10px]">
          <div className="space-y-1.5">
            <div className="w-3/4 rounded-md bg-[var(--surface-muted)] px-2 py-1 text-[9px] text-[var(--text-secondary)] truncate">
              Can we deploy the hotfix before 5 PM?
            </div>
            <div className="ml-auto w-2/3 rounded-md bg-[var(--accent-soft)] px-2 py-1 text-[9px] text-[var(--accent)] truncate">
              Yes — CI checks are green.
            </div>
          </div>
          <div className="flex items-center gap-1.5 pt-1.5 font-mono text-[9px]">
            <span className="rounded-full border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-2 py-0.5 text-[var(--accent)]">
              On it
            </span>
            <span className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-2 py-0.5 text-[var(--text-secondary)]">
              Deploying now
            </span>
            <span className="ml-auto text-[var(--text-muted)]">debounced</span>
          </div>
        </div>
      )}
    </div>
  );
}
