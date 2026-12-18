import Image from "next/image";
import Link from "next/link";
import { articles, categories } from "@/lib/articles";
import { ArticleCard, Badge, MostWatched, NewsletterForm } from "@/components/ui";

export default function Home() {
  const top = articles.find((a) => a.slug === "stubb-trump-ai-rules")!;
  const latest = articles.slice(0, 6);
  return (
    <main>
      <section className="border-b border-slate-200 bg-[linear-gradient(180deg,#ffffff,#f2f4fa)]">
        <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-14">
          <article className="rise grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="text-xs font-black tracking-[0.2em] text-gold-500 uppercase">Top story</p>
              <div className="mt-4"><Badge verdict={top.verdict} /></div>
              <h1 className="font-display mt-5 max-w-2xl text-[clamp(32px,4.2vw,48px)] leading-[1.05] font-black text-navy-900">{top.title}</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">{top.lede}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={`/articles/${top.slug}`} className="rounded-full bg-navy-900 px-7 py-3.5 font-black text-white transition hover:bg-gold-400 hover:text-[#171200]">Read the verdict</Link>
                <a href={top.shortUrl} target="_blank" rel="noreferrer" className="rounded-full border border-slate-300 bg-white px-7 py-3.5 font-black text-navy-900 transition hover:border-gold-400">▶ Watch the Short</a>
              </div>
              <dl className="mt-10 grid max-w-xl grid-cols-3 divide-x divide-slate-200 border-y border-slate-200 py-5">
                {[["5–7", "References per story"], ["2", "Verified Shorts daily"], ["0", "Allegations as fact"]].map(([v, k]) => (
                  <div key={k} className="px-4 first:pl-0"><dt className="sr-only">{k}</dt><dd className="font-display text-3xl font-black text-navy-900">{v}</dd><dd className="mt-1 text-[13px] leading-snug font-semibold text-slate-500">{k}</dd></div>
                ))}
              </dl>
            </div>
            <figure className="relative mx-auto aspect-[9/16] w-full max-w-[320px] overflow-hidden rounded-[24px] bg-mist shadow-[0_30px_70px_rgba(6,13,36,0.28)] ring-1 ring-slate-200">
              <Image src={top.image} alt={top.imageAlt} fill priority sizes="320px" className="object-contain" />
            </figure>
          </article>
          <section className="mt-12 grid items-center gap-6 rounded-[24px] border border-slate-200 bg-white p-7 shadow-[0_16px_45px_rgba(6,13,36,0.07)] md:grid-cols-[1fr_1.2fr] md:p-9" aria-label="Free newsletter">
            <div>
              <p className="text-xs font-black tracking-[0.2em] text-gold-500 uppercase">Free newsletter</p>
              <h2 className="font-display mt-2 text-[clamp(24px,3vw,32px)] font-black text-navy-900">The verdict, before the noise.</h2>
              <p className="mt-2 leading-relaxed text-slate-600">Two verified AI stories a day. What happened, what&apos;s proven, what isn&apos;t. <Link href="/how-we-verify" className="font-black text-navy-800 underline decoration-gold-400 decoration-2 underline-offset-4">Not first. Verified.</Link></p>
            </div>
            <NewsletterForm />
          </section>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8" aria-labelledby="latest">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div><p className="text-xs font-black tracking-[0.2em] text-gold-500 uppercase">Claim by claim</p>
          <h2 id="latest" className="font-display mt-2 text-[clamp(30px,3.6vw,44px)] font-black">Latest verdicts</h2></div>
          <p className="max-w-md leading-relaxed text-slate-600">Conflict, money, jobs, bans, lawsuits and cheating — the AI stories that affect people, with a verdict on every one.</p>
        </div>
        <nav aria-label="Categories" className="mt-8 flex flex-wrap gap-3">
          {categories.map((c) => <Link key={c.slug} href={`/category/${c.slug}`} className="rounded-full border border-slate-300 bg-white px-5 py-2.5 font-black transition hover:border-navy-900 hover:bg-navy-900 hover:text-white">{c.label}</Link>)}
          <Link href="/search" className="rounded-full bg-navy-900 px-5 py-2.5 font-black text-white">⌕ Search verdicts</Link>
        </nav>
        <div className="mt-10 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
          {latest.map((a, i) => <ArticleCard key={a.slug} article={a} priority={i < 3} />)}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 lg:px-8"><MostWatched /></section>

      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8">
        <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
          {articles.slice(6).map((a) => <ArticleCard key={a.slug} article={a} />)}
          <section className="flex flex-col justify-center rounded-3xl bg-navy-900 p-8 text-white shadow-2xl">
            <p className="text-xs font-black tracking-[0.2em] text-gold-400 uppercase">Corrections promise</p>
            <h2 className="font-display mt-3 text-3xl font-black">Spot an error? We fix it in public.</h2>
            <p className="mt-4 leading-relaxed text-slate-300">Material errors are corrected transparently, with the change stated — not silently edited away.</p>
            <Link href="/corrections" className="mt-6 font-black text-gold-400">Our corrections policy →</Link>
          </section>
        </div>
      </section>
    </main>
  );
}
