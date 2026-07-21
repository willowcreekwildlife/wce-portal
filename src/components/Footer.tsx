import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--hairline)] bg-[var(--bg)]">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 sm:grid-cols-3">
        <div>
          <p className="font-serif text-xl text-[var(--cream)]">Willow Creek Wildlife</p>
          <p className="mt-3 text-sm text-[var(--cream)]/60">
            20626 Willow Creek Rd
            <br />
            Fort Pierre, SD 57532
          </p>
          <p className="mt-3 text-sm text-[var(--cream)]/60">
            Steve &amp; Bob Stoeser, Owners
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">Contact</p>
          <a href="tel:+16052233154" className="mt-3 block text-sm text-[var(--cream)]/70 hover:text-gold">
            605.223.3154
          </a>
          <a
            href="mailto:hunt@willowcreekwildlife.com"
            className="mt-1 block text-sm text-[var(--cream)]/70 hover:text-gold"
          >
            hunt@willowcreekwildlife.com
          </a>
          <div className="mt-4 flex gap-4 text-sm text-[var(--cream)]/70">
            <a href="https://www.facebook.com/WillowCreekWildlife" className="hover:text-gold">
              Facebook
            </a>
            <a href="https://www.instagram.com/willowcreekwildlifeinc/" className="hover:text-gold">
              Instagram
            </a>
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">Explore</p>
          <div className="mt-3 flex flex-col gap-1.5 text-sm text-[var(--cream)]/70">
            <Link href="/plan-your-hunt" className="hover:text-gold">Plan Your Hunt</Link>
            <Link href="/hunt" className="hover:text-gold">Hunt</Link>
            <Link href="/shoot" className="hover:text-gold">Shoot</Link>
            <Link href="/corporate" className="hover:text-gold">Corporate &amp; Prairie Golf</Link>
            <Link href="/lodging" className="hover:text-gold">Lodging</Link>
            <Link href="/events" className="hover:text-gold">Events</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-[var(--hairline)] py-6 text-center text-xs text-[var(--cream)]/40">
        &copy; {new Date().getFullYear()} Willow Creek Wildlife, Inc.
      </div>
    </footer>
  );
}
