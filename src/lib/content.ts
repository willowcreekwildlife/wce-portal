import { getCloudflareContext } from "@opennextjs/cloudflare";
import { FONT_PAIRINGS, DEFAULT_FONT_PAIRING } from "@/lib/fonts";

// Every self-editable field on the site lives here, grouped by page.
// `default` is what renders if the database is empty or unreachable, so the
// site never breaks even before anyone's edited anything.
export const CONTENT_FIELDS = {
  "site.fontPairing": {
    group: "Site — Appearance",
    label: "Font pairing",
    default: DEFAULT_FONT_PAIRING as string,
    options: Object.entries(FONT_PAIRINGS).map(([value, f]) => ({ value, label: f.label })),
  },

  "hero.headline": { group: "Home", label: "Hero headline", default: "South Dakota traditions worth returning to." },
  "hero.subhead": {
    group: "Home",
    label: "Hero subheadline",
    default:
      "13,000 acres of open prairie, wild pheasant, and the kind of quiet that's hard to find anywhere else. This isn't a weekend getaway — it's a place your family comes back to, year after year, the same way it always has.",
  },

  "hunt.rate.3bird": { group: "Hunt — Rates", label: "3-Bird Pheasant Hunt price", default: "$550" },
  "hunt.rate.grousecombo": { group: "Hunt — Rates", label: "Pheasant/Grouse Combo price", default: "$650" },
  "hunt.rate.dogcombo": { group: "Hunt — Rates", label: "Pheasant/Prairie Dog price", default: "$650" },
  "hunt.package.price": { group: "Hunt — Rates", label: "All-inclusive package price", default: "$2,250" },

  "shoot.rate.clays": { group: "Shoot — Rates", label: "Sporting Clays price", default: "$28 / 50 birds · $55 / 100 birds" },
  "shoot.rate.5stand": { group: "Shoot — Rates", label: "5-Stand price", default: "$10 / 25 birds" },
  "shoot.rate.skeet": { group: "Shoot — Rates", label: "Skeet price", default: "$10 / 25 birds" },
  "shoot.rate.trap": { group: "Shoot — Rates", label: "Trap price", default: "$10 / 25 birds" },

  "corporate.golf.10": { group: "Corporate — Clays + Golf", label: "Up to 10 guests", default: "$425" },
  "corporate.golf.20": { group: "Corporate — Clays + Golf", label: "Up to 20 guests", default: "$850" },
  "corporate.golf.30": { group: "Corporate — Clays + Golf", label: "Up to 30 guests", default: "$1,250" },
  "corporate.golf.40": { group: "Corporate — Clays + Golf", label: "Up to 40 guests", default: "$1,700" },
  "corporate.hunt.6": { group: "Corporate — Clays + Hunt", label: "Up to 6 guests", default: "$3,300" },
  "corporate.hunt.10": { group: "Corporate — Clays + Hunt", label: "Up to 10 guests", default: "$5,500" },
  "corporate.hunt.15": { group: "Corporate — Clays + Hunt", label: "Up to 15 guests", default: "$8,250" },
  "corporate.alacarte.clays": { group: "Corporate — A La Carte", label: "Sporting Clays (50)", default: "$28" },
  "corporate.alacarte.golf": { group: "Corporate — A La Carte", label: "9 Holes Golf", default: "$15" },
  "corporate.alacarte.hunt": { group: "Corporate — A La Carte", label: "Pheasant Hunt", default: "starting at $550" },
  "corporate.catering.lunch": { group: "Corporate — Catering", label: "Clubhouse Lunch", default: "$18 / person" },
  "corporate.catering.dinner": { group: "Corporate — Catering", label: "Dinner", default: "$28 / person" },
  "corporate.catering.steakhouse": { group: "Corporate — Catering", label: "Premium Steakhouse", default: "$40 / person" },

  "lodging.rate": { group: "Lodging", label: "Rate", default: "$100" },
} as const;

export type ContentKey = keyof typeof CONTENT_FIELDS;

export async function getDb() {
  const { env } = await getCloudflareContext({ async: true });
  return env.CONTENT_DB;
}

export async function getContent(): Promise<Record<ContentKey, string>> {
  const defaults = Object.fromEntries(
    Object.entries(CONTENT_FIELDS).map(([k, v]) => [k, v.default]),
  ) as Record<ContentKey, string>;

  try {
    const db = await getDb();
    if (!db) return defaults;
    const { results } = await db.prepare("SELECT key, value FROM content").all<{ key: string; value: string }>();
    for (const row of results) {
      if (row.key in defaults) {
        (defaults as Record<string, string>)[row.key] = row.value;
      }
    }
  } catch {
    // DB unreachable (e.g. local dev without D1 running) — defaults are fine
  }

  return defaults;
}

export async function setContent(updates: Record<string, string>): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Content database is not available.");
  const stmts = Object.entries(updates).map(([key, value]) =>
    db
      .prepare(
        "INSERT INTO content (key, value, updated_at) VALUES (?1, ?2, datetime('now')) ON CONFLICT(key) DO UPDATE SET value = ?2, updated_at = datetime('now')",
      )
      .bind(key, value),
  );
  await db.batch(stmts);
}
