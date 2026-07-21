import type { Metadata } from "next";
import {
  Playfair_Display,
  Inter,
  Cormorant_Garamond,
  Lato,
  Merriweather,
  Work_Sans,
  Bitter,
  Nunito_Sans,
} from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { SITE_URL, SITE_NAME, businessSchema } from "@/lib/seo";
import { getContent } from "@/lib/content";
import { FONT_PAIRINGS, DEFAULT_FONT_PAIRING, isFontPairingId } from "@/lib/fonts";
import "./globals.css";

// All four curated pairings are loaded at build time (fonts can't be fetched
// dynamically at runtime); the active one is chosen per-request below by
// pointing --font-serif/--font-sans at the selected pairing's variables —
// see lib/fonts.ts for why.
const playfair = Playfair_Display({ variable: "--font-serif-playfair", subsets: ["latin"], weight: ["500", "600", "700"] });
const inter = Inter({ variable: "--font-sans-inter", subsets: ["latin"] });
const cormorant = Cormorant_Garamond({ variable: "--font-serif-cormorant", subsets: ["latin"], weight: ["500", "600", "700"] });
const lato = Lato({ variable: "--font-sans-lato", subsets: ["latin"], weight: ["400", "700"] });
const merriweather = Merriweather({ variable: "--font-serif-merriweather", subsets: ["latin"], weight: ["500", "700"] });
const workSans = Work_Sans({ variable: "--font-sans-worksans", subsets: ["latin"] });
const bitter = Bitter({ variable: "--font-serif-bitter", subsets: ["latin"], weight: ["500", "600", "700"] });
const nunito = Nunito_Sans({ variable: "--font-sans-nunito", subsets: ["latin"] });

const FONT_CLASS_NAMES = [
  playfair.variable,
  inter.variable,
  cormorant.variable,
  lato.variable,
  merriweather.variable,
  workSans.variable,
  bitter.variable,
  nunito.variable,
].join(" ");

const OG_IMAGE =
  "https://static.wixstatic.com/media/69f431_1bad0a021f9642b688f85413739ae5f0f002.jpg";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "South Dakota Pheasant Hunting Lodge Near Pierre | Willow Creek Wildlife",
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Family-owned South Dakota pheasant hunting lodge near Fort Pierre & Pierre, SD since 1979. 13,000 acres of guided upland hunting, sporting clays, prairie golf, and lodging for 14.",
  keywords: [
    "South Dakota pheasant hunting lodge",
    "Pierre SD pheasant hunting",
    "Fort Pierre hunting lodge",
    "guided pheasant hunts South Dakota",
    "South Dakota sporting clays",
    "corporate pheasant hunt South Dakota",
  ],
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: "South Dakota Pheasant Hunting Lodge Near Pierre | Willow Creek Wildlife",
    description:
      "13,000 acres near Fort Pierre, South Dakota. Guided pheasant hunting, sporting clays, prairie golf, and a lodge for 14 — family-run since 1979.",
    url: SITE_URL,
    images: [{ url: OG_IMAGE, width: 3840, height: 2160, alt: "Hunter walking into the open prairie at Willow Creek Wildlife" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "South Dakota Pheasant Hunting Lodge Near Pierre | Willow Creek Wildlife",
    description:
      "13,000 acres near Fort Pierre, South Dakota. Guided pheasant hunting, sporting clays, prairie golf, and a lodge for 14 — family-run since 1979.",
    images: [OG_IMAGE],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const content = await getContent();
  const pairingId = isFontPairingId(content["site.fontPairing"])
    ? content["site.fontPairing"]
    : DEFAULT_FONT_PAIRING;
  const pairing = FONT_PAIRINGS[pairingId];

  return (
    <html
      lang="en"
      className={`${FONT_CLASS_NAMES} h-full`}
      style={
        {
          "--font-serif": `var(${pairing.headingVar})`,
          "--font-sans": `var(${pairing.bodyVar})`,
        } as React.CSSProperties
      }
    >
      <body className="min-h-full bg-[var(--bg)] font-sans text-[var(--cream)] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
        />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
