import { formRedirect, isEmail, rateLimit } from "@/lib/security";

const SEGMENT_ID =
  process.env.NEWSLETTER_SEGMENT_ID ?? "8b09bb5a-72f1-4776-a7ba-451898c97241";

async function resend(key: string, path: string, body?: unknown) {
  return fetch(`https://api.resend.com${path}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  }).catch(() => null);
}

export async function POST(req: Request) {
  if (!rateLimit(req, "newsletter", 5))
    return Response.json({ error: "Too many requests. Try again in a minute." }, { status: 429 });
  const form = await req.formData().catch(() => null);
  const email = String(form?.get("email") ?? "").trim().toLowerCase();
  const honeypot = String(form?.get("website") ?? "");
  if (honeypot) return formRedirect(req, "/?newsletter=ok");
  if (!isEmail(email))
    return Response.json({ error: "Enter a valid email address." }, { status: 400 });

  const key = process.env.NEWSLETTER_PROVIDER_API_KEY;
  if (!key)
    return Response.json(
      { error: "Newsletter signup opening soon. Please check back shortly." },
      { status: 503 },
    );

  // Resend Global Contacts API: create contact directly in the segment.
  let created = false;
  const res = await resend(key, "/contacts", {
    email,
    unsubscribed: false,
    segments: [{ id: SEGMENT_ID }],
  });
  if (res?.ok) {
    created = true;
  } else {
    const text = res ? await res.text().catch(() => "") : "";
    if (res && (res.status === 409 || /already|exists|duplicate/i.test(text))) {
      // Already subscribed: ensure segment membership, treat as success.
      await resend(key, `/contacts/${encodeURIComponent(email)}/segments/${SEGMENT_ID}`);
    } else if (res && /segment/i.test(text)) {
      // Fallback if the create payload shape changes: create, then add to segment.
      const retry = await resend(key, "/contacts", { email, unsubscribed: false });
      if (retry?.ok) {
        created = true;
        await resend(key, `/contacts/${encodeURIComponent(email)}/segments/${SEGMENT_ID}`);
      } else {
        const retryText = retry ? await retry.text().catch(() => "") : "";
        if (!(retry && (retry.status === 409 || /already|exists|duplicate/i.test(retryText)))) {
          return Response.json(
            { error: "Newsletter signup failed. Please try again later." },
            { status: 502 },
          );
        }
      }
    } else {
      return Response.json(
        { error: "Newsletter signup failed. Please try again later." },
        { status: 502 },
      );
    }
  }

  // Welcome email for new signups only; its failure must not lose the signup.
  if (created) {
    const welcome = await resend(key, "/emails", {
      // From uses the Resend-verified domain for deliverability; that mailbox
      // does not receive mail yet, so replies go to the public Gmail inbox.
      from: "The Verified AI Brief <editor@theverifiedaibrief.com>",
      reply_to: "theverifiedaibrief@gmail.com",
      to: [email],
      subject: "Welcome to The Verified AI Brief — not first, verified",
      text: [
        "Welcome to The Verified AI Brief.",
        "",
        "What to expect: two verified stories a day, checked claim by claim against primary sources. Every verdict is labelled Confirmed, Reported / Developing, Alleged, or Disputed — allegations are never stated as fact, and sources are linked so you can check the receipts yourself.",
        "",
        "AI news without the hype. Verified before it's published.",
        "",
        "You can unsubscribe at any time using the unsubscribe link in any briefing email, or by writing to theverifiedaibrief@gmail.com.",
        "",
        "— The Verified AI Brief Editorial",
        "https://theverifiedaibrief.com",
      ].join("\n"),
    });
    if (!welcome?.ok) {
      console.error("newsletter welcome email failed", welcome ? welcome.status : "network error");
    }
  }
  return formRedirect(req, "/?newsletter=ok");
}
