import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      { userAgent: ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "Bingbot"], allow: "/", disallow: ["/api/"] },
    ],
    sitemap: ["https://theverifiedaibrief.com/sitemap.xml", "https://theverifiedaibrief.com/news-sitemap.xml"],
  };
}
