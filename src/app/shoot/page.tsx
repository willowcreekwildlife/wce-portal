import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { getMedia } from "@/lib/media";
import { getContent } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "South Dakota Sporting Clays, Skeet & Trap Range",
  description:
    "Sporting clays, skeet, 5-stand, trap, long range, and rimfire shooting near Pierre & Fort Pierre, South Dakota. 10-station course from $28. Since 1989.",
};

const COURSES = [
  {
    title: "Sporting Clays",
    tagline: "Golf with a shotgun.",
    body: "Ten stations winding through the South Dakota prairie, each simulating the flight of a bird. Every round is different — automatic trap machines at every station, activated at the push of a button.",
  },
  {
    title: "Skeet",
    tagline: "Classic fields, every skill level.",
    body: "Two houses, crossing birds — great for beginners and competitors alike, tackling high and low flying targets from 10 different positions.",
  },
  {
    title: "5-Stand",
    tagline: "Fast-paced, and a favorite for groups.",
    body: "Multiple target presentations from five different stands — six to eighteen strategically placed clay target throwers.",
  },
  {
    title: "Trap",
    tagline: "One house, varying angles.",
    body: "One oscillating trap throws a target at a consistent height but unknown angle within a 34-degree arc. Classic, fast, and demanding.",
  },
  {
    title: "Long Range & Rimfire",
    tagline: "Stretch your distance.",
    body: "Long-range and ultra long-range rifle, plus .22 rimfire competitions, for shooters who want to test their range.",
  },
];

export default async function ShootPage() {
  const [content, media] = await Promise.all([getContent(), getMedia()]);
  const RATES: [string, string][] = [
    ["Sporting Clays", content["shoot.rate.clays"]],
    ["5-Stand", content["shoot.rate.5stand"]],
    ["Skeet", content["shoot.rate.skeet"]],
    ["Trap", content["shoot.rate.trap"]],
  ];
  return (
    <>
      <PageHero
        eyebrow="Shooting Sports"
        title="Where the Midwest comes to shoot."
        subtitle="Since 1989, Willow Creek has been where South Dakota comes to shoot — sporting clays, skeet, trap, 5-stand, long range, and rimfire."
        img={media.shootAerial}
        alt="Aerial view of the 5-stand and sporting clays course at Willow Creek Wildlife"
        focusY={45}
      />

      <section className="border-b border-[var(--hairline)] bg-[var(--bg)]">
        <div className="mx-auto max-w-4xl px-6 py-24">
          <p className="text-[var(--cream)]/80">
            Willow Creek Sporting Clays offers an exhilarating experience
            that mimics the thrill of a real hunt. Whether you&rsquo;re an
            experienced hunter, a seasoned sporting clay shooter, or just
            starting out, our course provides the perfect backdrop for your
            skill level — test out new firearms, sharpen shooting skills,
            get ready for pheasant season, or simply have fun.
          </p>
          <p className="mt-4 text-sm text-[var(--cream)]/60">
            Golf carts available for rent. Ammo, ear protection, merchandise,
            snacks, and drinks available for purchase from the lodge.
          </p>
        </div>
      </section>

      <section className="border-b border-[var(--hairline)] bg-[var(--bg-alt)]">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-gold uppercase">
            Disciplines
          </p>
          <div className="grid gap-6 sm:grid-cols-2">
            {COURSES.map((c) => (
              <div key={c.title} className="rounded-sm border border-[var(--hairline)] p-6">
                <h3 className="font-serif text-xl text-gold">{c.title}</h3>
                <p className="mt-1 text-sm text-[var(--cream)]/50 italic">{c.tagline}</p>
                <p className="mt-3 text-sm text-[var(--cream)]/70">{c.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-sm border border-gold/40 bg-gold/5 p-8">
            <p className="text-xs font-semibold tracking-[0.25em] text-gold uppercase">Rates</p>
            <dl className="mt-4 grid gap-3 sm:grid-cols-2">
              {RATES.map(([name, price]) => (
                <div key={name} className="flex items-baseline justify-between gap-4 border-b border-[var(--hairline)] pb-2">
                  <dt className="text-[var(--cream)]/80">{name}</dt>
                  <dd className="font-serif text-gold">{price}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-sm text-[var(--cream)]/70">
              Corporate &amp; group packages available — we&rsquo;ll work with
              you to build a custom package, shooting, lunch, and lodging all
              on one property.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--hairline)] bg-[var(--bg)]">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-24 md:grid-cols-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={media.shootGroup}
            alt="Group shooting sporting clays at Willow Creek Wildlife"
            className="aspect-[4/3] w-full rounded-sm object-cover"
          />
          <div>
            <h2 className="font-serif text-3xl text-[var(--cream)] sm:text-4xl">
              Leagues &amp; tournaments
            </h2>
            <p className="mt-4 text-[var(--cream)]/75">
              Willow Creek hosts premier sporting clays shoots, seasonal
              leagues, and major shooting events in central South Dakota —
              including the annual Dakota Blast and the South Dakota State
              Skeet &amp; 5-Stand Tournament. See the{" "}
              <Link href="/events" className="text-gold underline underline-offset-4">
                full calendar
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--hairline)] bg-[var(--bg-alt)]">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-24 md:grid-cols-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={media.shootNextGen}
            alt="Families and youth shooters gathered inside the Willow Creek lodge"
            className="aspect-[4/3] w-full rounded-sm object-cover md:order-2"
          />
          <div>
            <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-gold uppercase">
              Community
            </p>
            <h2 className="font-serif text-3xl text-[var(--cream)] sm:text-4xl">
              Growing the next generation.
            </h2>
            <p className="mt-6 text-[var(--cream)]/75">
              Giving back is part of the culture here. Willow Creek hosts
              fundraiser hunts and shoots for groups like Pierre Jr. Shooters
              and Lake Sharp Hunt Safe — because passing the tradition on is
              just as important as the sport itself.
            </p>
            <p className="mt-4 text-[var(--cream)]/75">
              Interested in holding a fundraising shoot at Willow Creek?
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[var(--bg)]">
        <div className="mx-auto max-w-3xl px-6 py-24 text-center">
          <h2 className="font-serif text-3xl text-[var(--cream)] sm:text-4xl">
            Come sharpen your aim
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="tel:+16052233154"
              className="rounded-full bg-gold px-7 py-3 text-sm font-semibold tracking-wide text-[var(--bg)] transition hover:brightness-110"
            >
              Call 605.223.3154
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
