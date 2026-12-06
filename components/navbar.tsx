import { PROFILE } from "@/data/portfolio";
import { ThemeToggle } from "./theme-toggle";

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Stack", href: "#stack" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)]/80 bg-[var(--bg)]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-4xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#"
          className="group inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--text)]"
        >
          <span className="inline-flex h-7 min-w-8 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] px-1.5 font-mono text-xs font-medium text-[var(--accent)] transition-colors group-hover:border-[var(--accent)]">
            {PROFILE.initials}
          </span>
          <span>{PROFILE.name}</span>
        </a>

        <div className="flex items-center gap-2 sm:gap-5">
          <nav aria-label="Primary navigation" className="hidden sm:block">
            <ul className="flex items-center gap-1">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="rounded-md px-3 py-1.5 text-sm text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--text)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ThemeToggle />
        </div>
      </div>

      {/* Compact mobile navigation row */}
      <nav
        aria-label="Mobile navigation"
        className="border-t border-[var(--border)]/60 px-5 py-2 sm:hidden"
      >
        <ul className="flex items-center justify-between gap-2 text-xs font-medium">
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="inline-block rounded-md px-2.5 py-1 text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--text)]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
