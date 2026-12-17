import { formRedirect, isEmail, rateLimit } from "@/lib/security";
export async function POST(req: Request) {
  if (!rateLimit(req, "newsletter", 5)) return Response.json({ error: "Too many requests. Try again in a minute." }, { status: 429 });
  const form = await req.formData().catch(() => null);
  const email = String(form?.get("email") ?? "").trim().toLowerCase();
  const honeypot = String(form?.get("website") ?? "");
  if (honeypot) return formRedirect(req, "/?newsletter=ok");
  if (!isEmail(email)) return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  const key = process.env.NEWSLETTER_PROVIDER_API_KEY;
  const audience = process.env.NEWSLETTER_AUDIENCE_ID;
  if (key && audience) {
    const res = await fetch(`https://api.resend.com/audiences/${audience}/contacts`, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ email, unsubscribed: false }),
    }).catch(() => null);
    if (!res?.ok) return Response.json({ error: "Newsletter provider rejected the signup. Email us instead." }, { status: 502 });
  }
  // Waitlist mode until Omar authorizes a provider account: validate + accept, store nothing.
  return formRedirect(req, "/?newsletter=ok");
}
