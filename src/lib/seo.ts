// Update this once/if the site moves off the workers.dev trial URL onto the
// real domain — every canonical/OG/sitemap URL derives from this constant.
export const SITE_URL = "https://wcw-portal.hunt-d82.workers.dev";
export const SITE_NAME = "Willow Creek Wildlife";

export const businessSchema = {
  "@context": "https://schema.org",
  "@type": "Resort",
  "@id": `${SITE_URL}/#business`,
  name: "Willow Creek Wildlife",
  alternateName: "Willow Creek Wildlife, Inc.",
  description:
    "Family-owned South Dakota pheasant hunting lodge and sporting clays resort near Fort Pierre, established 1979. 13,000 acres of guided upland hunting, sporting clays, skeet, trap, 5-stand, a novelty prairie golf course, and lodging for up to 14 guests.",
  url: SITE_URL,
  telephone: "+1-605-223-3154",
  email: "hunt@willowcreekwildlife.com",
  foundingDate: "1979",
  image: [
    "https://static.wixstatic.com/media/69f431_1bad0a021f9642b688f85413739ae5f0f002.jpg",
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "20626 Willow Creek Rd",
    addressLocality: "Fort Pierre",
    addressRegion: "SD",
    postalCode: "57532",
    addressCountry: "US",
  },
  priceRange: "$$",
  sameAs: [
    "https://www.facebook.com/WillowCreekWildlife",
    "https://www.instagram.com/willowcreekwildlifeinc/",
  ],
  amenityFeature: [
    "Guided Pheasant Hunting",
    "Guided Big Game Hunting",
    "Sporting Clays Course",
    "Skeet Range",
    "Trap Range",
    "5-Stand",
    "Long Range & Rimfire Shooting",
    "Prairie Golf Course",
    "Lodge Accommodations (sleeps 14)",
    "Corporate & Group Event Space",
    "On-Site Catering",
  ].map((name) => ({
    "@type": "LocationFeatureSpecification",
    name,
    value: true,
  })),
} as const;

export const faqSchema = (faqs: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.a,
    },
  })),
});
