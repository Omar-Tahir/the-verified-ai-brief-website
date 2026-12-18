import type { Metadata } from "next";
import Link from "next/link";
import { getArticle, formatDate, readMins } from "@/lib/articles";
import { Badge, SubscribeBlock } from "@/components/ui";
export const metadata: Metadata = { title: "Sample issue", description: "A full sample of the free daily briefing: direct answer, claim-by-claim checks, what is not confirmed, and named sources.", alternates: { canonical: "/sample" } };
export default function Sample() {
  const a = getArticle("jensen-huang-one-dollar-salary")!;
  return <main id="main" className="mx-auto max-w-3xl px-5 py-14 lg:px-8">
    <p className="text-xs font-black tracking-[0.2em] text-gold-500 uppercase">Sample issue · Free daily briefing</p>
    <h1 className="font-display mt-4 text-[clamp(32px,4.5vw,48px)] leading-[1.02] font-black text-navy-900">This is what lands in your inbox.</h1>
    <p className="mt-5 text-lg leading-relaxed text-slate-600">Two verdicts a day, each in this format: direct answer first, then the checks, then what is <em>not</em> confirmed — with sources linked. No hype, no allegation dressed as fact.</p>
    <article className="mt-10 rounded-[24px] border border-slate-200 bg-white p-7 shadow-xl md:p-10">
      <div className="flex flex-wrap items-center gap-3"><Badge verdict={a.verdict} /><span className="text-sm font-bold text-slate-500">{formatDate(a.date)} · {readMins(a)} min read · {a.sources.length} references</span></div>
      <h2 className="font-display mt-5 text-3xl leading-tight font-extrabold">{a.title}</h2>
      <p className="mt-4 text-lg leading-relaxed text-slate-700"><strong>Direct answer:</strong> {a.lede}</p>
      <h3 className="font-display mt-8 text-xl font-extrabold">What we checked</h3>
      <ul className="mt-3 space-y-3 leading-relaxed text-slate-600">{a.checked.map(c=><li key={c.claim}><strong className="text-slate-900">✓ {c.claim}.</strong> {c.finding}</li>)}</ul>
      <h3 className="font-display mt-8 text-xl font-extrabold text-red-800">What is not confirmed</h3>
      <p className="mt-3 leading-relaxed text-slate-600">{a.notConfirmed}</p>
      <h3 className="font-display mt-8 text-xl font-extrabold">Sources</h3>
      <ol className="mt-3 list-decimal space-y-2 pl-6 leading-relaxed text-slate-600">{a.sources.map(s=><li key={s.url}><a className="font-bold text-navy-800 underline decoration-gold-400 decoration-2 underline-offset-4" href={s.url} target="_blank" rel="noopener noreferrer">{s.publisher} — {s.title}</a></li>)}</ol>
      <p className="mt-8"><Link href={`/articles/${a.slug}`} className="font-black text-navy-800 hover:text-gold-500">Full verdict page →</Link></p>
    </article>
    <div className="mt-10"><SubscribeBlock /></div>
  </main>;
}
