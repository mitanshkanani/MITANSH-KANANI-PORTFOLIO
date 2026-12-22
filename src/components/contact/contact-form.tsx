"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/content/site";
import { checkMessage, type Message } from "@/lib/contact";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "failed"; reason: string };

const FIELDS = [
  { name: "name", label: "Name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
] as const;

export function ContactForm() {
  const [errors, setErrors] = useState<Partial<Record<keyof Message, string>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const { message, errors, valid } = checkMessage(Object.fromEntries(new FormData(form)));
    setErrors(errors);
    if (!valid) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(errors)[0]}"]`)?.focus();
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(message),
      });
      if (response.ok) {
        form.reset();
        setStatus({ kind: "sent" });
      } else {
        const body = await response.json().catch(() => ({}));
        setStatus({ kind: "failed", reason: body.error ?? `Your message wasn't sent. Email me at ${site.email} instead.` });
      }
    } catch {
      setStatus({ kind: "failed", reason: "Your message wasn't sent. Check your connection and try again." });
    }
  }

  const describe = (name: keyof Message) =>
    errors[name] ? { "aria-invalid": true, "aria-describedby": `${name}-error` } : {};
  const problem = (name: keyof Message) =>
    errors[name] && (
      <p id={`${name}-error`} className="mt-1.5 font-semibold text-[#8c1029]">
        {errors[name]}
      </p>
    );

  return (
    <form onSubmit={send} noValidate className="space-y-5">
      {FIELDS.map(({ name, label, ...input }) => (
        <div key={name}>
          <label htmlFor={name} className="mb-1 block font-semibold">
            {label}
          </label>
          <input id={name} name={name} required className="field" {...input} {...describe(name)} />
          {problem(name)}
        </div>
      ))}
      <div>
        <label htmlFor="message" className="mb-1 block font-semibold">
          Message
        </label>
        <textarea id="message" name="message" required rows={5} className="field block resize-y" {...describe("message")} />
        {problem("message")}
      </div>
      <button type="submit" className="button" disabled={status.kind === "sending"}>
        {status.kind === "sending" ? "Sending" : "Send message"}
      </button>
      <p role="status" className="min-h-7 font-semibold">
        {status.kind === "sent" && "Message sent. I'll get back to you soon."}
        {status.kind === "failed" && status.reason}
      </p>
    </form>
  );
}
