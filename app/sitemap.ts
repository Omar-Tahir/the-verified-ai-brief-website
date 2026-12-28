import type { MetadataRoute } from "next";
import { articles, categories, entities, updatedISO } from "@/lib/articles";
const base = "https://theverifiedaibrief.com";
export default function sitemap(): MetadataRoute.Sitemap {
  const latest = articles.map(updatedISO).sort().at(-1)!;
  const pages: [string, string][] = [["", latest], ["/masthead", "2026-12-19T00:00:00+05:00"], ["/contact", "2026-12-19T00:00:00+05:00"], ["/corrections", latest], ["/privacy", "2026-12-19T00:00:00+05:00"], ["/terms", "2026-12-19T00:00:00+05:00"], ["/how-we-verify", "2026-12-18T00:00:00+05:00"], ["/sample", "2026-12-18T00:00:00+05:00"], ["/editorial-guidelines", "2026-12-29T00:00:00+05:00"], ["/methodology", "2026-12-29T00:00:00+05:00"], ["/about", "2026-12-29T00:00:00+05:00"]];
  return [
    ...pages.map(([p, m]) => ({ url: base + p, lastModified: new Date(m), changeFrequency: "daily" as const, priority: p === "" ? 1 : 0.7 })),
    ...categories.map((c) => ({ url: `${base}/category/${c.slug}`, lastModified: new Date(articles.filter((a) => a.category === c.slug).map(updatedISO).sort().at(-1) ?? latest), changeFrequency: "daily" as const, priority: 0.8 })),
    ...entities.map((e) => ({ url: `${base}/topics/${e.slug}`, lastModified: new Date(latest), changeFrequency: "daily" as const, priority: 0.8 })),
    ...articles.map((a) => ({ url: `${base}/articles/${a.slug}`, lastModified: new Date(updatedISO(a)), changeFrequency: "weekly" as const, priority: 0.9 })),
  ];
}
