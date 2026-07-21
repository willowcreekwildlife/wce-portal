import type { Metadata } from "next";
import { getMedia } from "@/lib/media";
import { faqSchema } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "FAQ — Pricing, Season & Visiting",
  description: "Common questions about pheasant hunting season, pricing, sporting clays, corporate events, and visiting Willow Creek Wildlife near Fort Pierre, SD.",
};

const FAQS = [
  {
    q: "How much does a guided pheasant hunt cost at Willow Creek Wildlife?",
    a: "Day hunts start at $550 for a 3-bird pheasant hunt (add $100 for groups under 5). Combination hunts (pheasant/grouse or pheasant/prairie dog) run $650. Our all-inclusive 3-day, 4-night package — lodging, meals, guides, airport transportation, and daily bird cleaning included — is $2,250 per person.",
  },
  {
    q: "When is pheasant hunting season in South Dakota at Willow Creek?",
    a: "Our guided hunting season runs September 1 through March 31. Sporting clays, skeet, trap, and prairie golf are available year-round.",
  },
  {
    q: "How many people does the lodge sleep?",
    a: "The lodge sleeps up to 14 guests across 7 bedrooms, sitting right between the skeet range and the sporting clay course. It's available year-round at $100 per person, per night.",
  },
  {
    q: "Is shooting open to the public?",
    a: "Yes. Willow Creek Wildlife is open to the public for sporting clays during regular operating hours. Reservations or scheduled times may be required for groups. Call 605.223.3154 or send us an inquiry.",
  },
  {
    q: "What do I need to bring for sporting clays?",
    a: "Shooters should bring a shotgun, eye and ear protection. Rental equipment, ammunition, and additional options may be available — please contact us ahead of your visit.",
  },
  {
    q: "Do you host corporate or business outings?",
    a: "Yes. We host corporate and business outings that may include sporting clays, seasonal pheasant hunts, prairie golf, catering options, lodging, and use of a small meeting space for groups looking to combine work and recreation.",
  },
  {
    q: "What activities are available at Willow Creek Wildlife?",
    a: "Activities include sporting clays, 5-stand, skeet and trap, pheasant, prairie chicken and grouse hunts (seasonal), prairie golf, and private group events, with food and lodging options available depending on the season and event type.",
  },
  {
    q: "Is Willow Creek Wildlife family owned?",
    a: "Yes. Willow Creek Wildlife has been family-run since 1979, currently owned and operated by Steve & Bob Stoeser, on 13,000 acres west of Fort Pierre, South Dakota.",
  },
];

export default async function FaqPage() {
  const media = await getMedia();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(FAQS)) }}
      />
      <section className="relative flex h-[40vh] min-h-[320px] items-end">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={media.heritage}
          alt="Willow Creek Wildlife prairie"
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-[var(--bg)]/60 to-black/20" />
        <div className="relative mx-auto w-full max-w-6xl px-6 pb-12">
          <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-gold uppercase">
            Good to Know
          </p>
          <h1 className="font-serif text-4xl font-semibold text-[var(--cream)] sm:text-5xl">
            Frequently Asked Questions
          </h1>
        </div>
      </section>

      <section className="bg-[var(--bg)]">
        <div className="mx-auto max-w-3xl px-6 py-24">
          <dl className="divide-y divide-[var(--hairline)]">
            {FAQS.map((f) => (
              <div key={f.q} className="py-8">
                <dt className="font-serif text-xl text-[var(--cream)]">{f.q}</dt>
                <dd className="mt-3 text-[var(--cream)]/70">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
