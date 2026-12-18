import { EditorialArt } from "@/components/art";
import Image from "next/image";
import Link from "next/link";
import { articles, formatDate, type Article } from "@/lib/articles";

export function Badge({ verdict }: { verdict: Article["verdict"] }) {
  return verdict === "CONFIRMED"
    ? <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-400 px-3 py-1 text-[11px] font-black tracking-[0.12em] text-[#1a1400] shadow">✓ CONFIRMED</span>
    : <span className="inline-flex items-center gap-1.5 rounded-full bg-red-600 px-3 py-1 text-[11px] font-black tracking-[0.12em] text-white shadow">● REPORTED — DEVELOPING</span>;
}

export function ArticleCard({ article, priority = false, artVariant = "a" }: { article: Article; priority?: boolean; artVariant?: "a" | "b" | "c" }) {
  const watch = article.shortUrl ?? article.facebookUrl;
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_14px_40px_rgba(6,13,36,0.07)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_rgba(6,13,36,0.16)]">
      <Link href={`/articles/${article.slug}`} className="relative block aspect-[16/9] overflow-hidden bg-navy-900" aria-label={article.title}>
        {article.cover
          ? <Image src={article.cover} alt={article.imageAlt} fill sizes="(max-width: 768px) 90vw, 420px" className="object-cover object-[50%_18%] transition duration-500 group-hover:scale-[1.03]" />
          : <EditorialArt slug={article.slug} title={article.title} variant={artVariant} className="h-full w-full transition duration-500 group-hover:scale-[1.03]" />}
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex flex-wrap items-center gap-3"><Badge verdict={article.verdict} />
          <p className="text-xs font-bold tracking-[0.14em] text-slate-500 uppercase">
            <Link className="text-navy-700 hover:text-gold-500" href={`/category/${article.category}`}>{article.categoryLabel}</Link>
            <span aria-hidden> · </span><time dateTime={article.date}>{formatDate(article.date)}</time>
          </p></div>
        <h3 className="font-display text-[22px] leading-[1.15] font-extrabold">
          <Link href={`/articles/${article.slug}`} className="hover:underline decoration-gold-400 decoration-4 underline-offset-4">{article.title}</Link>
        </h3>
        <p className="flex-1 leading-relaxed text-slate-600">{article.lede}</p>
        <p className="tabular text-sm font-bold text-slate-500">{article.sources.length} linked references</p>
        <div className="flex items-center justify-between border-t border-slate-100 pt-4">
          <Link href={`/articles/${article.slug}`} className="font-black text-navy-800 hover:text-gold-500">Read the verdict →</Link>
          {watch && <a href={watch} target="_blank" rel="noreferrer" className="min-h-11 content-center text-sm font-bold text-slate-500 hover:text-navy-800">▶ {article.shortUrl ? "Watch the Short" : "Watch the verdict video"}</a>}
        </div>
      </div>
    </article>
  );
}

let formSeq = 0;
export function NewsletterForm({ dark = false, id }: { dark?: boolean; id?: string }) {
  const fid = id ?? `nl-${++formSeq}`;
  return (
    <form action="/api/newsletter" method="post" className="w-full">
      <label className="sr-only" htmlFor={fid}>Email address</label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input id={fid} name="email" type="email" required autoComplete="email" placeholder="you@example.com"
          className="min-h-12 min-w-0 flex-1 rounded-full border border-slate-300 bg-white px-5 py-3.5 text-slate-900 outline-none placeholder:text-slate-400 focus:ring-4 focus:ring-gold-400/50" />
        <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
        <button className={`min-h-12 shrink-0 rounded-full px-7 py-3.5 font-black transition ${dark ? "bg-gold-400 text-[#171200] hover:bg-white" : "bg-navy-900 text-white hover:bg-gold-400 hover:text-[#171200]"}`}>Get free verdicts</button>
      </div>
      <p className={`mt-3 text-sm ${dark ? "text-slate-300" : "text-slate-500"}`}>Free daily briefing. No spam, unsubscribe anytime.</p>
    </form>
  );
}

export function SubscribeBlock({ id }: { id?: string }) {
  return (
    <section id={id} className="scroll-mt-40 rounded-[24px] border border-slate-200 bg-white p-7 shadow-[0_16px_45px_rgba(6,13,36,0.07)] md:p-9" aria-label="Free newsletter">
      <p className="text-xs font-black tracking-[0.2em] text-gold-500 uppercase">Free newsletter</p>
      <h2 className="font-display mt-2 text-[clamp(24px,3vw,32px)] font-black text-navy-900">The verdict, before the noise.</h2>
      <p className="mt-2 mb-6 leading-relaxed text-slate-600">Two verified AI stories a day for busy professionals and founders — what happened, what&apos;s proven, what isn&apos;t. <Link href="/sample" className="font-black text-navy-800 underline decoration-gold-400 decoration-2 underline-offset-4">Read a sample issue</Link></p>
      <NewsletterForm />
    </section>
  );
}

export function MostWatched() {
  const picks = ["stubb-trump-ai-rules", "characterai-chats-sale", "jensen-huang-one-dollar-salary", "states-sue-ai-giants"]
    .map((s) => articles.find((a) => a.slug === s)!).filter(Boolean);
  return (
    <section aria-labelledby="editors-picks" className="overflow-hidden rounded-[28px] bg-navy-900 text-white shadow-2xl">
      <div className="grid md:grid-cols-[1fr_1.6fr]">
        <div className="p-8 md:p-10">
          <p className="text-xs font-black tracking-[0.18em] text-gold-400 uppercase">Start here</p>
          <h2 id="editors-picks" className="font-display mt-3 text-4xl font-black">Editor&apos;s picks</h2>
          <p className="mt-4 leading-relaxed text-slate-300">The four verdicts that show the standard best: a primary filing, a court record, a leaked draft labelled as one, and a claim we refused to upgrade.</p>
        </div>
        <ol className="divide-y divide-white/10">
          {picks.map((a, i) => (
            <li key={a.slug}>
              <Link href={`/articles/${a.slug}`} className="flex min-h-11 items-center gap-5 p-6 transition hover:bg-white/5 md:px-10">
                <span className="font-display text-4xl font-black text-gold-400">{i + 1}</span>
                <span className="flex-1"><span className="block font-display text-lg leading-snug font-extrabold">{a.title}</span>
                <span className="text-sm text-slate-400">{formatDate(a.date)} · {a.verdict} · {a.sources.length} references</span></span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
