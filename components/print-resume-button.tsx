"use client";

import { DownloadIcon } from "./icons";

export function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white dark:text-[#0c0d10] transition-colors hover:bg-[var(--accent-hover)] cursor-pointer"
    >
      <DownloadIcon className="h-4 w-4" />
      <span>Download / Print PDF</span>
    </button>
  );
}
