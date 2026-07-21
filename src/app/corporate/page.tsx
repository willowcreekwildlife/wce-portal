import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { getMedia } from "@/lib/media";
import { getContent } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Corporate Pheasant Hunts & Retreats in South Dakota",
  description:
    "Corporate hunting retreats, team-building packages, and a nine-hole prairie golf course unlike anything else in South Dakota — sand greens and porcelain-trophy targets near Pierre, SD.",
};

const OCCASIONS = [
  "Corporate events and business retreats",
  "Family reunions",
  "Weddings and rehearsal dinners",
  "Church gatherings",
  "Company and family retreats",
];

export default async function CorporatePage() {
  const [content, media] = await Promise.all([getContent(), getMedia()]);
  const CLAYS_GOLF: [string, string][] = [
    ["Up to 10 guests", content["corporate.golf.10"]],
    ["Up to 20 guests", content["corporate.golf.20"]],
    ["Up to 30 guests", content["corporate.golf.30"]],
    ["Up to 40 guests", content["corporate.golf.40"]],
  ];
  const CLAYS_HUNT: [string, string][] = [
    ["Up to 6 guests", content["corporate.hunt.6"]],
    ["Up to 10 guests", content["corporate.hunt.10"]],
    ["Up to 15 guests", content["corporate.hunt.15"]],
  ];
  const A_LA_CARTE: [string, string][] = [
    ["Sporting Clays (50)", content["corporate.alacarte.clays"]],
    ["9 Holes Golf", content["corporate.alacarte.golf"]],
    ["Pheasant Hunt", content["corporate.alacarte.hunt"]],
  ];
  const CATERING: [string, string][] = [
    ["Clubhouse Lunch", content["corporate.catering.lunch"]],
    ["Dinner", content["corporate.catering.dinner"]],
    ["Premium Steakhouse", content["corporate.catering.steakhouse"]],
  ];
  return (
    <>
      <PageHero
        eyebrow="Corporate &amp; Group Events"
        title="Connect. Compete. Celebrate."
        subtitle="Fully customizable corporate bundles and shooting packages — 9 holes, sand greens, and targets you won't believe."
        img={media.golf}
        alt="Prairie golf course at Willow Creek Wildlife"
      />

      <section className="border-b border-[var(--hairline)] bg-[var(--bg)]">
        <div className="mx-auto max-w-4xl px-6 py-24">
          <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-gold uppercase">
            South Dakota&rsquo;s Most Unique 9 Holes
          </p>
          <h2 className="font-serif text-3xl text-[var(--cream)] sm:text-4xl">Prairie Golf</h2>
          <p className="mt-6 text-[var(--cream)]/80">
            Forget everything you know about golf. Willow Creek&rsquo;s
            nine-hole novelty course plays through native prairie grass
            fairways with authentic western sand greens — and the targets are
            novelty porcelain trophies. Think toilets. Grills. Bathtubs.
            It&rsquo;s competitive, it&rsquo;s challenging, and it&rsquo;s
            unlike anything else in South Dakota.
          </p>
        </div>
      </section>

      <section className="border-b border-[var(--hairline)] bg-[var(--bg-alt)]">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-gold uppercase">
            Estimated Rates
          </p>
          <h2 className="font-serif text-3xl text-[var(--cream)] sm:text-4xl">
            Clays + Prairie Golf
          </h2>
          <p className="mt-4 max-w-2xl text-[var(--cream)]/70">
            Start your day with a round of sporting clays for high-energy
            competition. Stop for lunch or meetings, then end with one of
            South Dakota&rsquo;s most unique 9 holes. Fully customizable to
            include 5-Stand, catered lunch, or whatever your group needs.
            Lodging available but not included.
          </p>
          <dl className="mt-8 grid gap-3 sm:grid-cols-2">
            {CLAYS_GOLF.map(([tier, price]) => (
              <div
                key={tier}
                className="flex items-baseline justify-between gap-4 rounded-sm border border-[var(--hairline)] px-5 py-3"
              >
                <dt className="text-[var(--cream)]/80">{tier}</dt>
                <dd className="font-serif text-xl text-gold">{price}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-b border-[var(--hairline)] bg-[var(--bg)]">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-gold uppercase">
            Estimated Rates
          </p>
          <h2 className="font-serif text-3xl text-[var(--cream)] sm:text-4xl">
            Clays + Pheasant Hunt
          </h2>
          <p className="mt-4 max-w-2xl text-[var(--cream)]/70">
            The signature lodge experience — a favorite for small to medium
            teams. Morning sporting clays warm-up followed by a fully guided
            afternoon pheasant hunt. Lunch included.
          </p>
          <dl className="mt-8 grid gap-3 sm:grid-cols-3">
            {CLAYS_HUNT.map(([tier, price]) => (
              <div
                key={tier}
                className="flex items-baseline justify-between gap-4 rounded-sm border border-[var(--hairline)] px-5 py-3"
              >
                <dt className="text-[var(--cream)]/80">{tier}</dt>
                <dd className="font-serif text-xl text-gold">{price}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 grid gap-10 sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold tracking-[0.25em] text-gold uppercase">
                A La Carte Adventures
              </p>
              <p className="mt-2 text-sm text-[var(--cream)]/60">Per person rates</p>
              <dl className="mt-4 space-y-2">
                {A_LA_CARTE.map(([name, price]) => (
                  <div key={name} className="flex items-baseline justify-between gap-4 border-b border-[var(--hairline)] pb-2">
                    <dt className="text-[var(--cream)]/80">{name}</dt>
                    <dd className="font-serif text-gold">{price}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.25em] text-gold uppercase">
                Catering Service
              </p>
              <p className="mt-2 text-sm text-[var(--cream)]/60">
                Available to groups of 8 or more
              </p>
              <dl className="mt-4 space-y-2">
                {CATERING.map(([name, price]) => (
                  <div key={name} className="flex items-baseline justify-between gap-4 border-b border-[var(--hairline)] pb-2">
                    <dt className="text-[var(--cream)]/80">{name}</dt>
                    <dd className="font-serif text-gold">{price}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--hairline)] bg-[var(--bg)]">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-24 md:grid-cols-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={media.corporateMeeting}
            alt="Corporate team meeting inside the Willow Creek Wildlife lodge"
            className="aspect-[4/3] w-full rounded-sm object-cover"
          />
          <div>
            <h2 className="font-serif text-3xl text-[var(--cream)] sm:text-4xl">
              Real teams get real work done here
            </h2>
            <p className="mt-4 text-[var(--cream)]/75">
              The great room doubles as a meeting space — big enough for a
              full agenda, comfortable enough that nobody&rsquo;s checking
              the clock. Run the meeting, then run the course.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--hairline)] bg-[var(--bg-alt)]">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-24 md:grid-cols-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={media.groupOutdoors}
            alt="Group event at Willow Creek Wildlife"
            className="aspect-[4/3] w-full rounded-sm object-cover object-top"
          />
          <div>
            <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-gold uppercase">
              Plan Your Next Event
            </p>
            <h2 className="font-serif text-3xl text-[var(--cream)] sm:text-4xl">
              A venue for every occasion
            </h2>
            <ul className="mt-6 space-y-3">
              {OCCASIONS.map((o) => (
                <li key={o} className="flex gap-3 text-[var(--cream)]/80">
                  <span className="text-gold">&#10022;</span>
                  {o}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-[var(--cream)]/60">
              South Dakota hospitality served with your taste in mind — from
              casual clubhouse lunches to gourmet multi-course prime rib
              dinners overlooking the prairie grass fairways. Gratuity is
              never expected but always appreciated.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[var(--bg)]">
        <div className="mx-auto max-w-3xl px-6 py-24 text-center">
          <h2 className="font-serif text-3xl text-[var(--cream)] sm:text-4xl">
            Bring your group
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="tel:+16052233154"
              className="rounded-full bg-gold px-7 py-3 text-sm font-semibold tracking-wide text-[var(--bg)] transition hover:brightness-110"
            >
              Book Your Event: 605.223.3154
            </a>
            <Link
              href="/contact"
              className="rounded-full border border-[var(--cream)]/30 px-7 py-3 text-sm font-semibold tracking-wide text-[var(--cream)] transition hover:border-gold hover:text-gold"
            >
              Send an Inquiry
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
