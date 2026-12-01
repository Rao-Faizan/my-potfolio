"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

const TOPICS = ["A product", "A platform or portal", "An engineering challenge", "Something else"];

/**
 * There is no backend for this site, so the form composes an email in the
 * visitor's own mail app instead of pretending to send it.
 */
export default function InquiryForm({ to }: { to: string }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [opened, setOpened] = useState(false);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "").trim();
    const topic = String(f.get("topic") ?? "");
    const message = String(f.get("message") ?? "").trim();
    const next: Record<string, string> = {};
    if (!name) next.name = "Enter your name.";
    if (message.length < 10) next.message = "Add a sentence or two about what you're building.";
    setErrors(next);
    if (Object.keys(next).length) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }
    const subject = `Project inquiry: ${topic} — ${name}`;
    const body = `${message}\n\n— ${name}`;
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  const field =
    "mt-2 w-full rounded-[3px] border border-ink-line bg-ink-2 px-4 py-3 text-[1rem] text-paper placeholder:text-mist/70 outline-none transition-colors focus:border-paper";

  return (
    <form onSubmit={submit} noValidate className="ui grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-[0.875rem] font-semibold text-paper">
          Your name
          <input name="name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? "err-name" : undefined} />
          {errors.name && <span id="err-name" className="mt-1.5 block font-normal text-amber-hi">{errors.name}</span>}
        </label>
        <label className="block text-[0.875rem] font-semibold text-paper">
          What is it?
          <select name="topic" className={field} defaultValue={TOPICS[0]}>
            {TOPICS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="block text-[0.875rem] font-semibold text-paper">
        Tell me about it
        <textarea
          name="message"
          rows={5}
          className={`${field} resize-y`}
          placeholder="What it does, who uses it, and where you're stuck."
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "err-message" : undefined}
        />
        {errors.message && <span id="err-message" className="mt-1.5 block font-normal text-amber-hi">{errors.message}</span>}
      </label>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="submit" className="btn btn-light">
          Write the email <ArrowRight />
        </button>
        <p className="text-[0.8125rem] text-mist" aria-live="polite">
          {opened
            ? `Your email app should now be open with the message ready. If not, write to ${to}.`
            : "Opens your email app with the message filled in."}
        </p>
      </div>
    </form>
  );
}
