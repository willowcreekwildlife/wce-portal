import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifyPassword, createSessionCookie, hasAdminPassword, COOKIE_NAME } from "@/lib/admin-auth";

export async function POST(request: Request) {
  const { password } = (await request.json()) as { password?: string };

  if (!(await hasAdminPassword())) {
    return NextResponse.json(
      { error: "Admin login isn't configured yet. Add an ADMIN_PASSWORD secret in the Cloudflare dashboard." },
      { status: 501 },
    );
  }

  if (!password || !(await verifyPassword(password))) {
    return NextResponse.json({ error: "Incorrect password." }, { status: 401 });
  }

  const store = await cookies();
  store.set(COOKIE_NAME, await createSessionCookie(), {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30, // 30 days
  });

  return NextResponse.json({ ok: true });
}

export async function DELETE() {
  const store = await cookies();
  store.delete(COOKIE_NAME);
  return NextResponse.json({ ok: true });
}
