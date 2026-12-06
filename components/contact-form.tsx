"use client";

import { useId, useState } from "react";

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

export function ContactForm() {
  const nameId = useId();
  const emailId = useId();
  const messageId = useId();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitState({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const data = (await response.json()) as { message?: string; error?: string };

      if (!response.ok) {
        setSubmitState({
          status: "error",
          message: data.error ?? "Please check your details and try again.",
        });
        return;
      }

      setSubmitState({
        status: "success",
        message: data.message ?? "Thanks for reaching out—I will get back to you soon.",
      });
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setSubmitState({
        status: "error",
        message: "Unable to send right now. Feel free to email me directly.",
      });
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={nameId}
            className="block text-xs font-medium text-[var(--text-secondary)]"
          >
            Name
          </label>
          <input
            id={nameId}
            name="name"
            type="text"
            required
            minLength={2}
            autoComplete="name"
            placeholder="Jane Doe"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor={emailId}
            className="block text-xs font-medium text-[var(--text-secondary)]"
          >
            Email
          </label>
          <input
            id={emailId}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="jane@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor={messageId}
          className="block text-xs font-medium text-[var(--text-secondary)]"
        >
          Message
        </label>
        <textarea
          id={messageId}
          name="message"
          rows={4}
          required
          minLength={10}
          placeholder="Tell me briefly about your product, team, or role..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="mt-1.5 w-full resize-y rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="min-h-5 text-xs">
          {submitState.status === "success" && (
            <p role="status" className="font-medium text-[var(--accent)]">
              {submitState.message}
            </p>
          )}
          {submitState.status === "error" && (
            <p role="alert" className="font-medium text-red-600 dark:text-red-400">
              {submitState.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={submitState.status === "submitting"}
          className="inline-flex items-center justify-center rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white dark:text-[#0c0d10] transition-colors hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
        >
          {submitState.status === "submitting" ? "Sending..." : "Send message"}
        </button>
      </div>
    </form>
  );
}
