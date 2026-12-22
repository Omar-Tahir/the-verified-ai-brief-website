import { articles, publishedISO } from "@/lib/articles";
export function GET() {
  const items = articles.map((a) => `<item><title><![CDATA[${a.title}]]></title><link>https://theverifiedaibrief.com/articles/${a.slug}</link><guid>https://theverifiedaibrief.com/articles/${a.slug}</guid><pubDate>${new Date(publishedISO(a)).toUTCString()}</pubDate><description><![CDATA[Verdict: ${a.verdict}. ${a.description ?? a.lede}]]></description></item>`).join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>The Verified AI Brief</title><link>https://theverifiedaibrief.com</link><description>AI news, verified before it's published.</description><language>en</language>${items}</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
