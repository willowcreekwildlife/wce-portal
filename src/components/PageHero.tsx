export default function PageHero({
  eyebrow,
  title,
  subtitle,
  img,
  alt,
  // Vertical focal point as a % from the top of the source image — tuned
  // per photo by test-cropping at the banner's actual aspect ratio, since
  // pure "top" (0%) crops out the subject entirely on tall source photos.
  focusY = 30,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  img: string;
  alt: string;
  focusY?: number;
}) {
  return (
    <section className="relative flex h-[60vh] min-h-[420px] items-end">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={img}
        alt={alt}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: `center ${focusY}%` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-[var(--bg)]/50 to-black/20" />
      <div className="relative mx-auto w-full max-w-6xl px-6 pb-14">
        <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-gold uppercase">{eyebrow}</p>
        <h1 className="max-w-2xl font-serif text-4xl leading-[1.1] font-semibold text-[var(--cream)] sm:text-5xl md:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-xl text-[var(--cream)]/80">{subtitle}</p>
      </div>
    </section>
  );
}
