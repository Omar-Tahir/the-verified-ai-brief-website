import Image from "next/image";
import Link from "next/link";
import { articles, categories } from "@/lib/articles";
import { ArticleCard, Badge, MostWatched, NewsletterForm } from "@/components/ui";

export default function Home() {
  const top = articles.find((a) => a.slug === "stubb-trump-ai-rules")!;
  const latest = articles.slice(0, 6);
  return (
    <main>
      <section className="bg-[radial-gradient(1000px_500px_at_90%_-10%,#27408f_0,transparent_55%),linear-gradient(135deg,#04091f,#0b183d)] text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 lg:grid-cols-[1.65fr_1fr] lg:px-8 lg:py-16">
          <article className="rise grid overflow-hidden rounded-[28px] bg-navy-800 shadow-2xl ring-1 ring-white/10 md:grid-cols-[1.25fr_0.75fr]">
            <div className="flex flex-col items-start justify-center p-8 md:p-12">
              <p className="text-xs font-black tracking-[0.2em] text-gold-400 uppercase">Top story</p>
              <div className="mt-4"><Badge verdict={top.verdict} /></div>
              <h1 className="font-display mt-5 text-[clamp(36px,5vw,62px)] leading-[0.98] font-black">{top.title}</h1>
              <p className="mt-5 text-lg leading-relaxed text-slate-300">{top.lede}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={`/articles/${top.slug}`} className="rounded-full bg-gold-400 px-7 py-3.5 font-black text-[#171200] transition hover:bg-white">Read the verdict</Link>
                <a href={top.shortUrl} target="_blank" rel="noreferrer" className="rounded-full border border-white/30 px-7 py-3.5 font-black transition hover:border-gold-400 hover:text-gold-400">▶ Watch the Short</a>
              </div>
            </div>
            <div className="relative min-h-[380px] md:min-h-[560px]">
              <Image src={top.image} alt={top.imageAlt} fill priority sizes="(max-width:768px) 100vw,40vw" className="object-cover object-top" />
            </div>
          </article>
          <aside className="grid gap-8">
            <section className="rise rounded-[28px] bg-white p-8 text-slate-900 shadow-2xl" style={{ animationDelay: "0.1s" }}>
              <p className="text-xs font-black tracking-[0.2em] text-gold-500 uppercase">The standard</p>
              <h2 className="font-display mt-3 text-4xl font-black">Not first.<br />Verified.</h2>
              <p className="mt-4 leading-relaxed text-slate-600">Primary sources first, then 5–7 independent references. <strong>CONFIRMED</strong> means evidence settles it. <strong>DEVELOPING</strong> means it doesn&apos;t yet.</p>
              <Link href="/how-we-verify" className="mt-5 inline-block font-black text-navy-800 hover:text-gold-500">How we verify →</Link>
              <dl className="mt-7 divide-y divide-slate-100">
                {[["References per story", "5–7"], ["Verified Shorts daily", "2"], ["Allegations as fact", "0"]].map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between py-3.5"><dt className="font-semibold text-slate-600">{k}</dt><dd className="font-display text-3xl font-black text-navy-800">{v}</dd></div>
                ))}
              </dl>
            </section>
            <section className="rise rounded-[28px] bg-gold-400 p-8 text-[#171200] shadow-2xl" style={{ animationDelay: "0.2s" }}>
              <p className="text-xs font-black tracking-[0.2em] uppercase">Free newsletter</p>
              <h2 className="font-display mt-3 text-3xl font-black">The verdict, before the noise.</h2>
              <p className="mt-3 leading-relaxed">Two verified AI stories a day. What happened, what&apos;s proven, what isn&apos;t.</p>
              <div className="mt-6"><NewsletterForm /></div>
            </section>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8" aria-labelledby="latest">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div><p className="text-xs font-black tracking-[0.2em] text-gold-500 uppercase">Claim by claim</p>
          <h2 id="latest" className="font-display mt-2 text-[clamp(34px,4vw,52px)] font-black">Latest verdicts</h2></div>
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
