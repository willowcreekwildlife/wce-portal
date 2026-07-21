import { NextResponse } from "next/server";
import { sendEmail, OWNER_EMAIL, REAL_OWNER_EMAIL } from "@/lib/email";

interface PlanPayload {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  preferredContact: string;
  experiences: string;
  partySize: string;
  huntingDays: string;
  nightsStaying: string;
  arrivalDate: string;
  dateFlexibility: string;
  addons: string;
  estimatedTotal: string;
  notes: string;
}

export async function POST(request: Request) {
  const body = (await request.json()) as Partial<PlanPayload>;

  if (!body.firstName || !body.email) {
    return NextResponse.json(
      { error: "First name and email are required." },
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

  const fullName = [body.firstName, body.lastName].filter(Boolean).join(" ");

  const ownerLines = [
    `New trip plan request from ${fullName}`,
    ``,
    `Email: ${body.email}`,
    `Phone: ${body.phone || "not provided"}`,
    `Preferred contact: ${body.preferredContact || "not specified"}`,
    ``,
    `Experiences: ${body.experiences || "none selected"}`,
    `Party size: ${body.partySize || "not specified"}`,
    `Hunting days: ${body.huntingDays || "N/A"}`,
    `Nights staying: ${body.nightsStaying || "not specified"}`,
    `Arrival: ${body.arrivalDate || "flexible"}`,
    `Date flexibility: ${body.dateFlexibility || "not specified"}`,
    `Add-ons: ${body.addons || "none"}`,
    `Estimated total: ${body.estimatedTotal || "not calculated"}`,
    ``,
    `Notes:`,
    body.notes || "(none)",
  ].join("\n");

  const guestLines = [
    `Hi ${body.firstName},`,
    ``,
    `Thanks for planning a trip with Willow Creek Wildlife — this is a plan request, not a booking. We'll review it and reach out within one business day to confirm availability, finalize pricing, and lock in your dates.`,
    ``,
    `Here's what you sent us:`,
    `Experiences: ${body.experiences || "none selected"}`,
    `Party size: ${body.partySize || "not specified"}`,
    `Estimated total: ${body.estimatedTotal || "not calculated"}`,
    ``,
    `Questions in the meantime? Call or text 605.223.3154.`,
    ``,
    `Talk soon,`,
    `Willow Creek Wildlife`,
  ].join("\n");

  try {
    await sendEmail(apiKey, {
      to: OWNER_EMAIL,
      reply_to: body.email,
      subject: `Trip plan request from ${fullName}`,
      text: ownerLines,
    });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to send plan request.", detail: err instanceof Error ? err.message : String(err) },
      { status: 502 },
    );
  }

  // Best-effort: in Resend's sandbox mode this will only succeed if the
  // guest's email happens to match the verified account owner's email.
  try {
    await sendEmail(apiKey, {
      to: body.email,
      reply_to: REAL_OWNER_EMAIL,
      subject: "Your trip plan is on its way — Willow Creek Wildlife",
      text: guestLines,
    });
  } catch {
    // swallow — owner notification above already succeeded
  }

  return NextResponse.json({ ok: true });
}
