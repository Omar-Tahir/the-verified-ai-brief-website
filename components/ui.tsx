import Image from "next/image";
import Link from "next/link";
import { articles, formatDate, type Article } from "@/lib/articles";

export function Badge({ verdict }: { verdict: Article["verdict"] }) {
  return verdict === "CONFIRMED"
    ? <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-400 px-3 py-1 text-[11px] font-black tracking-[0.12em] text-[#1a1400]">✓ CONFIRMED</span>
    : <span className="inline-flex items-center gap-1.5 rounded-full bg-red-600 px-3 py-1 text-[11px] font-black tracking-[0.12em] text-white">● REPORTED — DEVELOPING</span>;
}

export function ArticleCard({ article, priority = false }: { article: Article; priority?: boolean }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_14px_40px_rgba(6,13,36,0.07)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_rgba(6,13,36,0.16)]">
      <Link href={`/articles/${article.slug}`} className="relative block aspect-[16/10] overflow-hidden bg-navy-900" aria-label={article.title}>
        <Image src={article.image} alt={article.imageAlt} fill sizes="(max-width:768px) 100vw,(max-width:1200px) 50vw,33vw" priority={priority}
          className="object-cover object-top transition duration-500 group-hover:scale-[1.04]" />
        <span className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-navy-950/70 to-transparent" />
        <span className="absolute bottom-3 left-3"><Badge verdict={article.verdict} /></span>
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <p className="text-xs font-bold tracking-[0.14em] text-slate-500 uppercase">
          <Link className="text-navy-700 hover:text-gold-500" href={`/category/${article.category}`}>{article.categoryLabel}</Link>
          <span aria-hidden> · </span><time dateTime={article.date}>{formatDate(article.date)}</time>
        </p>
        <h3 className="font-display text-[22px] leading-[1.15] font-extrabold">
          <Link href={`/articles/${article.slug}`} className="hover:underline decoration-gold-400 decoration-4 underline-offset-4">{article.title}</Link>
        </h3>
        <p className="flex-1 leading-relaxed text-slate-600">{article.lede}</p>
        <div className="flex items-center justify-between border-t border-slate-100 pt-4">
          <Link href={`/articles/${article.slug}`} className="font-black text-navy-800 hover:text-gold-500">Read the verdict →</Link>
          {article.shortUrl && <a href={article.shortUrl} target="_blank" rel="noreferrer" className="text-sm font-bold text-slate-500 hover:text-navy-800">▶ Short</a>}
        </div>
      </div>
    </article>
  );
}

export function NewsletterForm({ dark = false }: { dark?: boolean }) {
  return (
    <form action="/api/newsletter" method="post" className="w-full">
      <label className="sr-only" htmlFor={dark ? "nl-dark" : "nl-light"}>Email address</label>
      <div className={`flex flex-col gap-3 sm:flex-row ${dark ? "" : ""}`}>
        <input id={dark ? "nl-dark" : "nl-light"} name="email" type="email" required autoComplete="email" placeholder="you@example.com"
          className="min-w-0 flex-1 rounded-full border border-white/20 bg-white px-5 py-3.5 text-slate-900 outline-none placeholder:text-slate-400 focus:ring-4 focus:ring-gold-400/50" />
        <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
        <button className="rounded-full bg-gold-400 px-7 py-3.5 font-black text-[#171200] transition hover:bg-white">Get free verdicts</button>
      </div>
      <p className={`mt-3 text-sm ${dark ? "text-slate-300" : "text-slate-500"}`}>Free daily briefing. No spam, unsubscribe anytime. Paid tier comes later — only after the free list earns it.</p>
    </form>
  );
}

export function MostWatched() {
  const top = [...articles].filter((a) => a.views).sort((a, b) => (b.views ?? 0) - (a.views ?? 0));
  return (
    <section aria-labelledby="most-watched" className="overflow-hidden rounded-[28px] bg-navy-900 text-white shadow-2xl">
      <div className="grid md:grid-cols-[1fr_1.6fr]">
        <div className="p-8 md:p-10">
          <p className="text-xs font-black tracking-[0.18em] text-gold-400 uppercase">Audience signal</p>
          <h2 id="most-watched" className="font-display mt-3 text-4xl font-black">Most watched</h2>
          <p className="mt-4 leading-relaxed text-slate-300">Facebook views as of 17 Dec 2026. Conflict plus a famous name is what travels — so that is what we verify first.</p>
        </div>
        <ol className="divide-y divide-white/10">
          {top.map((a, i) => (
            <li key={a.slug}>
              <Link href={`/articles/${a.slug}`} className="flex items-center gap-5 p-6 transition hover:bg-white/5 md:px-10">
                <span className="font-display text-4xl font-black text-gold-400">{i + 1}</span>
                <span className="flex-1"><span className="block font-display text-lg leading-snug font-extrabold">{a.title}</span>
                <span className="text-sm text-slate-400">{formatDate(a.date)} · {a.verdict}</span></span>
                <span className="text-right"><span className="font-display block text-2xl font-black">{a.views?.toLocaleString()}</span><span className="text-xs tracking-widest text-slate-400 uppercase">views</span></span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
