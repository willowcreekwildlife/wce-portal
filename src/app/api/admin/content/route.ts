import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/admin-auth";
import { getContent, setContent, CONTENT_FIELDS } from "@/lib/content";
import { getMediaFieldValues, MEDIA_FIELDS } from "@/lib/media";

export async function GET() {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
  }
  const [content, media] = await Promise.all([getContent(), getMediaFieldValues()]);
  return NextResponse.json({ ...content, ...media });
}

export async function POST(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
  }

  const body = (await request.json()) as Record<string, string>;
  const validKeys = new Set([...Object.keys(CONTENT_FIELDS), ...Object.keys(MEDIA_FIELDS)]);
  const updates: Record<string, string> = {};
  for (const [key, value] of Object.entries(body)) {
    if (validKeys.has(key) && typeof value === "string") {
      updates[key] = value;
    }
  }

  if (Object.keys(updates).length === 0) {
    return NextResponse.json({ error: "No valid fields to update." }, { status: 400 });
  }

  try {
    await setContent(updates);
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to save.", detail: err instanceof Error ? err.message : String(err) },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
