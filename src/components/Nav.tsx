import Link from "next/link";
import { MEDIA } from "@/lib/media";

const LINKS = [
  { href: "/hunt", label: "Hunt" },
  { href: "/shoot", label: "Shoot" },
  { href: "/corporate", label: "Corporate" },
  { href: "/lodging", label: "Lodging" },
  { href: "/faq", label: "FAQ" },
  { href: "/events", label: "Events" },
  { href: "/contact", label: "Contact" },
];

const PLAN_LINK = { href: "/plan-your-hunt", label: "Plan Your Hunt" };

export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--hairline)] bg-[var(--bg)]/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <Link href="/" className="flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={MEDIA.logo} alt="Willow Creek Wildlife" className="h-9 w-auto" />
        </Link>
        <nav className="hidden flex-wrap items-center gap-6 text-sm tracking-wide text-[var(--cream)]/80 lg:flex">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="transition hover:text-gold">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-3">
          <Link
            href={PLAN_LINK.href}
            className="hidden rounded-full bg-gold px-4 py-1.5 text-sm font-semibold text-[var(--bg)] transition hover:brightness-110 sm:inline-block"
          >
            {PLAN_LINK.label}
          </Link>
          <a
            href="tel:+16052233154"
            className="rounded-full border border-gold/50 px-4 py-1.5 text-sm text-gold transition hover:bg-gold hover:text-[var(--bg)]"
          >
            605.223.3154
          </a>
        </div>
      </div>
      <nav className="flex flex-wrap justify-center gap-x-5 gap-y-1 border-t border-[var(--hairline)] px-6 py-2 text-xs tracking-wide text-[var(--cream)]/70 lg:hidden">
        <Link href={PLAN_LINK.href} className="font-semibold text-gold transition hover:brightness-110">
          {PLAN_LINK.label}
        </Link>
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href} className="transition hover:text-gold">
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
