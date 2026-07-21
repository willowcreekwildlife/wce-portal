import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { SITE_URL, SITE_NAME, businessSchema } from "@/lib/seo";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} h-full`}>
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
