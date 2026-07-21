// Curated, brand-appropriate font pairings. Each one is loaded at build
// time via next/font/google (required — fonts can't be fetched dynamically
// at runtime), then the active pairing is chosen at *request* time by
// pointing the canonical --font-serif/--font-sans CSS variables at whichever
// pairing's variables are selected. This lets the font be changed through
// the site editor without a code change or redeploy.
export const FONT_PAIRINGS = {
  "playfair-inter": {
    label: "Classic — Playfair Display + Inter",
    headingVar: "--font-serif-playfair",
    bodyVar: "--font-sans-inter",
  },
  "cormorant-lato": {
    label: "Refined — Cormorant Garamond + Lato",
    headingVar: "--font-serif-cormorant",
    bodyVar: "--font-sans-lato",
  },
  "merriweather-worksans": {
    label: "Warm & Trusted — Merriweather + Work Sans",
    headingVar: "--font-serif-merriweather",
    bodyVar: "--font-sans-worksans",
  },
  "bitter-nunito": {
    label: "Rugged Modern — Bitter + Nunito Sans",
    headingVar: "--font-serif-bitter",
    bodyVar: "--font-sans-nunito",
  },
} as const;

export type FontPairingId = keyof typeof FONT_PAIRINGS;
export const DEFAULT_FONT_PAIRING: FontPairingId = "playfair-inter";

export function isFontPairingId(value: string): value is FontPairingId {
  return value in FONT_PAIRINGS;
}
