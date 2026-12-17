import { formRedirect, isEmail, rateLimit } from "@/lib/security";
export async function POST(req: Request) {
  if (!rateLimit(req, "contact", 5)) return Response.json({ error: "Too many requests. Try again in a minute." }, { status: 429 });
  const form = await req.formData().catch(() => null);
  if (String(form?.get("website") ?? "")) return formRedirect(req, "/contact?sent=ok");
  const name = String(form?.get("name") ?? "").trim();
  const email = String(form?.get("email") ?? "").trim();
  const topic = String(form?.get("topic") ?? "Other").trim();
  const message = String(form?.get("message") ?? "").trim();
  if (!name || name.length > 100 || !isEmail(email) || !message || message.length > 4000)
    return Response.json({ error: "Check name, email and message, then retry." }, { status: 400 });
  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (webhook) {
    const res = await fetch(webhook, { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, topic, message }) }).catch(() => null);
    if (!res?.ok) return Response.json({ error: "Delivery failed. Email theverifiedaibrief@gmail.com instead." }, { status: 502 });
  }
  return formRedirect(req, "/contact?sent=ok");
}
