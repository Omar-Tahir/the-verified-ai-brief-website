import { ImageResponse } from "next/og";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "The Verified AI Brief — AI news, verified before it's published";
export default function Og() {
  return new ImageResponse(
    (<div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#060d24", color: "#fff", padding: 64, fontFamily: "Georgia, serif" }}>
      <div style={{ display: "flex", fontSize: 26, letterSpacing: 3, color: "#f2b705", fontFamily: "sans-serif", fontWeight: 800 }}>THE VERIFIED AI BRIEF</div>
      <div style={{ fontSize: 64, lineHeight: 1.08, fontWeight: 700 }}>AI news, verified before it&apos;s published.</div>
      <div style={{ display: "flex", fontSize: 26, color: "#cbd5e1", fontFamily: "sans-serif" }}>Three verdicts a day · primary sources first · allegations labelled</div>
    </div>), size);
}
