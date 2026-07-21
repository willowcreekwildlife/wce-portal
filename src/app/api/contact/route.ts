import { NextResponse } from "next/server";
import { sendEmail, OWNER_EMAIL, REAL_OWNER_EMAIL } from "@/lib/email";

interface ContactPayload {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  contactMethod: string[];
  interests: string[];
  message: string;
}

export async function POST(request: Request) {
  const body = (await request.json()) as Partial<ContactPayload>;

  if (!body.firstName || !body.lastName || !body.email) {
    return NextResponse.json(
      { error: "First name, last name, and email are required." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "Email sending isn't configured yet. Please call 605.223.3154 or email hunt@willowcreekwildlife.com directly.",
      },
      { status: 501 },
    );
  }

  const ownerLines = [
    `New inquiry from ${body.firstName} ${body.lastName}`,
    ``,
    `Email: ${body.email}`,
    `Phone: ${body.phone || "not provided"}`,
    `Preferred contact: ${(body.contactMethod || []).join(", ") || "not specified"}`,
    `Interested in: ${(body.interests || []).join(", ") || "not specified"}`,
    ``,
    `Message:`,
    body.message || "(no message)",
  ].join("\n");

  const guestLines = [
    `Hi ${body.firstName},`,
    ``,
    `Thanks for reaching out to Willow Creek Wildlife — we got your message and will get back to you quickly.`,
    ``,
    `Here's what you sent us:`,
    `Interested in: ${(body.interests || []).join(", ") || "not specified"}`,
    body.message ? `"${body.message}"` : "",
    ``,
    `Talk soon,`,
    `Willow Creek Wildlife`,
    `605.223.3154 | hunt@willowcreekwildlife.com`,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    await sendEmail(apiKey, {
      to: OWNER_EMAIL,
      reply_to: body.email,
      subject: `Website inquiry from ${body.firstName} ${body.lastName}`,
      text: ownerLines,
    });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to send inquiry.", detail: err instanceof Error ? err.message : String(err) },
      { status: 502 },
    );
  }

  // Best-effort: in Resend's sandbox mode this will only succeed if the
  // guest's email happens to match the verified account owner's email.
  // Don't fail the whole request if this one send is rejected.
  try {
    await sendEmail(apiKey, {
      to: body.email,
      reply_to: REAL_OWNER_EMAIL,
      subject: "We got your message — Willow Creek Wildlife",
      text: guestLines,
    });
  } catch {
    // swallow — owner notification above already succeeded
  }

  return NextResponse.json({ ok: true });
}
