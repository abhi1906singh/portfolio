import type { ProjectVisualType } from "@/data/portfolio";

interface ProjectVisualProps {
  type: ProjectVisualType;
}

export function ProjectVisual({ type }: ProjectVisualProps) {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface-muted)]/70"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, var(--border-strong) 1px, transparent 0)",
          backgroundSize: "16px 16px",
        }}
      />

      {type === "account" && (
        <svg viewBox="0 0 260 96" className="relative h-24 w-60 text-[var(--accent)]">
          <rect
            x="24"
            y="14"
            width="212"
            height="68"
            rx="8"
            fill="var(--surface)"
            stroke="var(--border-strong)"
          />
          <circle cx="52" cy="40" r="11" fill="currentColor" opacity="0.18" />
          <circle cx="52" cy="40" r="5" fill="currentColor" />
          <line x1="74" y1="34" x2="144" y2="34" stroke="var(--border-strong)" strokeWidth="3" strokeLinecap="round" />
          <line x1="74" y1="46" x2="120" y2="46" stroke="var(--text-muted)" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
          {/* Theme toggle + MFA pill motif */}
          <rect x="172" y="27" width="48" height="16" rx="8" fill="var(--surface-muted)" stroke="var(--border-strong)" />
          <circle cx="208" cy="35" r="5" fill="currentColor" />
          <rect x="42" y="60" width="64" height="10" rx="5" fill="var(--surface-muted)" />
          <rect x="114" y="60" width="44" height="10" rx="5" fill="currentColor" opacity="0.22" />
        </svg>
      )}

      {type === "chat" && (
        <svg viewBox="0 0 260 96" className="relative h-24 w-60 text-[var(--accent)]">
          <rect
            x="22"
            y="12"
            width="216"
            height="72"
            rx="8"
            fill="var(--surface)"
            stroke="var(--border-strong)"
          />
          {/* Incoming message */}
          <rect x="36" y="22" width="108" height="14" rx="7" fill="var(--surface-muted)" stroke="var(--border-strong)" />
          {/* Reply message */}
          <rect x="130" y="42" width="94" height="14" rx="7" fill="currentColor" opacity="0.16" stroke="currentColor" strokeWidth="0.9" />
          {/* 3 AI contextual suggestion chips */}
          <rect x="36" y="63" width="54" height="12" rx="6" fill="currentColor" opacity="0.2" />
          <rect x="96" y="63" width="60" height="12" rx="6" fill="var(--surface-muted)" stroke="var(--border-strong)" />
          <rect x="162" y="63" width="54" height="12" rx="6" fill="var(--surface-muted)" stroke="var(--border-strong)" />
        </svg>
      )}

      {type === "interview" && (
        <svg viewBox="0 0 260 96" className="relative h-24 w-60 text-[var(--accent)]">
          {/* Resume PDF card */}
          <rect x="20" y="18" width="62" height="60" rx="7" fill="var(--surface)" stroke="var(--border-strong)" />
          <line x1="31" y1="32" x2="64" y2="32" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="31" y1="44" x2="70" y2="44" stroke="var(--border-strong)" strokeWidth="2" strokeLinecap="round" />
          <line x1="31" y1="54" x2="62" y2="54" stroke="var(--border-strong)" strokeWidth="2" strokeLinecap="round" />
          <line x1="31" y1="64" x2="56" y2="64" stroke="var(--border-strong)" strokeWidth="2" strokeLinecap="round" />

          {/* Flow connector */}
          <path d="M84 48 L108 48" stroke="currentColor" strokeWidth="1.75" strokeDasharray="3 3" />
          <circle cx="109" cy="48" r="3" fill="currentColor" />

          {/* AI Question cards */}
          <rect x="116" y="16" width="124" height="28" rx="6" fill="var(--surface)" stroke="currentColor" />
          <circle cx="129" cy="30" r="3.5" fill="currentColor" />
          <line x1="139" y1="30" x2="224" y2="30" stroke="var(--border-strong)" strokeWidth="2.5" strokeLinecap="round" />

          <rect x="116" y="52" width="124" height="28" rx="6" fill="var(--surface)" stroke="var(--border-strong)" />
          <circle cx="129" cy="66" r="3.5" fill="var(--border-strong)" />
          <line x1="139" y1="66" x2="212" y2="66" stroke="var(--border-strong)" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      )}
    </div>
  );
}
