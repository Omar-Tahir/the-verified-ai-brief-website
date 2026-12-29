import { articles, publishedISO, updatedISO, verdictText } from "@/lib/articles";
const cdata = (s: string) => `<![CDATA[${s.replaceAll("]]>", "]]]]><![CDATA[>")}]]>`;
export function GET() {
  const lastBuild = new Date(articles.map(updatedISO).sort().at(-1)!).toUTCString();
  const items = articles.map((a) => {
    const url = `https://theverifiedaibrief.com/articles/${a.slug}`;
    return `<item><title>${cdata(a.headline ?? a.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><pubDate>${new Date(publishedISO(a)).toUTCString()}</pubDate><author>editor@theverifiedaibrief.com (Omar — Founder)</author><dc:creator>Omar — Founder; verification: Elias Grant (Nexus) — AI Verification Editor</dc:creator><category>${cdata(a.categoryLabel)}</category><category>${cdata(verdictText(a))}</category><description>${cdata(`Verdict: ${verdictText(a)}. ${a.description ?? a.lede}`)}</description></item>`;
  }).join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/"><channel><title>The Verified AI Brief</title><link>https://theverifiedaibrief.com</link><atom:link href="https://theverifiedaibrief.com/rss.xml" rel="self" type="application/rss+xml"/><description>Three AI stories a day, verified claim by claim against primary sources. Every story carries a CONFIRMED or REPORTED — DEVELOPING verdict, what is not confirmed, and linked sources.</description><language>en</language><lastBuildDate>${lastBuild}</lastBuildDate><image><url>https://theverifiedaibrief.com/assets/logo.png</url><title>The Verified AI Brief</title><link>https://theverifiedaibrief.com</link></image>${items}</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
