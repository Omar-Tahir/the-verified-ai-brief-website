import { ImageResponse } from "next/og";
import { articles, getArticle } from "@/lib/articles";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export function generateStaticParams() { return articles.map((a) => ({ slug: a.slug })); }
export default async function Og({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const a = getArticle(slug);
  const title = a?.title ?? "The Verified AI Brief";
  const verdict = a?.verdict === "CONFIRMED" ? "CONFIRMED" : "REPORTED — DEVELOPING";
  return new ImageResponse(
    (<div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#060d24", color: "#fff", padding: 64, fontFamily: "Georgia, serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, letterSpacing: 3, color: "#f2b705", fontFamily: "sans-serif", fontWeight: 800 }}>
        <span>THE VERIFIED AI BRIEF</span><span>{verdict}</span>
      </div>
      <div style={{ fontSize: 58, lineHeight: 1.08, fontWeight: 700 }}>{title}</div>
      <div style={{ display: "flex", fontSize: 26, color: "#cbd5e1", fontFamily: "sans-serif" }}>AI news without the hype. Verified before it&apos;s published. · {a?.sources.length ?? 0} linked references</div>
    </div>),
    size,
  );
}
