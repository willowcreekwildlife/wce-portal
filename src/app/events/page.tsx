import type { Metadata } from "next";
import Link from "next/link";
import { getMedia } from "@/lib/media";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "South Dakota Shooting Events & Tournaments",
  description: "Sporting clays leagues, the Dakota Blast, and South Dakota State Skeet & 5-Stand Tournament — the events calendar at Willow Creek Wildlife near Fort Pierre, SD.",
};

const EVENTS = [
  { date: "May 30", name: "HS State 5-Stand Tournament" },
  { date: "Jun 11–14", name: "Dakota Blast — $6K in Prizes & Trophies" },
  { date: "Jun 22", name: "Summer League Starts" },
  { date: "Jul 27", name: "State SCTP" },
  { date: "Aug 24", name: "Fall League Starts" },
  { date: "Sep 18–20", name: "SD State Skeet & 5-Stand Tournament" },
];

export default async function EventsPage() {
  const media = await getMedia();
  return (
    <>
      <section className="relative flex h-[40vh] min-h-[320px] items-end">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={media.groupOutdoors}
          alt="Group shooting event at Willow Creek Wildlife"
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-[var(--bg)]/60 to-black/20" />
        <div className="relative mx-auto w-full max-w-6xl px-6 pb-12">
          <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-gold uppercase">
            Mark Your Calendar
          </p>
          <h1 className="font-serif text-4xl font-semibold text-[var(--cream)] sm:text-5xl">
            Willow Creek, year-round.
          </h1>
        </div>
      </section>

      <section className="bg-[var(--bg)]">
        <div className="mx-auto max-w-4xl px-6 py-24">
          <ul className="divide-y divide-[var(--hairline)]">
            {EVENTS.map((e) => (
              <li
                key={e.name}
                className="flex flex-col gap-1 py-6 sm:flex-row sm:items-baseline sm:gap-8"
              >
                <span className="w-32 shrink-0 font-serif text-xl text-gold">{e.date}</span>
                <span className="text-[var(--cream)]/80">{e.name}</span>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-sm text-[var(--cream)]/50">
            Willow Creek proudly hosts the Dakota Blast and the South Dakota
            State Skeet &amp; 5-Stand Tournament annually, plus the South
            Dakota State Sporting Clay Tournament every three years. Have a
            question about an upcoming event?{" "}
            <Link href="/contact" className="text-gold underline underline-offset-4">
              Get in touch
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
