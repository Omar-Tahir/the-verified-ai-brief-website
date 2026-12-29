import type { Metadata } from "next";
import Link from "next/link";
import { articles, categories, entities } from "@/lib/articles";
import { ArticleCard, SubscribeBlock } from "@/components/ui";

export const metadata: Metadata = {
  title: "Verdict archive",
  description: `Every Verified AI Brief verdict in one place — ${articles.length} stories, each CONFIRMED or REPORTED — DEVELOPING, checked claim by claim against primary sources.`,
  alternates: { canonical: "/archive" },
  openGraph: { type: "website", url: "/archive", title: "Verdict archive — The Verified AI Brief", description: "Every verdict, newest first: what happened, what's proven, what isn't, with linked primary sources.", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: "Verdict archive — The Verified AI Brief", description: "Every verdict, newest first, with linked primary sources.", images: ["/opengraph-image"] },
};

export default function Archive() {
  return (
    <main id="main">
      <header className="bg-navy-900 text-white">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
          <p className="text-xs font-black tracking-[0.2em] text-gold-400 uppercase">Archive · <span className="tabular">{articles.length}</span> verdicts</p>
          <h1 className="font-display mt-3 text-[clamp(32px,4.5vw,48px)] font-black">Every verdict, newest first</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-300">
            The full record: each story carries its verdict and UTC publication date on the card,
            claim-by-claim checks inside, and primary sources linked. Allegations stay labelled as allegations.
          </p>
          <nav aria-label="Sections and topics" className="mt-7 flex flex-wrap gap-2">
            {categories.map((c) => <Link key={c.slug} href={`/category/${c.slug}`} className="rounded-full border border-white/30 px-3.5 py-1.5 text-sm font-bold hover:border-gold-400 hover:text-gold-400">{c.label}</Link>)}
            {entities.map((e) => <Link key={e.slug} href={`/topics/${e.slug}`} className="rounded-full border border-gold-400/60 px-3.5 py-1.5 text-sm font-bold text-gold-400 hover:bg-gold-400 hover:text-[#171200]">{e.label}</Link>)}
            <Link href="/search" className="rounded-full bg-gold-400 px-3.5 py-1.5 text-sm font-bold text-[#171200] hover:bg-white">Search verdicts</Link>
          </nav>
        </div>
      </header>
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8" aria-label="All verdicts">
        <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
          {articles.map((a) => <ArticleCard key={a.slug} article={a} />)}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8"><SubscribeBlock /></section>
    </main>
  );
}
