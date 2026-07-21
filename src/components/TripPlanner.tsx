"use client";

import { useMemo, useState, type FormEvent } from "react";

type ExperienceType = "hunt" | "clays" | "lodge" | "package" | "corporate";

interface Card {
  key: string;
  name: string;
  priceLabel: string;
  included?: string;
  p5plus: number;
  pUnder5: number;
  type: ExperienceType;
}

const CARDS: Card[] = [
  { key: "pheasant", name: "Pheasant Hunt", priceLabel: "$550–$650/person/day", p5plus: 550, pUnder5: 650, type: "hunt" },
  { key: "combo_grouse", name: "Pheasant + Prairie Chicken or Grouse", priceLabel: "$650–$750/person/day", p5plus: 650, pUnder5: 750, type: "hunt" },
  { key: "combo_dog", name: "Pheasant + Prairie Dog", priceLabel: "$650–$750/person/day", p5plus: 650, pUnder5: 750, type: "hunt" },
  { key: "shoot", name: "Sporting Clays", priceLabel: "$28/person per round", p5plus: 28, pUnder5: 28, type: "clays" },
  { key: "lodge", name: "Lodging", priceLabel: "$100/person/night", p5plus: 100, pUnder5: 100, type: "lodge" },
  {
    key: "package",
    name: "All-Inclusive Package",
    priceLabel: "$2,250/person · 3 days/4 nights",
    included: "Includes guided hunts, lodging, all meals & transport",
    p5plus: 2250,
    pUnder5: 2250,
    type: "package",
  },
  { key: "corporate", name: "Corporate Event", priceLabel: "Custom pricing", p5plus: 0, pUnder5: 0, type: "corporate" },
];

const INCLUDED_IN_PACKAGE = new Set(["pheasant", "combo_grouse", "combo_dog", "lodge"]);

const ADDON_DEFS = [
  { key: "golf", name: "Prairie Golf", priceLabel: "$15/person · 9 holes", amount: 15 },
  { key: "clays_extra", name: "Extra Clay Round", priceLabel: "$28/person · 50 targets", amount: 28 },
];

const PARTY_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14];
const NIGHTS_OPTIONS = [0, 1, 2, 3, 4, 5, 6, 7];
const HUNTDAYS_OPTIONS = [1, 2, 3, 4, 5];

function calcItemSubtotal(card: Card, party: number, huntDays: number, nights: number): number {
  if (card.type === "corporate") return 0;
  if (card.type === "package") return card.p5plus * party;
  if (card.type === "lodge") return 100 * party * Math.max(nights, 1);
  if (card.type === "clays") return 28 * party;
  const rate = party >= 5 ? card.p5plus : card.pUnder5;
  return rate * party * huntDays;
}

function currency(n: number) {
  return `$${n.toLocaleString()}`;
}

type Status = "idle" | "submitting" | "success" | "error";

export default function TripPlanner() {
  const [step, setStep] = useState(1);
  const [selected, setSelected] = useState<Record<string, Card>>({});
  const [addons, setAddons] = useState<Record<string, { name: string; amount: number }>>({});
  const [party, setParty] = useState(5);
  const [huntDays, setHuntDays] = useState(1);
  const [nights, setNights] = useState(2);
  const [arrival, setArrival] = useState("");
  const [flex, setFlex] = useState("Flexible");

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [contactMethod, setContactMethod] = useState("Email");
  const [notes, setNotes] = useState("");

  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const items = Object.values(selected);
  const hasHunt = items.some((i) => i.type === "hunt");
  const packageSelected = Boolean(selected.package);
  const cateringVisible = party >= 8;

  const breakdown = useMemo(
    () => items.map((item) => ({ item, subtotal: calcItemSubtotal(item, party, huntDays, nights) })),
    [items, party, huntDays, nights],
  );

  const baseTotal = breakdown.reduce((s, b) => s + b.subtotal, 0);
  const addonTotal = Object.values(addons).reduce((s, a) => s + a.amount * party, 0);
  const total = baseTotal + addonTotal;
  const perPerson = total > 0 ? Math.round(total / party) : 0;

  function toggleCard(card: Card) {
    setSelected((prev) => {
      const next = { ...prev };
      if (next[card.key]) {
        delete next[card.key];
      } else {
        next[card.key] = card;
        if (card.key === "package") {
          for (const k of INCLUDED_IN_PACKAGE) delete next[k];
        }
      }
      return next;
    });
  }

  function toggleAddon(key: string, name: string, amount: number) {
    setAddons((prev) => {
      const next = { ...prev };
      if (next[key]) {
        delete next[key];
      } else {
        next[key] = { name, amount };
      }
      return next;
    });
  }

  function goToStep(next: number) {
    if (next === 2 && items.length === 0) {
      setErrorMessage("Please select at least one experience to continue.");
      return;
    }
    setErrorMessage("");
    setStep(next);
    if (typeof window !== "undefined") window.scrollTo(0, 0);
  }

  function calcLabel(item: Card): string {
    if (item.type === "hunt") {
      const rate = party >= 5 ? item.p5plus : item.pUnder5;
      return `$${rate} × ${party} people × ${huntDays} day(s)`;
    }
    if (item.type === "lodge") return `$100 × ${party} people × ${Math.max(nights, 1)} night(s)`;
    if (item.type === "clays") return `$28 × ${party} people (per round)`;
    if (item.type === "package") return `$2,250 × ${party} people · includes lodging & meals`;
    return "We'll build a custom quote";
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!firstName.trim()) {
      setErrorMessage("Please enter your first name.");
      return;
    }
    if (!email.trim()) {
      setErrorMessage("Please enter your email address.");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    const experiences =
      breakdown.map(({ item, subtotal }) => `${item.name}${subtotal > 0 ? ` — ${currency(subtotal)}` : " — Custom"}`).join(" | ") ||
      "None selected";
    const addonLines =
      Object.values(addons)
        .map((a) => `${a.name} (${currency(a.amount * party)})`)
        .join(", ") || "None";

    try {
      const res = await fetch("/api/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          preferredContact: contactMethod,
          experiences,
          partySize: `${party} people`,
          huntingDays: hasHunt ? `${huntDays} day(s)` : "N/A",
          nightsStaying: nights === 0 ? "Day trip" : `${nights} night(s)`,
          arrivalDate: arrival || "Flexible",
          dateFlexibility: flex,
          addons: addonLines,
          estimatedTotal: total > 0 ? `${currency(total)} est. (subject to change)` : "Contact for quote",
          notes: notes.trim() || "None",
        }),
      });

      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(body.error || "Something went wrong. Please try again or call 605.223.3154.");
      }

      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-sm border border-gold/40 bg-gold/10 p-10 text-center">
        <p className="font-serif text-2xl text-gold">Your plan is on its way.</p>
        <p className="mt-3 text-[var(--cream)]/70">
          We&rsquo;ll review your request and be in touch at{" "}
          <span className="text-gold">{email}</span> within one business day to confirm details.
        </p>
        <p className="mt-3 text-sm text-[var(--cream)]/60">
          Questions in the meantime? Call or text{" "}
          <a href="tel:6052233154" className="text-gold underline underline-offset-4">
            605.223.3154
          </a>
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Step indicator */}
      <div className="mb-10 flex items-center justify-center gap-2">
        {[1, 2, 3, 4].map((n, idx) => (
          <div key={n} className="flex items-center gap-2">
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs transition ${
                n === step
                  ? "border-gold bg-gold font-semibold text-[var(--bg)]"
                  : n < step
                    ? "border-gold text-gold"
                    : "border-[var(--hairline)] text-[var(--cream)]/40"
              }`}
            >
              {n}
            </div>
            {idx < 3 && <div className="h-px w-7 bg-[var(--hairline)]" />}
          </div>
        ))}
      </div>

      {errorMessage && (
        <p className="mb-6 rounded-sm border border-rust/50 bg-rust/10 px-4 py-3 text-center text-sm text-[var(--cream)]/90">
          {errorMessage}
        </p>
      )}

      {/* Step 1 */}
      {step === 1 && (
        <div className="rounded-sm border-t-2 border-gold bg-[var(--bg-alt)] p-6 sm:p-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
            Step 1 &mdash; What brings you out here?
          </p>
          <p className="mt-1 mb-6 text-sm text-[var(--cream)]/50 italic">
            Select everything that applies &mdash; you can choose more than one.
          </p>
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            {CARDS.map((card) => {
              const isSel = Boolean(selected[card.key]);
              const isDisabled = packageSelected && INCLUDED_IN_PACKAGE.has(card.key);
              return (
                <button
                  key={card.key}
                  type="button"
                  disabled={isDisabled}
                  onClick={() => toggleCard(card)}
                  className={`rounded-sm border p-4 text-center transition ${
                    isDisabled
                      ? "cursor-not-allowed border-[var(--hairline)] opacity-30"
                      : isSel
                        ? "border-gold bg-gold/10"
                        : "border-[var(--hairline)] hover:border-gold/60"
                  }`}
                >
                  <p className={`mb-1 text-[0.68rem] text-gold transition ${isSel ? "opacity-100" : "opacity-0"}`}>
                    &#10003; Selected
                  </p>
                  <p className="text-sm text-[var(--cream)]">{card.name}</p>
                  <p className="mt-1 text-xs text-gold">{card.priceLabel}</p>
                  {card.included && (
                    <p className="mt-1 text-[0.68rem] text-[var(--cream)]/50 italic">{card.included}</p>
                  )}
                </button>
              );
            })}
          </div>
          <div className="mt-8 flex">
            <button
              type="button"
              onClick={() => goToStep(2)}
              className="ml-auto rounded-full bg-gold px-7 py-3 text-sm font-semibold tracking-wide text-[var(--bg)] transition hover:brightness-110"
            >
              Next &rarr;
            </button>
          </div>
        </div>
      )}

      {/* Step 2 */}
      {step === 2 && (
        <div className="rounded-sm border-t-2 border-gold bg-[var(--bg-alt)] p-6 sm:p-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">Step 2 &mdash; Trip details</p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <SelectField label="Party size" value={party} onChange={(v) => setParty(Number(v))}>
              {PARTY_OPTIONS.map((p) => (
                <option key={p} value={p}>
                  {p} {p === 1 ? "person" : "people"}
                </option>
              ))}
            </SelectField>
            {hasHunt && (
              <SelectField label="Days of hunting" value={huntDays} onChange={(v) => setHuntDays(Number(v))}>
                {HUNTDAYS_OPTIONS.map((d) => (
                  <option key={d} value={d}>
                    {d} day{d > 1 ? "s" : ""}
                  </option>
                ))}
              </SelectField>
            )}
            <SelectField label="Nights staying" value={nights} onChange={(v) => setNights(Number(v))}>
              <option value={0}>Day trip (no overnight)</option>
              {NIGHTS_OPTIONS.slice(1).map((n) => (
                <option key={n} value={n}>
                  {n} night{n > 1 ? "s" : ""}
                </option>
              ))}
            </SelectField>
            <TextField
              label="Preferred arrival"
              value={arrival}
              onChange={setArrival}
              placeholder="e.g. Oct 10, 2026 or flexible"
            />
            <SelectField label="Date flexibility" value={flex} onChange={setFlex}>
              <option>Exact dates needed</option>
              <option>Within a week</option>
              <option>Flexible</option>
              <option>Not sure yet</option>
            </SelectField>
          </div>

          <div className="mt-6 rounded-sm border border-gold/40 bg-[var(--bg)] p-5">
            <div className="mb-3 flex items-baseline justify-between">
              <p className="text-[0.65rem] tracking-[0.14em] text-[var(--cream)]/50 uppercase">Estimated total</p>
              <p className="font-serif text-xl text-gold">{total > 0 ? `${currency(total)} est.` : "—"}</p>
            </div>
            {breakdown.map(({ item, subtotal }) => (
              <div key={item.key} className="flex items-baseline justify-between gap-3 border-t border-[var(--hairline)] py-1.5 text-sm">
                <span className="min-w-0 shrink-0 text-[var(--cream)]">{item.name}</span>
                <span className="hidden flex-1 truncate text-xs text-[var(--cream)]/50 sm:block">{calcLabel(item)}</span>
                <span className="shrink-0 text-gold">{subtotal > 0 ? currency(subtotal) : "TBD"}</span>
              </div>
            ))}
            <p className="mt-3 text-xs text-[var(--cream)]/50">
              Prices are per person. Hunt rates vary by party size (under 5 vs. 5+). All prices are estimates &mdash;
              subject to change and owner confirmation.
            </p>
          </div>

          <StepNav onBack={() => goToStep(1)} onNext={() => goToStep(3)} />
        </div>
      )}

      {/* Step 3 */}
      {step === 3 && (
        <div className="rounded-sm border-t-2 border-gold bg-[var(--bg-alt)] p-6 sm:p-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
            Step 3 &mdash; Add to your experience
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {ADDON_DEFS.map((a) => {
              const isSel = Boolean(addons[a.key]);
              return (
                <button
                  key={a.key}
                  type="button"
                  onClick={() => toggleAddon(a.key, a.name, a.amount)}
                  className={`flex items-start gap-3 rounded-sm border p-3 text-left transition ${
                    isSel ? "border-gold bg-gold/10" : "border-[var(--hairline)] hover:border-gold/60"
                  }`}
                >
                  <input type="checkbox" checked={isSel} readOnly className="mt-1 h-4 w-4 accent-[var(--gold)]" />
                  <div>
                    <p className="text-sm text-[var(--cream)]">{a.name}</p>
                    <p className="text-xs text-gold">{a.priceLabel}</p>
                  </div>
                </button>
              );
            })}
            {cateringVisible && (
              <button
                type="button"
                onClick={() => toggleAddon("catering", "Catering — Add to my plan", 0)}
                className={`flex items-start gap-3 rounded-sm border p-3 text-left transition ${
                  addons.catering ? "border-gold bg-gold/10" : "border-[var(--hairline)] hover:border-gold/60"
                }`}
              >
                <input type="checkbox" checked={Boolean(addons.catering)} readOnly className="mt-1 h-4 w-4 accent-[var(--gold)]" />
                <div>
                  <p className="text-sm text-[var(--cream)]">Catering &mdash; Add to my plan</p>
                  <p className="text-xs text-gold">Groups of 8+ · pricing discussed at booking</p>
                </div>
              </button>
            )}
          </div>
          {cateringVisible && (
            <p className="mt-4 text-xs text-[var(--cream)]/50 italic">
              Your group qualifies for catering. Check the box and Aimee will go over meal options and pricing when
              she confirms your trip.
            </p>
          )}
          <StepNav onBack={() => goToStep(2)} onNext={() => goToStep(4)} />
        </div>
      )}

      {/* Step 4 */}
      {step === 4 && (
        <form onSubmit={handleSubmit} className="rounded-sm border-t-2 border-gold bg-[var(--bg-alt)] p-6 sm:p-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
            Step 4 &mdash; Review &amp; send your plan
          </p>

          <div className="mt-6 rounded-sm border border-[var(--hairline)] bg-[var(--bg)] p-5">
            {breakdown.map(({ item, subtotal }) => (
              <div key={item.key} className="flex justify-between gap-3 border-b border-[var(--hairline)] py-2 text-sm last:border-b-0">
                <span className="text-[var(--cream)]/70">{item.name}</span>
                <span className="text-[var(--cream)]">{subtotal > 0 ? currency(subtotal) : "Custom quote"}</span>
              </div>
            ))}
            <div className="flex justify-between gap-3 border-b border-[var(--hairline)] py-2 text-sm">
              <span className="text-[var(--cream)]/70">Party size</span>
              <span className="text-[var(--cream)]">{party} people</span>
            </div>
            {hasHunt && (
              <div className="flex justify-between gap-3 border-b border-[var(--hairline)] py-2 text-sm">
                <span className="text-[var(--cream)]/70">Days of hunting</span>
                <span className="text-[var(--cream)]">{huntDays}</span>
              </div>
            )}
            <div className="flex justify-between gap-3 border-b border-[var(--hairline)] py-2 text-sm">
              <span className="text-[var(--cream)]/70">Nights staying</span>
              <span className="text-[var(--cream)]">{nights === 0 ? "Day trip" : `${nights} night(s)`}</span>
            </div>
            <div className="flex justify-between gap-3 border-b border-[var(--hairline)] py-2 text-sm">
              <span className="text-[var(--cream)]/70">Arrival</span>
              <span className="text-[var(--cream)]">{arrival || "Flexible"}</span>
            </div>
            <div className="flex justify-between gap-3 border-b border-[var(--hairline)] py-2 text-sm">
              <span className="text-[var(--cream)]/70">Flexibility</span>
              <span className="text-[var(--cream)]">{flex}</span>
            </div>
            {Object.values(addons).map((a) => (
              <div key={a.name} className="flex justify-between gap-3 border-b border-[var(--hairline)] py-2 text-sm">
                <span className="text-[var(--cream)]/70">{a.name}</span>
                <span className="text-[var(--cream)]">{currency(a.amount * party)}</span>
              </div>
            ))}
            <div className="flex items-baseline justify-between pt-3">
              <span className="text-xs tracking-[0.14em] text-gold uppercase">Estimated total</span>
              <span className="font-serif text-2xl text-gold">{total > 0 ? `${currency(total)} est.` : "Contact for quote"}</span>
            </div>
            <div className="flex items-baseline justify-between pt-1">
              <span className="text-xs tracking-[0.14em] text-[var(--cream)]/50 uppercase">Per person</span>
              <span className="text-gold">{perPerson > 0 ? `${currency(perPerson)} est.` : "—"}</span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[var(--cream)]/50">
              Prices are estimates and subject to change · Subject to availability and owner confirmation.
              <br />
              Gratuity (18% suggested) and hunting license not included · Catering priced separately.
            </p>
          </div>

          <div className="mt-6 rounded-sm border-l-4 border-gold bg-gold/10 p-4">
            <p className="text-sm text-gold/90">
              This is a <strong>plan request</strong>, not a booking. Aimee will review your plan and reach out to
              confirm availability, finalize pricing, and lock in your dates before anything is booked.
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <TextField label="First name *" value={firstName} onChange={setFirstName} />
            <TextField label="Last name" value={lastName} onChange={setLastName} />
            <TextField label="Email *" type="email" value={email} onChange={setEmail} />
            <TextField label="Phone" type="tel" value={phone} onChange={setPhone} />
            <div className="sm:col-span-2">
              <SelectField label="Preferred contact method" value={contactMethod} onChange={setContactMethod}>
                <option>Email</option>
                <option>Phone call</option>
                <option>Text message</option>
              </SelectField>
            </div>
            <div className="sm:col-span-2">
              <label className="block">
                <span className="mb-2 block text-xs font-semibold tracking-[0.2em] text-gold uppercase">
                  Anything else?
                </span>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  placeholder="Special requests, first-time hunter, accessibility needs, questions..."
                  className="w-full rounded-sm border border-[var(--hairline)] bg-transparent px-4 py-3 text-[var(--cream)] outline-none focus:border-gold"
                />
              </label>
            </div>
          </div>

          <div className="mt-8 flex gap-3">
            <button
              type="button"
              onClick={() => goToStep(3)}
              className="rounded-full border border-[var(--cream)]/30 px-6 py-3 text-sm font-semibold tracking-wide text-[var(--cream)] transition hover:border-gold hover:text-gold"
            >
              &larr; Back
            </button>
            <button
              type="submit"
              disabled={status === "submitting"}
              className="flex-1 rounded-full bg-gold px-7 py-3 text-sm font-semibold tracking-wide text-[var(--bg)] transition hover:brightness-110 disabled:opacity-60"
            >
              {status === "submitting" ? "Sending…" : "Send My Plan →"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

function StepNav({ onBack, onNext }: { onBack: () => void; onNext: () => void }) {
  return (
    <div className="mt-8 flex gap-3">
      <button
        type="button"
        onClick={onBack}
        className="rounded-full border border-[var(--cream)]/30 px-6 py-3 text-sm font-semibold tracking-wide text-[var(--cream)] transition hover:border-gold hover:text-gold"
      >
        &larr; Back
      </button>
      <button
        type="button"
        onClick={onNext}
        className="flex-1 rounded-full bg-gold px-7 py-3 text-sm font-semibold tracking-wide text-[var(--bg)] transition hover:brightness-110"
      >
        Next &rarr;
      </button>
    </div>
  );
}

function TextField({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold tracking-[0.2em] text-gold uppercase">{label}</span>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-sm border border-[var(--hairline)] bg-transparent px-4 py-3 text-[var(--cream)] outline-none focus:border-gold"
      />
    </label>
  );
}

function SelectField({
  label,
  value,
  onChange,
  children,
}: {
  label: string;
  value: string | number;
  onChange: (v: string) => void;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold tracking-[0.2em] text-gold uppercase">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-sm border border-[var(--hairline)] bg-transparent px-4 py-3 text-[var(--cream)] outline-none focus:border-gold"
      >
        {children}
      </select>
    </label>
  );
}
