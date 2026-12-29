import { articles, publishedISO, verdictText } from "@/lib/articles";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function dailyBriefing(now = new Date()) {
  const date = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Karachi" }).format(now);
  const latest = [...articles].sort((a, b) => publishedISO(b).localeCompare(publishedISO(a))).slice(0, 3);
  const subject = `The Verified AI Brief — ${date}: ${latest.map((a) => a.title).join(" · ")}`.slice(0, 180);
  const blocks = latest.map((a) => {
    const label = a.verdictLabel ?? verdictText(a);
    const url = `https://theverifiedaibrief.com/articles/${a.slug}`;
    return { a, label, url };
  });
  const html = `<!doctype html><html><body style="font-family:Georgia,serif;background:#f7f3ea;color:#101828;padding:24px">
<div style="max-width:640px;margin:auto;background:#fff;padding:32px;border-radius:12px">
<p style="font-family:Arial,sans-serif;letter-spacing:2px;color:#b8860b;font-size:12px">THE VERIFIED AI BRIEF · ${esc(date)}</p>
<h1 style="font-size:28px">AI news without the hype. Verified before it's published.</h1>
${blocks.map(({ a, label, url }) => `
<section style="border-top:1px solid #e5e0d5;padding:20px 0">
<p style="font-family:Arial,sans-serif;font-size:12px;letter-spacing:1px;color:#b8860b">${esc(label)} · ${esc(a.categoryLabel)} · ${a.sources.length} linked references</p>
<h2 style="font-size:22px"><a href="${url}" style="color:#101828">${esc(a.headline ?? a.title)}</a></h2>
<p style="font-size:17px;line-height:1.6">${esc(a.lede)}</p>
<p><a href="${url}">Read the full verdict and sources →</a></p>
</section>`).join("")}
<p style="font-size:14px;color:#555">Not first. Verified. <a href="https://theverifiedaibrief.com">theverifiedaibrief.com</a></p>
<p style="font-size:13px;color:#777"><a href="{{{RESEND_UNSUBSCRIBE_URL}}}">Unsubscribe</a> · Replies go to editor@theverifiedaibrief.com</p>
</div></body></html>`;
  const text = [
    `THE VERIFIED AI BRIEF — ${date}`, "",
    ...blocks.flatMap(({ a, label, url }) => [
      `${label} · ${a.categoryLabel} · ${a.sources.length} linked references`,
      a.headline ?? a.title, a.lede, url, "",
    ]),
    "Not first. Verified. https://theverifiedaibrief.com",
    "Unsubscribe: {{{RESEND_UNSUBSCRIBE_URL}}}",
  ].join("\n");
  return { date, subject, html, text, slugs: latest.map((a) => a.slug) };
}
