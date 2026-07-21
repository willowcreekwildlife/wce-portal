// Using Resend's shared sending domain for now so we don't have to touch
// willowcreekwildlife.com's real DNS during the trial. Swap to a verified
// "@willowcreekwildlife.com" sender once the domain migration is decided.
export const SENDER = "Willow Creek Wildlife <onboarding@resend.dev>";

// TEMPORARY: Resend's sandbox mode (unverified domain) only allows sending
// to the account owner's own verified email. Routing owner notifications
// here instead of hunt@willowcreekwildlife.com so forms are fully testable
// during the trial. Switch back to hunt@willowcreekwildlife.com once a
// sending domain is verified with Resend.
export const OWNER_EMAIL = "aimee.nickolas@gmail.com";
export const REAL_OWNER_EMAIL = "hunt@willowcreekwildlife.com";

export async function sendEmail(apiKey: string, payload: Record<string, unknown>) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from: SENDER, ...payload }),
  });
  if (!res.ok) {
    throw new Error(await res.text());
  }
}
