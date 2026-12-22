import type { Metadata } from "next";
import SearchClient from "@/components/search-client";
export const metadata: Metadata = { title: "Search verdicts", description: "Search every Verified AI Brief verdict by person, company, claim or category.", alternates: { canonical: "/search" }, robots: { index: false, follow: true } };
export default function Search() {
  return <main id="main"><header className="bg-navy-900 text-white"><div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
    <p className="text-xs font-black tracking-[0.2em] text-gold-400 uppercase">Instant search</p>
    <h1 className="font-display mt-3 text-[clamp(32px,4.5vw,48px)] font-black">Search verdicts</h1></div></header>
    <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8"><SearchClient /></section></main>;
}
