import type { MetadataRoute } from "next";
import { articles, categories, corrections, entities, updatedISO } from "@/lib/articles";
const base = "https://theverifiedaibrief.com";
// Honest lastmod: each URL carries the date its own content last changed —
// corrections uses the latest correction, topics/categories their latest
// article, static pages their real edit dates. No blanket "today".
export default function sitemap(): MetadataRoute.Sitemap {
  const latest = articles.map(updatedISO).sort().at(-1)!;
  const latestCorrection = corrections.map((c) => `${c.date}T00:00:00+05:00`).sort().at(-1)!;
  const pages: [string, string, "daily" | "weekly" | "monthly", number][] = [
    ["", latest, "daily", 1],
    ["/archive", latest, "daily", 0.9],
    ["/corrections", latestCorrection, "weekly", 0.7],
    ["/editorial-guidelines", "2026-12-29T00:00:00+05:00", "monthly", 0.7],
    ["/methodology", "2026-12-29T00:00:00+05:00", "monthly", 0.7],
    ["/about", "2026-12-29T00:00:00+05:00", "monthly", 0.7],
    ["/masthead", "2026-12-19T00:00:00+05:00", "monthly", 0.6],
    ["/contact", "2026-12-19T00:00:00+05:00", "monthly", 0.6],
    ["/privacy", "2026-12-19T00:00:00+05:00", "monthly", 0.5],
    ["/terms", "2026-12-19T00:00:00+05:00", "monthly", 0.5],
    ["/how-we-verify", "2026-12-18T00:00:00+05:00", "monthly", 0.8],
    ["/sample", "2026-12-18T00:00:00+05:00", "monthly", 0.7],
  ];
  return [
    ...pages.map(([p, m, f, pr]) => ({ url: base + p, lastModified: new Date(m), changeFrequency: f, priority: pr })),
    ...categories.map((c) => ({ url: `${base}/category/${c.slug}`, lastModified: new Date(articles.filter((a) => a.category === c.slug).map(updatedISO).sort().at(-1) ?? latest), changeFrequency: "daily" as const, priority: 0.8 })),
    ...entities.map((e) => ({ url: `${base}/topics/${e.slug}`, lastModified: new Date(articles.filter((a) => a.entities?.includes(e.slug)).map(updatedISO).sort().at(-1) ?? latest), changeFrequency: "weekly" as const, priority: 0.8 })),
    ...articles.map((a) => ({ url: `${base}/articles/${a.slug}`, lastModified: new Date(updatedISO(a)), changeFrequency: "weekly" as const, priority: 0.9 })),
  ];
}
