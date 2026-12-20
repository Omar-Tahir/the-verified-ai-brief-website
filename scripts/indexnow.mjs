#!/usr/bin/env node
// IndexNow ping: notify Bing/Yandex/etc. of changed URLs after a deploy.
// Usage: node scripts/indexnow.mjs [url ...]
//   No args  -> submit every URL in the live sitemap.xml
//   With args -> submit only those URLs (paths or full URLs)
// Key file must stay live at https://theverifiedaibrief.com/<key>.txt
const HOST = "theverifiedaibrief.com";
const KEY = "ed04d1b2f99596b148b0fecca127bad7";
const BASE = `https://${HOST}`;

async function urlsFromSitemap() {
  const res = await fetch(`${BASE}/sitemap.xml`, { signal: AbortSignal.timeout(30000) });
  if (!res.ok) throw new Error(`sitemap fetch failed: ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

const args = process.argv.slice(2);
const urlList = (args.length ? args : await urlsFromSitemap()).map((u) =>
  u.startsWith("http") ? u : BASE + (u.startsWith("/") ? u : `/${u}`),
);
if (!urlList.length) throw new Error("no URLs to submit");

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  signal: AbortSignal.timeout(30000),
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${BASE}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: submitted ${urlList.length} URLs -> HTTP ${res.status} ${res.statusText}`);
if (res.status !== 200 && res.status !== 202) {
  console.error(await res.text());
  process.exit(1);
}
