import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { getMedia } from "@/lib/media";
import { getContent } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "South Dakota Hunting Lodge Accommodations (Sleeps 14)",
  description:
    "A 7-bedroom South Dakota hunting lodge near Fort Pierre that sleeps 14, sitting between the skeet and sporting clay courses. Full kitchen, fire pit, $100/night, open year-round.",
};

const AMENITIES = [
  ["Essentials Provided", "Towels, sheets, blankets, linens, body wash, and shampoo"],
  ["Fully Equipped Kitchen", "Microwave, fridge, oven, coffee maker, toaster, bowls, plates, and silverware"],
  ["Outdoor Amenities", "Propane grill, smoker grill, and a fire pit for evening gatherings"],
  ["Entertainment", "Cornhole, lawn dice, television, and WiFi"],
];

export default async function LodgingPage() {
  const [content, media] = await Promise.all([getContent(), getMedia()]);
  return (
    <>
      <PageHero
        eyebrow="Stay the Night"
        title="Wake up in the middle of it."
        subtitle="Our lodge sits between the skeet and sporting clay courses, sleeps up to 14, and asks nothing of you but to settle in. Open year-round."
        img={media.lodgeExterior}
        alt="Willow Creek Wildlife lodge exterior"
      />

      <section className="border-b border-[var(--hairline)] bg-[var(--bg)]">
        <div className="mx-auto max-w-4xl px-6 py-24">
          <p className="text-[var(--cream)]/80">
            Escape to comfort and charm in our spacious lodge, nestled in the
            heart of pheasant country. Perfect for group getaways, our lodge
            offers breathtaking scenery and everything you need for a
            memorable stay. Wake up to scenic views, enjoy the tranquility of
            the countryside, and create lasting memories.
          </p>
          <dl className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              ["14", "Capacity"],
              ["7", "Bedrooms"],
              [content["lodging.rate"], "Per person / night"],
              ["Year-Round", "Availability"],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="font-serif text-2xl text-gold">{n}</dt>
                <dd className="mt-1 text-xs tracking-wide text-[var(--cream)]/60 uppercase">
                  {l}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-b border-[var(--hairline)] bg-[var(--bg-alt)]">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-24 md:grid-cols-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={media.lodgeLiving}
            alt="Sitting area inside the Willow Creek Wildlife lodge"
            className="aspect-[4/3] w-full rounded-sm object-cover"
          />
          <div>
            <h2 className="font-serif text-3xl text-[var(--cream)] sm:text-4xl">
              Amenities include
            </h2>
            <dl className="mt-6 space-y-6">
              {AMENITIES.map(([title, body]) => (
                <div key={title}>
                  <dt className="font-serif text-lg text-gold">{title}</dt>
                  <dd className="mt-1 text-sm text-[var(--cream)]/70">{body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--hairline)] bg-[var(--bg)]">
        <div className="mx-auto grid max-w-6xl gap-6 px-6 py-24 sm:grid-cols-2 lg:grid-cols-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={media.lodgeBedroom}
            alt="Bedroom inside the Willow Creek Wildlife lodge"
            className="aspect-[4/5] w-full rounded-sm object-cover"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={media.lodgeDining}
            alt="Another bedroom inside the Willow Creek Wildlife lodge"
            className="aspect-[4/5] w-full rounded-sm object-cover"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={media.lodgingFirepit}
            alt="Guests around the fire pit outside the Willow Creek Wildlife lodge"
            className="aspect-[4/5] w-full rounded-sm object-cover sm:col-span-2 lg:col-span-1"
          />
        </div>
      </section>

      <section className="bg-[var(--bg-alt)]">
        <div className="mx-auto max-w-3xl px-6 py-24 text-center">
          <h2 className="font-serif text-3xl text-[var(--cream)] sm:text-4xl">
            Your group. Your dates. Your adventure.
          </h2>
          <p className="mt-4 text-[var(--cream)]/70">
            The lodge sleeps 14, which means once it&rsquo;s booked, it&rsquo;s
            booked. Fall hunting weekends and summer shooting events go
            quickly — don&rsquo;t plan around it, lock it in.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="tel:+16052233154"
              className="rounded-full bg-gold px-7 py-3 text-sm font-semibold tracking-wide text-[var(--bg)] transition hover:brightness-110"
            >
              Call to Reserve
            </a>
            <Link
              href="/contact"
              className="rounded-full border border-[var(--cream)]/30 px-7 py-3 text-sm font-semibold tracking-wide text-[var(--cream)] transition hover:border-gold hover:text-gold"
            >
              Email Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
