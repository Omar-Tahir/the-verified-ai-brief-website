import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { articles, categories, formatInstantDate, publishedISO, verdictText } from "@/lib/articles";
export const metadata: Metadata = {
  title: { absolute: "The Verified AI Brief — AI News, Verified Before It's Published" },
  description: "Three AI stories a day for busy professionals and founders, checked claim by claim against primary sources. CONFIRMED or REPORTED — DEVELOPING, with linked receipts.",
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", title: "The Verified AI Brief — AI news, verified before it's published", description: "Three verified AI stories a day: what happened, what's proven, what isn't — primary sources first, allegations labelled.", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: "The Verified AI Brief — AI news, verified before it's published", description: "Three verified AI stories a day, checked claim by claim against primary sources.", images: ["/opengraph-image"] },
};
import { ArticleCard, Badge, MostWatched, NewsletterForm, SubscribeBlock } from "@/components/ui";

export default function Home() {
  const top = articles[0];
  const rest = articles.slice(1, 12);
  const archive = articles.slice(12);
  return (
    <main id="main">
      <section className="border-b border-slate-200 bg-[linear-gradient(180deg,#ffffff,#f2f4fa)]">
        <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-14">
          <div className="rise grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-xs font-black tracking-[0.2em] text-gold-500 uppercase">For busy professionals &amp; founders</p>
              <h1 className="font-display mt-4 max-w-2xl text-[clamp(34px,4.6vw,54px)] leading-[1.02] font-black text-navy-900">AI news without the hype. <span className="text-gold-500">Verified before it&apos;s published.</span></h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">Three stories a day, checked claim by claim against primary sources. Every story carries a verdict — <strong>CONFIRMED</strong> or <strong>REPORTED — DEVELOPING</strong> — so you know what&apos;s proven before you act on it.</p>
              <div id="subscribe" className="mt-8 max-w-xl scroll-mt-40"><NewsletterForm id="nl-hero" /></div>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold text-slate-600">
                <li>✓ Primary sources first</li><li>✓ {Math.min(...articles.map(a=>a.sources.length))}–{Math.max(...articles.map(a=>a.sources.length))} linked references per story, primary included</li><li className="tabular">✓ {articles.length} verdicts published</li><li>✓ Allegations labelled</li>
                <li><Link href="/corrections" className="underline decoration-gold-400 decoration-2 underline-offset-4">✓ Corrections in public</Link></li>
              </ul>
            </div>
            <article className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-[0_30px_70px_rgba(6,13,36,0.14)]" aria-label="Sample verdict">
              <p className="text-xs font-black tracking-[0.2em] text-slate-400 uppercase">Sample verdict · Top story</p>
              <div className="relative mt-4 aspect-[16/9] overflow-hidden rounded-2xl">
                <Image src={top.image} alt={top.imageAlt} fill priority sizes="(max-width: 1024px) 90vw, 560px" className="object-cover" />
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-3"><Badge verdict={top.verdict} /><span className="text-sm font-bold text-slate-500">{top.categoryLabel} · <time dateTime={publishedISO(top)}>{formatInstantDate(publishedISO(top))} UTC</time></span></div>
              <h2 className="font-display mt-3 text-2xl leading-tight font-extrabold"><Link href={`/articles/${top.slug}`} className="hover:underline decoration-gold-400 decoration-4 underline-offset-4">{top.title}</Link></h2>
              <p className="mt-3 leading-relaxed text-slate-600">{top.lede}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href={`/articles/${top.slug}`} className="min-h-11 content-center rounded-full bg-navy-900 px-6 py-3 font-black text-white transition hover:bg-gold-400 hover:text-[#171200]">Read the verdict</Link>
                <Link href="/sample" className="min-h-11 content-center rounded-full border border-slate-300 px-6 py-3 font-black text-navy-900 transition hover:border-gold-400">Sample issue</Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8" aria-labelledby="latest">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div><p className="text-xs font-black tracking-[0.2em] text-gold-500 uppercase">Claim by claim</p>
          <h2 id="latest" className="font-display mt-2 text-[clamp(30px,3.6vw,44px)] font-black">Latest verdicts</h2></div>
          <p className="max-w-md leading-relaxed text-slate-600">Lawsuits, regulation, jobs and cheating — the AI stories that affect people, with a verdict on every one.</p>
        </div>
        <nav aria-label="Categories" className="mt-8 flex flex-wrap gap-3">
          {categories.map((c) => <Link key={c.slug} href={`/category/${c.slug}`} className="min-h-11 content-center rounded-full border border-slate-300 bg-white px-5 py-2.5 font-black transition hover:border-navy-900 hover:bg-navy-900 hover:text-white">{c.label}</Link>)}
          <Link href="/search" className="min-h-11 content-center rounded-full bg-navy-900 px-5 py-2.5 font-black text-white">⌕ Search verdicts</Link>
        </nav>
        <div className="mt-10 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
          {rest.map((a) => <ArticleCard key={a.slug} article={a} />)}
          <section className="flex flex-col justify-center rounded-3xl bg-navy-900 p-8 text-white shadow-2xl">
            <p className="text-xs font-black tracking-[0.2em] text-gold-400 uppercase">Corrections promise</p>
            <h2 className="font-display mt-3 text-3xl font-black">Spot an error? We fix it in public.</h2>
            <p className="mt-4 leading-relaxed text-slate-300">Material errors are corrected transparently, with the change stated — not silently edited away.</p>
            <ul className="mt-5 space-y-2.5 leading-relaxed text-slate-200"><li>✓ Verdict on every story, claim by claim</li><li>✓ Primary sources linked, allegations labelled</li><li>✓ What is not confirmed, stated plainly</li></ul>
            <Link href="/corrections" className="mt-6 font-black text-gold-400">Our corrections policy →</Link>
          </section>
          <section className="flex flex-col justify-center rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
            <p className="text-xs font-black tracking-[0.2em] text-gold-500 uppercase">Sample issue</p>
            <h2 className="font-display mt-3 text-3xl font-black">See exactly what lands in your inbox.</h2>
            <p className="mt-4 leading-relaxed text-slate-600">One full verdict, formatted as the free daily briefing — direct answer, claim checks, what is not confirmed, sources.</p>
            <Link href="/sample" className="mt-6 font-black text-navy-800 hover:text-gold-500">Read the sample →</Link>
          </section>
        </div>
        {archive.length > 0 && (
          <nav aria-label="More verdicts" className="mt-12 rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
            <h3 className="font-display text-2xl font-black">More verdicts from the archive</h3>
            <ul className="mt-5 grid gap-x-8 gap-y-3 md:grid-cols-2">
              {archive.map((a) => <li key={a.slug}><Link href={`/articles/${a.slug}`} className="font-bold text-navy-800 underline decoration-gold-400 decoration-2 underline-offset-4 hover:text-gold-500">{a.title}</Link> <span className="text-sm text-slate-500">· {verdictText(a)} · <time dateTime={publishedISO(a)}>{formatInstantDate(publishedISO(a))} UTC</time></span></li>)}
            </ul>
          </nav>
        )}
        <p className="mt-10 text-center"><Link href="/archive" className="font-black text-navy-800 underline decoration-gold-400 decoration-2 underline-offset-4">Browse the full archive of {articles.length} verdicts →</Link></p>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 lg:px-8"><MostWatched /></section>
      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8"><SubscribeBlock /></section>
    </main>
  );
}
