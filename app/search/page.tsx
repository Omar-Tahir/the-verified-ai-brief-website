import type { Metadata } from "next";
import SearchClient from "@/components/search-client";
export const metadata: Metadata = { title: "Search verdicts", description: "Search every Verified AI Brief verdict by person, company, claim or category — CONFIRMED and REPORTED — DEVELOPING, with linked primary sources.", alternates: { canonical: "/search" }, robots: { index: false, follow: true },
  openGraph: { type: "website", url: "/search", title: "Search verdicts — The Verified AI Brief", description: "Search every verdict by person, company, claim or category.", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: "Search verdicts — The Verified AI Brief", description: "Search every verdict by person, company, claim or category.", images: ["/opengraph-image"] } };
export default function Search() {
  return <main id="main"><header className="bg-navy-900 text-white"><div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
    <p className="text-xs font-black tracking-[0.2em] text-gold-400 uppercase">Instant search</p>
    <h1 className="font-display mt-3 text-[clamp(32px,4.5vw,48px)] font-black">Search verdicts</h1></div></header>
    <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8"><SearchClient /></section></main>;
}
