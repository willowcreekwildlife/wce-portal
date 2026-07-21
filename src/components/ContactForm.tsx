"use client";

import { useState, type FormEvent } from "react";

const CONTACT_METHODS = ["Call", "Text", "Email"];
const INTERESTS = ["Hunting", "Shooting Sports", "Corporate & Group Events", "Lodging"];

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [contactMethod, setContactMethod] = useState<string[]>([]);
  const [interests, setInterests] = useState<string[]>([]);

  function toggle(list: string[], setList: (v: string[]) => void, value: string) {
    setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: data.get("firstName"),
          lastName: data.get("lastName"),
          email: data.get("email"),
          phone: data.get("phone"),
          contactMethod,
          interests,
          message: data.get("message"),
        }),
      });

      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(body.error || "Something went wrong. Please try again.");
      }

      setStatus("success");
      form.reset();
      setContactMethod([]);
      setInterests([]);
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-sm border border-gold/40 bg-gold/10 p-8 text-center">
        <p className="font-serif text-2xl text-gold">Message sent.</p>
        <p className="mt-2 text-[var(--cream)]/70">
          We&rsquo;ll get back to you quickly. Thanks for reaching out.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="First name" name="firstName" required />
        <Field label="Last name" name="lastName" required />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Email" name="email" type="email" required />
        <Field label="Phone" name="phone" type="tel" />
      </div>

      <fieldset>
        <legend className="mb-2 text-xs font-semibold tracking-[0.2em] text-gold uppercase">
          Preferred method of contact
        </legend>
        <div className="flex flex-wrap gap-4">
          {CONTACT_METHODS.map((m) => (
            <label key={m} className="flex items-center gap-2 text-sm text-[var(--cream)]/80">
              <input
                type="checkbox"
                checked={contactMethod.includes(m)}
                onChange={() => toggle(contactMethod, setContactMethod, m)}
                className="h-4 w-4 accent-[var(--gold)]"
              />
              {m}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2 text-xs font-semibold tracking-[0.2em] text-gold uppercase">
          Interest
        </legend>
        <div className="flex flex-wrap gap-4">
          {INTERESTS.map((i) => (
            <label key={i} className="flex items-center gap-2 text-sm text-[var(--cream)]/80">
              <input
                type="checkbox"
                checked={interests.includes(i)}
                onChange={() => toggle(interests, setInterests, i)}
                className="h-4 w-4 accent-[var(--gold)]"
              />
              {i}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="block">
        <span className="mb-2 block text-xs font-semibold tracking-[0.2em] text-gold uppercase">
          Write a message
        </span>
        <textarea
          name="message"
          rows={5}
          className="w-full rounded-sm border border-[var(--hairline)] bg-transparent px-4 py-3 text-[var(--cream)] outline-none focus:border-gold"
        />
      </label>

      {status === "error" && (
        <p className="rounded-sm border border-rust/50 bg-rust/10 px-4 py-3 text-sm text-[var(--cream)]/90">
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="rounded-full bg-gold px-7 py-3 text-sm font-semibold tracking-wide text-[var(--bg)] transition hover:brightness-110 disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : "Submit"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold tracking-[0.2em] text-gold uppercase">
        {label}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full rounded-sm border border-[var(--hairline)] bg-transparent px-4 py-3 text-[var(--cream)] outline-none focus:border-gold"
      />
    </label>
  );
}
