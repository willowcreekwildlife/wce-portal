"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CONTENT_FIELDS } from "@/lib/content";
import { MEDIA_FIELDS } from "@/lib/media";

const ALL_FIELDS: Record<
  string,
  { group: string; label: string; default: string; type?: string; options?: { value: string; label: string }[] }
> = { ...CONTENT_FIELDS, ...MEDIA_FIELDS };

const GROUPS = Array.from(new Set(Object.values(ALL_FIELDS).map((f) => f.group)));

type Status = "idle" | "saving" | "saved" | "error";

export default function AdminEditor({
  initialContent,
}: {
  initialContent: Record<string, string>;
}) {
  const router = useRouter();
  const [values, setValues] = useState(initialContent);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  function update(key: string, value: string) {
    setValues((v) => ({ ...v, [key]: value }));
    setStatus("idle");
  }

  async function handleSave() {
    setStatus("saving");
    setError("");
    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(body.error || "Failed to save.");
      }
      setStatus("saved");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Failed to save.");
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/login", { method: "DELETE" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] pb-32">
      <header className="sticky top-0 z-10 border-b border-[var(--hairline)] bg-[var(--bg)]/90 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.25em] text-gold uppercase">
              Willow Creek Wildlife
            </p>
            <h1 className="font-serif text-xl text-[var(--cream)]">Site Editor</h1>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="text-sm text-[var(--cream)]/60 hover:text-gold"
            >
              View site &rarr;
            </a>
            <button
              onClick={handleLogout}
              className="rounded-full border border-[var(--cream)]/30 px-4 py-1.5 text-sm text-[var(--cream)] transition hover:border-gold hover:text-gold"
            >
              Log out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-10">
        {GROUPS.map((group) => (
          <section key={group} className="mb-10">
            <h2 className="mb-4 font-serif text-lg text-gold">{group}</h2>
            <div className="space-y-4 rounded-sm border border-[var(--hairline)] p-6">
              {Object.entries(ALL_FIELDS)
                .filter(([, f]) => f.group === group)
                .map(([key, field]) => (
                  <label key={key} className="block">
                    <span className="mb-1.5 block text-xs font-semibold tracking-wide text-[var(--cream)]/60 uppercase">
                      {field.label}
                    </span>
                    {field.type === "image" ? (
                      <div>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={values[key]}
                          alt=""
                          className="mb-2 h-28 w-full rounded-sm border border-[var(--hairline)] object-cover"
                        />
                        <input
                          type="text"
                          value={values[key]}
                          onChange={(e) => update(key, e.target.value)}
                          placeholder="Paste a link to a hosted photo"
                          className="w-full rounded-sm border border-[var(--hairline)] bg-transparent px-3 py-2 text-xs text-[var(--cream)] outline-none focus:border-gold"
                        />
                        <p className="mt-1 text-[0.65rem] text-[var(--cream)]/40">
                          Uploading a photo directly from your device isn&rsquo;t enabled yet — for now, paste a
                          link to a photo already posted somewhere (Facebook, Google Photos share link, etc.).
                        </p>
                      </div>
                    ) : "options" in field && field.options ? (
                      <select
                        value={values[key]}
                        onChange={(e) => update(key, e.target.value)}
                        className="w-full rounded-sm border border-[var(--hairline)] bg-transparent px-3 py-2 text-[var(--cream)] outline-none focus:border-gold"
                      >
                        {field.options.map((o) => (
                          <option key={o.value} value={o.value} className="bg-[var(--bg)]">
                            {o.label}
                          </option>
                        ))}
                      </select>
                    ) : field.default.length > 60 ? (
                      <textarea
                        value={values[key]}
                        onChange={(e) => update(key, e.target.value)}
                        rows={3}
                        className="w-full rounded-sm border border-[var(--hairline)] bg-transparent px-3 py-2 text-[var(--cream)] outline-none focus:border-gold"
                      />
                    ) : (
                      <input
                        type="text"
                        value={values[key]}
                        onChange={(e) => update(key, e.target.value)}
                        className="w-full rounded-sm border border-[var(--hairline)] bg-transparent px-3 py-2 text-[var(--cream)] outline-none focus:border-gold"
                      />
                    )}
                  </label>
                ))}
            </div>
          </section>
        ))}
      </main>

      <div className="fixed inset-x-0 bottom-0 border-t border-[var(--hairline)] bg-[var(--bg)]/95 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
          <p className="text-sm text-[var(--cream)]/60">
            {status === "saved" && "Saved — changes are live now."}
            {status === "error" && <span className="text-rust">{error}</span>}
          </p>
          <button
            onClick={handleSave}
            disabled={status === "saving"}
            className="rounded-full bg-gold px-7 py-3 text-sm font-semibold tracking-wide text-[var(--bg)] transition hover:brightness-110 disabled:opacity-60"
          >
            {status === "saving" ? "Saving…" : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}
