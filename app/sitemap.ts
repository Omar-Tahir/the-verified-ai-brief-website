import type { MetadataRoute } from "next";
import { articles, categories } from "@/lib/articles";
const base = "https://theverifiedaibrief.com";
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/masthead", "/contact", "/corrections", "/privacy", "/terms", "/how-we-verify", "/search", "/sample"];
  return [
    ...pages.map((p) => ({ url: base + p, lastModified: new Date("2026-12-18"), changeFrequency: "daily" as const, priority: p === "" ? 1 : 0.7 })),
    ...categories.map((c) => ({ url: `${base}/category/${c.slug}`, lastModified: new Date("2026-12-18"), changeFrequency: "daily" as const, priority: 0.8 })),
    ...articles.map((a) => ({ url: `${base}/articles/${a.slug}`, lastModified: new Date(a.date), changeFrequency: "weekly" as const, priority: 0.9 })),
  ];
}
