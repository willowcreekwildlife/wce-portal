import type { Metadata } from "next";
import { getMedia } from "@/lib/media";
import ContactForm from "@/components/ContactForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact & Book Your Hunt",
  description: "Book a guided pheasant hunt, sporting clays round, corporate event, or lodge stay at Willow Creek Wildlife near Fort Pierre, SD. Call 605.223.3154.",
};

export default async function ContactPage() {
  const media = await getMedia();
  return (
    <>
      <section className="relative flex h-[40vh] min-h-[320px] items-end">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={media.lodgeExterior}
          alt="Willow Creek Wildlife lodge"
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-[var(--bg)]/60 to-black/20" />
        <div className="relative mx-auto w-full max-w-6xl px-6 pb-12">
          <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-gold uppercase">
            Plan Your Visit
          </p>
          <h1 className="font-serif text-4xl font-semibold text-[var(--cream)] sm:text-5xl">
            The door is open.
          </h1>
        </div>
      </section>

      <section className="bg-[var(--bg)]">
        <div className="mx-auto grid max-w-6xl gap-16 px-6 py-24 md:grid-cols-[1fr_320px]">
          <div>
            <h2 className="font-serif text-2xl text-[var(--cream)]">General inquiry?</h2>
            <p className="mt-2 mb-8 text-sm text-[var(--cream)]/60">
              We&rsquo;ll get back to you quickly.
            </p>
            <ContactForm />
          </div>

          <aside className="space-y-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
                Inquiries
              </p>
              <a href="tel:+16052233154" className="mt-3 block text-[var(--cream)]/80 hover:text-gold">
                605.223.3154
              </a>
              <a
                href="mailto:hunt@willowcreekwildlife.com"
                className="mt-1 block text-[var(--cream)]/80 hover:text-gold"
              >
                hunt@willowcreekwildlife.com
              </a>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
                Lodge / Clubhouse
              </p>
              <p className="mt-3 text-[var(--cream)]/80">
                20626 Willow Creek Rd
                <br />
                Fort Pierre, SD 57532
              </p>
              <p className="mt-3 text-sm text-[var(--cream)]/50">
                12 miles west of Fort Pierre on Hwy 14/34. Turn north onto the
                gravel, then watch for the blue sign.
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">Owners</p>
              <p className="mt-3 text-[var(--cream)]/80">Steve &amp; Bob Stoeser</p>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">Connect</p>
              <div className="mt-3 flex gap-4 text-sm text-[var(--cream)]/80">
                <a href="https://www.facebook.com/WillowCreekWildlife" className="hover:text-gold">
                  Facebook
                </a>
                <a href="https://www.instagram.com/willowcreekwildlifeinc/" className="hover:text-gold">
                  Instagram
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
