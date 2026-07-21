import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { getMedia } from "@/lib/media";
import { getContent } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Guided Pheasant Hunting Near Pierre, SD",
  description:
    "Guided pheasant, grouse, and big game hunts near Pierre & Fort Pierre, South Dakota. Day rates from $550, all-inclusive packages from $2,250. 13,000 acres, dedicated guides, Labrador retrievers.",
};

const HUNTS = [
  {
    title: "Small Game",
    body: "Pheasant, sharptail grouse, prairie chicken, and geese, across miles of creekside cover and rolling prairie hills.",
  },
  {
    title: "Big Game",
    body: "Guided whitetail deer, mule deer, and antelope hunts on land that's been carefully managed for wildlife for over four decades.",
  },
  {
    title: "Combination Hunts",
    body: "Ducks and geese early, then grouse and pheasant the rest of the day — blending waterfowl and upland game into one action-packed hunt.",
  },
];

function dayRates(content: Awaited<ReturnType<typeof getContent>>) {
  return [
    {
      title: "3-Bird Pheasant Hunt",
      price: content["hunt.rate.3bird"],
      note: "+ $100 for groups under 5",
      body: "Our standard preserve hunt across 13,000 pristine acres — a focused, high-energy single-species hunt.",
    },
    {
      title: "Pheasant / Grouse Combo",
      price: content["hunt.rate.grousecombo"],
      note: "+ $100 for groups under 5",
      body: "Diverse upland action featuring both ringneck pheasant and sharptail grouse.",
    },
    {
      title: "Pheasant / Prairie Dog",
      price: content["hunt.rate.dogcombo"],
      note: "+ $100 for groups under 5",
      body: "Morning upland bird hunting followed by an afternoon of high-volume varmint shooting.",
    },
  ];
}

const PACKAGE_INCLUDES = [
  "Pierre Airport transportation",
  "Premium lodge accommodations (sleeps 14)",
  "Full prepared meal service",
  "Professional guides & Labrador retrievers",
  "Daily bird cleaning",
  "1 round of sporting clays",
];

const WHY = [
  "Private group hunting experiences",
  "Dedicated guides and trained hunting dogs",
  "Flexible hunt packages with or without lodging",
  "Sporting clays and warm-up shooting onsite",
  "Firepit, grills, and relaxed post-hunt atmosphere",
  "Central South Dakota location near Pierre",
];

export default async function HuntPage() {
  const [content, media] = await Promise.all([getContent(), getMedia()]);
  const DAY_RATES = dayRates(content);
  return (
    <>
      <PageHero
        eyebrow="Upland &amp; Big Game Hunting"
        title="Wild birds. Real ground. No shortcuts."
        subtitle="Private guided hunts near Pierre, South Dakota, built for small groups and corporate outings — not a crowded lodge hunt."
        img={media.hunt}
        alt="Guided pheasant hunt at Willow Creek Wildlife"
      />

      <section className="border-b border-[var(--hairline)] bg-[var(--bg)]">
        <div className="mx-auto max-w-4xl px-6 py-24">
          <p className="text-[var(--cream)]/80">
            Willow Creek Wildlife offers private guided pheasant hunts in
            central South Dakota near Pierre, delivering an authentic upland
            hunting experience designed for small groups and corporate
            outings. Our hunts focus on dedicated guides, experienced dogs,
            and carefully managed fields to create a personalized experience
            that goes beyond a traditional lodge hunt.
          </p>
          <p className="mt-4 text-[var(--cream)]/80">
            Whether you&rsquo;re planning a weekend hunt with friends, a
            corporate retreat, or a veteran group outing, our goal is simple:
            provide a high-quality hunt where your group has space,
            attention, and opportunity.
          </p>
        </div>
      </section>

      <section className="border-b border-[var(--hairline)] bg-[var(--bg)]">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-24 md:grid-cols-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={media.huntGroup}
            alt="Group of hunters gathered at Willow Creek Wildlife at dusk"
            className="aspect-[4/3] w-full rounded-sm object-cover"
          />
          <div>
            <h2 className="font-serif text-3xl text-[var(--cream)] sm:text-4xl">
              Built for the group you actually bring
            </h2>
            <p className="mt-4 text-[var(--cream)]/75">
              Weekend crews, corporate teams, veteran groups — the hunt is
              only half of it. The rest happens back at the lodge, gear off,
              stories starting, the next round already being planned.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--hairline)] bg-[var(--bg-alt)]">
        <div className="mx-auto grid max-w-6xl gap-14 px-6 py-24 md:grid-cols-2 md:items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={media.huntDog}
            alt="Hunting dog retrieving pheasant at Willow Creek Wildlife"
            className="aspect-[4/5] w-full rounded-sm object-cover"
          />
          <div>
            <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-gold uppercase">
              Why Willow Creek
            </p>
            <ul className="mt-4 space-y-3">
              {WHY.map((w) => (
                <li key={w} className="flex gap-3 text-[var(--cream)]/80">
                  <span className="text-gold">&#10022;</span>
                  {w}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--hairline)] bg-[var(--bg)]">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <h2 className="font-serif text-3xl text-[var(--cream)] sm:text-4xl">
            Book a hunt with us
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {HUNTS.map((h) => (
              <Link
                key={h.title}
                href="/plan-your-hunt"
                className="group rounded-sm border border-[var(--hairline)] p-6 transition hover:border-gold/60"
              >
                <h3 className="font-serif text-xl text-gold">{h.title}</h3>
                <p className="mt-2 text-sm text-[var(--cream)]/70">{h.body}</p>
                <p className="mt-4 text-xs font-semibold tracking-[0.2em] text-gold uppercase opacity-0 transition group-hover:opacity-100">
                  Build this trip &rarr;
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--hairline)] bg-[var(--bg-alt)]">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-gold uppercase">
            Rates &amp; Packages
          </p>
          <h2 className="font-serif text-3xl text-[var(--cream)] sm:text-4xl">
            September 1 &ndash; March 31
          </h2>
          <p className="mt-4 max-w-2xl text-[var(--cream)]/70">
            Daily rates for a focused hunt, or go all-in with our all-inclusive
            package — lodging, meals, and guides included.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {DAY_RATES.map((r) => (
              <div key={r.title} className="rounded-sm border border-[var(--hairline)] p-6">
                <h3 className="font-serif text-xl text-[var(--cream)]">{r.title}</h3>
                <p className="mt-2 font-serif text-3xl text-gold">{r.price}</p>
                <p className="text-xs text-[var(--cream)]/50">{r.note}</p>
                <p className="mt-3 text-sm text-[var(--cream)]/70">{r.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-sm border border-gold/40 bg-gold/5 p-8">
            <p className="text-xs font-semibold tracking-[0.25em] text-gold uppercase">
              The Gold Standard
            </p>
            <div className="mt-2 flex flex-wrap items-baseline gap-3">
              <h3 className="font-serif text-2xl text-[var(--cream)]">
                All-Inclusive 3-Day / 4-Night
              </h3>
              <p className="font-serif text-3xl text-gold">{content["hunt.package.price"]}</p>
              <p className="text-xs text-[var(--cream)]/50">per person, full access</p>
            </div>
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {PACKAGE_INCLUDES.map((i) => (
                <li key={i} className="flex gap-2 text-sm text-[var(--cream)]/80">
                  <span className="text-gold">&#10003;</span>
                  {i}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs text-[var(--cream)]/50">
              Not included: South Dakota hunting license, ammunition, bird
              shipping/processing, shotgun, shells, clothing (please include
              orange for safety), footwear, and personal toiletries. Gratuity
              (18% suggested) is appreciated but never expected. Catering
              available for groups of 8 or more.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[var(--bg)]">
        <div className="mx-auto max-w-3xl px-6 py-24 text-center">
          <h2 className="font-serif text-3xl text-[var(--cream)] sm:text-4xl">
            Ready to build your hunt?
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/plan-your-hunt"
              className="rounded-full bg-gold px-7 py-3 text-sm font-semibold tracking-wide text-[var(--bg)] transition hover:brightness-110"
            >
              Plan Your Hunt
            </Link>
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
