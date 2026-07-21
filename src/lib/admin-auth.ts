import { cookies } from "next/headers";
import { getCloudflareContext } from "@opennextjs/cloudflare";

const COOKIE_NAME = "wcw_admin_session";

async function sha256(text: string): Promise<string> {
  const data = new TextEncoder().encode(text);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function getAdminPassword(): Promise<string | undefined> {
  // Secrets are reliably available via the Cloudflare env binding in both
  // local dev (Wrangler's platform proxy) and production. process.env only
  // mirrors them in production, so it can't be used as the sole source here
  // without breaking local testing.
  const { env } = await getCloudflareContext({ async: true });
  return (env as unknown as { ADMIN_PASSWORD?: string }).ADMIN_PASSWORD ?? process.env.ADMIN_PASSWORD;
}

export async function verifyPassword(submitted: string): Promise<boolean> {
  const real = await getAdminPassword();
  if (!real) return false;
  // Constant-time-ish comparison isn't critical here (single-admin, low
  // stakes internal tool, not a public auth boundary) — a straight compare
  // is fine, but hashing first avoids any accidental logging of raw values.
  return (await sha256(submitted)) === (await sha256(real));
}

export async function createSessionCookie(): Promise<string> {
  const real = (await getAdminPassword()) ?? "";
  return sha256(`${real}:wcw-session`);
}

export async function hasAdminPassword(): Promise<boolean> {
  return Boolean(await getAdminPassword());
}

export async function isAuthenticated(): Promise<boolean> {
  const store = await cookies();
  const cookie = store.get(COOKIE_NAME)?.value;
  if (!cookie) return false;
  const expected = await createSessionCookie();
  return cookie === expected;
}

export { COOKIE_NAME };
