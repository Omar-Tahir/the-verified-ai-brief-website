import { articles, publishedISO } from "@/lib/articles";

// Google News sitemap: only articles published in the last 48 hours.
// Revalidated hourly so entries age out without a redeploy.
export const dynamic = "force-dynamic";

const base = "https://theverifiedaibrief.com";
const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function GET() {
  const cutoff = Date.now() - 48 * 60 * 60 * 1000;
  const recent = articles.filter((a) => new Date(publishedISO(a)).getTime() >= cutoff);
  const urls = recent
    .map(
      (a) => `  <url>
    <loc>${base}/articles/${a.slug}</loc>
    <news:news>
      <news:publication>
        <news:name>The Verified AI Brief</news:name>
        <news:language>en</news:language>
      </news:publication>
      <news:publication_date>${new Date(publishedISO(a)).toISOString()}</news:publication_date>
      <news:title>${esc(a.headline ?? a.title)}</news:title>
      <news:keywords>${esc(a.categoryLabel)}, AI news, artificial intelligence</news:keywords>
    </news:news>
  </url>`,
    )
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${urls}
</urlset>`;
  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
