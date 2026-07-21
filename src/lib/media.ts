import { getDb } from "@/lib/content";

// Real Willow Creek Wildlife photo/video assets, pulled from the site's own
// Wix Media Manager (native resolutions noted so images aren't upscaled).
export const wix = (id: string, w: number, h: number) =>
  `https://static.wixstatic.com/media/${id}/v1/fill/w_${w},h_${h},al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/image.jpg`;

export const MEDIA = {
  logo: "https://static.wixstatic.com/media/69f431_e6315e61e1e14b1e92c9bcb2183c2f65~mv2.png",

  // Poster frame for the hero video (used while the video loads).
  hero: "https://static.wixstatic.com/media/69f431_1bad0a021f9642b688f85413739ae5f0f002.jpg",
  // Locally hosted, trimmed to the clean 5.0s-17.5s segment of the original
  // source clip — cuts only the animated search-bar/caption text baked into
  // the first ~4.5s and the trailing fade-to-black. No audio.
  // See public/video/hero.mp4.
  heroVideo: "/video/hero.mp4",

  // native 1400x1525
  hunt: wix("69f431_c05e82db2ffa459f9fa25a9e39997dd0~mv2.jpg", 1400, 1525),
  // native 1400x1866
  huntDog: wix("69f431_b13a30296d0c4b7bab898582c8c3a95f~mv2.jpg", 1400, 1866),

  // native 1400x1866
  shoot: wix("69f431_2ddb7ef2ec4743d2b69285ef95c5630f~mv2.jpg", 1400, 1866),
  // native 2473x1960
  shootGroup: wix("69f431_814c7ade4ec34c6f88eaa77fe35a3596~mv2.jpg", 2000, 1585),
  // native 2048x1152 — aerial establishing shot of the 5-stand course, used
  // as the v6 draft's homepage hero image. The user specifically wants it
  // used somewhere on this site too; it fits the Shoot page best.
  shootAerial: wix("69f431_125bdd0aecbd4d26825eaa4764ef9680~mv2.jpg", 2000, 1125),

  // native 1400x1050
  golf: wix("69f431_369e96abb3b5497ab326440ffd1abdc2~mv2.jpg", 1400, 1050),

  // Local, current photos (2026-07-20) — sourced from the family's own
  // AirBnb photo set (WillowCreek/AirBnb/lodgephotos), sharpened/color-
  // corrected. lodgeLiving/lodgeDining originally pointed at photos of the
  // clubhouse (the pro-shop/check-in building) rather than the guest
  // house guests actually stay in — repointed to verified guest-house shots.
  lodgeExterior: "/images/lodge-exterior-new.jpg",
  lodgeLiving: "/images/lodge-sitting.jpg",
  lodgeBedroom: "/images/lodge-bedroom.jpg",
  lodgeDining: "/images/lodge-bedroom2.jpg",
  lodgingFirepit: "/images/lodging-firepit.jpg",

  // Local, current photos (2026-07-20) — candid guest/group shots from the
  // family's own photo archive, sharpened/color-corrected, no AI look.
  resetFirepit: "/images/reset-firepit.jpg",
  huntGroup: "/images/hunt-group.jpg",
  shootNextGen: "/images/shoot-nextgen.jpg",
  corporateMeeting: "/images/corporate-meeting.jpg",

  // native 1536x2048 (open prairie landscape)
  heritage: wix("69f431_d2d037ca312c460093e60d8e3cd110eb~mv2.jpeg", 1536, 2048),
  // native 1400x1866
  groupOutdoors: wix("69f431_a49f243a5407496092ad1ca248aa3759~mv2.jpg", 1400, 1866),
} as const;

// Photo slots the owner can replace herself through /admin, without a code
// change. Excludes the logo, hero poster, and hero video — those still go
// through a real deploy since they need cropping/processing to look right.
// Values are stored in the same D1 "content" table as page copy/rates,
// under a "media." key prefix, and merged over these defaults in getMedia().
export const MEDIA_FIELDS = {
  "media.resetFirepit": { group: "Photos — Home", label: "\"A place to reset\" section photo", type: "image", default: MEDIA.resetFirepit },
  "media.heritage": { group: "Photos — Home", label: "Heritage photo (Home + FAQ)", type: "image", default: MEDIA.heritage },

  "media.hunt": { group: "Photos — Hunt", label: "Hunt page hero", type: "image", default: MEDIA.hunt },
  "media.huntDog": { group: "Photos — Hunt", label: "Hunting dog photo", type: "image", default: MEDIA.huntDog },
  "media.huntGroup": { group: "Photos — Hunt", label: "Group at dusk photo", type: "image", default: MEDIA.huntGroup },

  "media.shoot": { group: "Photos — Shoot", label: "Shooter photo (Home pillar)", type: "image", default: MEDIA.shoot },
  "media.shootAerial": { group: "Photos — Shoot", label: "Shoot page hero (aerial)", type: "image", default: MEDIA.shootAerial },
  "media.shootGroup": { group: "Photos — Shoot", label: "Group shooting clays photo", type: "image", default: MEDIA.shootGroup },
  "media.shootNextGen": { group: "Photos — Shoot", label: "\"Next generation\" photo", type: "image", default: MEDIA.shootNextGen },

  "media.golf": { group: "Photos — Corporate", label: "Prairie golf photo", type: "image", default: MEDIA.golf },
  "media.corporateMeeting": { group: "Photos — Corporate", label: "Corporate meeting photo", type: "image", default: MEDIA.corporateMeeting },
  "media.groupOutdoors": { group: "Photos — Corporate", label: "Group event photo (Corporate + Events)", type: "image", default: MEDIA.groupOutdoors },

  "media.lodgeExterior": { group: "Photos — Lodging", label: "Lodge exterior (hero + Contact page)", type: "image", default: MEDIA.lodgeExterior },
  "media.lodgeLiving": { group: "Photos — Lodging", label: "Sitting area photo", type: "image", default: MEDIA.lodgeLiving },
  "media.lodgeBedroom": { group: "Photos — Lodging", label: "Bedroom photo", type: "image", default: MEDIA.lodgeBedroom },
  "media.lodgeDining": { group: "Photos — Lodging", label: "Second bedroom photo", type: "image", default: MEDIA.lodgeDining },
  "media.lodgingFirepit": { group: "Photos — Lodging", label: "Fire pit photo", type: "image", default: MEDIA.lodgingFirepit },
} as const;

export type MediaFieldKey = keyof typeof MEDIA_FIELDS;

// Raw "media.*" key -> value map, for the admin editor (default-filled).
export async function getMediaFieldValues(): Promise<Record<MediaFieldKey, string>> {
  const defaults = Object.fromEntries(
    Object.entries(MEDIA_FIELDS).map(([k, v]) => [k, v.default]),
  ) as Record<MediaFieldKey, string>;

  try {
    const db = await getDb();
    if (!db) return defaults;
    const { results } = await db
      .prepare("SELECT key, value FROM content WHERE key LIKE 'media.%'")
      .all<{ key: string; value: string }>();
    for (const row of results) {
      if (row.key in defaults) {
        (defaults as Record<string, string>)[row.key] = row.value;
      }
    }
  } catch {
    // DB unreachable — defaults are fine
  }

  return defaults;
}

// Full MEDIA-shaped object with any saved overrides applied — this is what
// pages should use instead of importing MEDIA directly, so photo swaps made
// in /admin show up without a redeploy.
export async function getMedia(): Promise<typeof MEDIA> {
  const fieldValues = await getMediaFieldValues();
  const result: Record<string, string> = { ...MEDIA };
  for (const [key, value] of Object.entries(fieldValues)) {
    const mediaKey = key.slice("media.".length);
    if (mediaKey in result) {
      result[mediaKey] = value;
    }
  }
  return result as typeof MEDIA;
}
