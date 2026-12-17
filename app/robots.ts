import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      { userAgent: ["GPTBot", "ClaudeBot", "PerplexityBot", "Google-Extended", "Bingbot"], allow: "/", disallow: ["/api/"] },
    ],
    sitemap: "https://theverifiedaibrief.com/sitemap.xml",
  };
}
