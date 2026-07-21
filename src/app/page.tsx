import Link from "next/link";
import { getMedia } from "@/lib/media";
import { getContent } from "@/lib/content";

export const dynamic = "force-dynamic";

function pillars(media: Awaited<ReturnType<typeof getMedia>>) {
  return [
    {
      href: "/hunt",
      eyebrow: "Upland Hunting",
      title: "Wild birds. Real ground.",
      body: "Pheasant, sharptail grouse, prairie chicken, and geese, hunted across miles of creek bottoms and native prairie.",
      img: media.hunt,
      alt: "Guided pheasant hunt at Willow Creek Wildlife",
    },
    {
      href: "/shoot",
      eyebrow: "Shooting Sports",
      title: "Forty years sharpening aim.",
      body: "Sporting clays, skeet, trap, 5-stand, long range, and rimfire — a course built to feel like the real hunt.",
      img: media.shoot,
      alt: "Sporting clays shooter at Willow Creek Wildlife",
    },
    {
      href: "/corporate",
      eyebrow: "Corporate & Prairie Golf",
      title: "9 holes. Sand greens. Toilets.",
      body: "Group outings, retreats, and a novelty prairie golf course unlike anything else in South Dakota.",
      img: media.golf,
      alt: "Prairie golf course at Willow Creek Wildlife",
    },
    {
      href: "/lodging",
      eyebrow: "Stay the Night",
      title: "Wake up in the middle of it.",
      body: "A lodge that sleeps 14, sitting right between the skeet range and the clay courses. Open year-round.",
      img: media.lodgeExterior,
      alt: "Willow Creek Wildlife lodge exterior",
    },
  ];
}

const TESTIMONIALS = [
  "The unexpected beauty of this property caught us all off guard. This was a great experience from top to bottom by a team of folks that clearly know what they're doing. Guides, dogs, target shooting — this is a hunter's paradise.",
  "Went and shot some sporting clays. The people running the place were super helpful and kind. The course was fun and I will definitely be back!",
  "This place is awesome! Great family owned lodge, good food and great hunting. You feel like you have known the owners and guides for ten years.",
];

export default async function Home() {
  const [content, media] = await Promise.all([getContent(), getMedia()]);
  return (
    <>
      <Hero headline={content["hero.headline"]} subhead={content["hero.subhead"]} media={media} />
      <Heritage media={media} />
      <PillarGrid media={media} />
      <Reset media={media} />
      <Stories />
      <FinalCta />
    </>
  );
}

function Hero({
  headline,
  subhead,
  media,
}: {
  headline: string;
  subhead: string;
  media: Awaited<ReturnType<typeof getMedia>>;
}) {
  return (
    <section className="relative flex h-screen min-h-[640px] items-end overflow-hidden">
      <video
        className="absolute inset-0 h-full w-full object-cover object-top"
        src={media.heroVideo}
        poster={media.hero}
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-[var(--bg)]/40 to-black/30" />
      <div className="relative mx-auto w-full max-w-6xl px-6 pb-20">
        <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-gold uppercase">
          Fort Pierre, South Dakota — Since 1979
        </p>
        <h1 className="max-w-3xl font-serif text-5xl leading-[1.05] font-semibold text-[var(--cream)] sm:text-6xl md:text-7xl">
          {headline}
        </h1>
        <p className="mt-6 max-w-xl text-lg text-[var(--cream)]/80">{subhead}</p>
        <div className="mt-9 flex flex-wrap gap-4">
          <Link
            href="/contact"
            className="rounded-full bg-gold px-7 py-3 text-sm font-semibold tracking-wide text-[var(--bg)] transition hover:brightness-110"
          >
            Book Your Hunt
          </Link>
          <Link
            href="/hunt"
            className="rounded-full border border-[var(--cream)]/30 px-7 py-3 text-sm font-semibold tracking-wide text-[var(--cream)] transition hover:border-gold hover:text-gold"
          >
            See What&rsquo;s Here
          </Link>
        </div>
      </div>
    </section>
  );
}

function Heritage({ media }: { media: Awaited<ReturnType<typeof getMedia>> }) {
  return (
    <section className="border-b border-[var(--hairline)] bg-[var(--bg)]">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 py-24 md:grid-cols-2 md:items-center">
        <div>
          <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-gold uppercase">
            Our Heritage
          </p>
          <h2 className="font-serif text-4xl font-semibold text-[var(--cream)] sm:text-5xl">
            Since 1979.
          </h2>
          <p className="mt-6 text-[var(--cream)]/75">
            Willow Creek Wildlife started putting hunters on birds long
            before South Dakota&rsquo;s preserve scene took shape — back when
            this was simply good ground, good dogs, and a family willing to
            share both. In 1989 we added sporting clays and never looked
            back. Four decades later, we&rsquo;re still family-run, still
            guiding by hand, and still measuring success the same way we
            always have: by whether you want to come back.
          </p>
          <dl className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              ["1979", "Established"],
              ["13,000", "Acres"],
              ["4", "Decades guiding"],
              ["100%", "Family owned"],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="font-serif text-3xl text-gold">{n}</dt>
                <dd className="mt-1 text-xs tracking-wide text-[var(--cream)]/60 uppercase">
                  {l}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={media.heritage}
          alt="Open South Dakota prairie at Willow Creek Wildlife"
          className="aspect-[4/3] w-full rounded-sm object-cover"
        />
      </div>
    </section>
  );
}

function PillarGrid({ media }: { media: Awaited<ReturnType<typeof getMedia>> }) {
  return (
    <section className="border-b border-[var(--hairline)] bg-[var(--bg-alt)]">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-gold uppercase">
          What&rsquo;s Here
        </p>
        <h2 className="font-serif text-4xl font-semibold text-[var(--cream)] sm:text-5xl">
          Hunt. Shoot. Golf. Stay.
        </h2>
        <div className="mt-14 grid gap-8 sm:grid-cols-2">
          {pillars(media).map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className="group block overflow-hidden rounded-sm border border-[var(--hairline)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.img}
                  alt={p.alt}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  style={{ objectPosition: "center 30%" }}
                />
              </div>
              <div className="p-6">
                <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
                  {p.eyebrow}
                </p>
                <h3 className="mt-2 font-serif text-2xl text-[var(--cream)]">{p.title}</h3>
                <p className="mt-2 text-sm text-[var(--cream)]/70">{p.body}</p>
                <span className="mt-4 inline-block text-sm text-gold">Learn more &rarr;</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reset({ media }: { media: Awaited<ReturnType<typeof getMedia>> }) {
  return (
    <section className="border-b border-[var(--hairline)] bg-[var(--bg)]">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-32 md:grid-cols-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={media.resetFirepit}
          alt="Guests gathered around the fire pit at dusk at Willow Creek Wildlife"
          className="aspect-[4/3] w-full rounded-sm object-cover"
        />
        <div>
          <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-gold uppercase">
            Why People Come Back
          </p>
          <h2 className="font-serif text-4xl font-semibold text-[var(--cream)] sm:text-5xl">
            This is a place to reset.
          </h2>
          <p className="mt-8 text-lg text-[var(--cream)]/75">
            Not every trip needs an itinerary. Some just need open sky, good
            company, and a fire that burns long enough to say everything you
            came here to say. Willow Creek isn&rsquo;t built for the fast
            version of a vacation — it&rsquo;s built for the version you
            actually remember.
          </p>
          <p className="mt-4 font-serif text-xl text-gold italic">
            Come find out what a real reset feels like. We&rsquo;ll have the
            birds, the clays, and the quiet ready.
          </p>
        </div>
      </div>
    </section>
  );
}

function Stories() {
  return (
    <section className="border-b border-[var(--hairline)] bg-[var(--bg-alt)]">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-gold uppercase">
          In Their Words
        </p>
        <h2 className="font-serif text-4xl font-semibold text-[var(--cream)] sm:text-5xl">
          The kind of trip people talk about for years.
        </h2>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {TESTIMONIALS.map((quote, i) => (
            <blockquote
              key={i}
              className="rounded-sm border border-[var(--hairline)] p-8 text-[var(--cream)]/80"
            >
              <span className="font-serif text-4xl text-gold">&ldquo;</span>
              <p className="mt-2">{quote}</p>
              <footer className="mt-6 text-xs tracking-wide text-[var(--cream)]/50 uppercase">
                — Guest at Willow Creek
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="bg-[var(--bg)]">
      <div className="mx-auto max-w-3xl px-6 py-32 text-center">
        <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-gold uppercase">
          Plan Your Visit
        </p>
        <h2 className="font-serif text-4xl font-semibold text-[var(--cream)] sm:text-5xl">
          Ready to write your story?
        </h2>
        <p className="mt-6 text-[var(--cream)]/75">
          West of Fort Pierre, South Dakota. Send us an inquiry and we&rsquo;ll
          help you build the trip.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href="/contact"
            className="rounded-full bg-gold px-7 py-3 text-sm font-semibold tracking-wide text-[var(--bg)] transition hover:brightness-110"
          >
            Send an Inquiry
          </Link>
          <a
            href="tel:+16052233154"
            className="rounded-full border border-[var(--cream)]/30 px-7 py-3 text-sm font-semibold tracking-wide text-[var(--cream)] transition hover:border-gold hover:text-gold"
          >
            Call 605.223.3154
          </a>
        </div>
      </div>
    </section>
  );
}
