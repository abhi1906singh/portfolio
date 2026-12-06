"use client";

import { useEffect, useState } from "react";
import { CheckIcon, CopyIcon } from "./icons";

interface CopyEmailButtonProps {
  email: string;
  className?: string;
}

export function CopyEmailButton({ email, className = "" }: CopyEmailButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = window.setTimeout(() => setStatus("idle"), 2000);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-muted)] cursor-pointer ${className}`}
    >
      {status === "copied" ? (
        <CheckIcon className="h-4 w-4 text-[var(--accent)]" />
      ) : (
        <CopyIcon className="h-4 w-4 text-[var(--text-muted)]" />
      )}
      <span aria-live="polite">
        {status === "copied"
          ? "Email copied"
          : status === "failed"
            ? "Copy unavailable"
            : email}
      </span>
    </button>
  );
}
