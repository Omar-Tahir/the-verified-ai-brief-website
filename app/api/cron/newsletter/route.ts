import { dailyBriefing } from "@/lib/newsletter-daily";

const SEGMENT_ID =
  process.env.NEWSLETTER_SEGMENT_ID ?? "8b09bb5a-72f1-4776-a7ba-451898c97241";

async function handler(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret)
    return Response.json({ error: "CRON_SECRET not configured" }, { status: 503 });
  if (req.headers.get("authorization") !== `Bearer ${secret}`)
    return Response.json({ error: "Unauthorized" }, { status: 401 });

  const { date, subject, html, text, slugs } = dailyBriefing();
  const url = new URL(req.url);
  if (url.searchParams.get("dry") === "1")
    return Response.json({ dry: true, date, subject, slugs, html, text });

  const key = process.env.NEWSLETTER_PROVIDER_API_KEY;
  if (!key)
    return Response.json({ error: "Newsletter provider not configured" }, { status: 503 });
  const headers = { Authorization: `Bearer ${key}`, "Content-Type": "application/json" };

  // Resend caps broadcast name at 70 chars; subject stays full.
  const broadcastName = `Daily Brief ${date}`.slice(0, 70);

  // Idempotency without a DB: skip if a broadcast with today's subject/name exists.
  const list = await fetch("https://api.resend.com/broadcasts?limit=100", { headers }).catch(() => null);
  if (list?.ok) {
    const body = (await list.json().catch(() => null)) as
      | { data?: { id: string; subject?: string; name?: string }[] }
      | null;
    const existing = body?.data?.find(
      (b) => b.subject === subject || b.name === subject || b.name === broadcastName,
    );
    if (existing)
      return Response.json({ skipped: true, reason: "already sent today", broadcastId: existing.id, subject });
  }

  const res = await fetch("https://api.resend.com/broadcasts", {
    method: "POST",
    headers,
    body: JSON.stringify({
      segment_id: SEGMENT_ID,
      from: "The Verified AI Brief <editor@theverifiedaibrief.com>",
      reply_to: "editor@theverifiedaibrief.com",
      subject,
      name: broadcastName,
      html,
      text,
      send: true,
    }),
  }).catch(() => null);
  if (!res?.ok) {
    const detail = res ? await res.text().catch(() => "") : "network error";
    console.error("daily newsletter broadcast failed", res?.status, detail.slice(0, 300));
    return Response.json({ error: "Broadcast failed", status: res?.status ?? 0 }, { status: 502 });
  }
  const created = (await res.json().catch(() => null)) as { id?: string } | null;
  return Response.json({ sent: true, date, subject, slugs, broadcastId: created?.id ?? null });
}

export const GET = handler;
export const POST = handler;
