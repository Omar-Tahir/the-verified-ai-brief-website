import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getArticle, formatInstantDate, publishedISO, readMins, type Article } from "@/lib/articles";
import { Badge, SubscribeBlock } from "@/components/ui";
export const metadata: Metadata = { title: "Sample issue", description: "A complete sample issue of the free daily briefing: three verdicts with direct answers, claim-by-claim checks, what is not confirmed, and linked sources.", openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630 }], type: "website", url: "/sample", title: "Sample issue", description: "A complete sample issue of the free daily briefing: three verdicts with direct answers, claim-by-claim checks, what is not confirmed, and linked sources." }, twitter: { card: "summary_large_image", title: "Sample issue", description: "A complete sample issue of the free daily briefing: three verdicts with direct answers, claim-by-claim checks, what is not confirmed, and linked sources.", images: ["/opengraph-image"] }, alternates: { canonical: "/sample" } };

function IssueVerdict({ a, n }: { a: Article; n: number }) {
  return (
    <article className="mt-10 rounded-[24px] border border-slate-200 bg-white p-7 shadow-xl md:p-10">
      <p className="text-xs font-black tracking-[0.2em] text-gold-500 uppercase">Verdict {n} of 3 · {a.categoryLabel}</p>
      <div className="mt-4 flex flex-wrap items-center gap-3"><Badge verdict={a.verdict} /><span className="tabular text-sm font-bold text-slate-500">{formatInstantDate(publishedISO(a))} UTC · {readMins(a)} min read · {a.sources.length} linked references</span></div>
      <figure className="relative mt-6 aspect-[16/9] overflow-hidden rounded-2xl"><Image src={a.image} alt={a.imageAlt} fill sizes="(max-width: 768px) 90vw, 720px" className="object-cover" /><span className="absolute top-3 left-3"><Badge verdict={a.verdict} /></span></figure>
      <h2 className="font-display mt-5 text-3xl leading-tight font-extrabold">{a.title}</h2>
      <p className="mt-4 text-lg leading-relaxed text-slate-700"><strong>Direct answer:</strong> {a.lede}</p>
      {a.analysis.map((para) => <p key={para.slice(0, 24)} className="mt-4 leading-[1.75] text-slate-600">{para}</p>)}
      <h3 className="font-display mt-8 text-xl font-extrabold">What we checked</h3>
      <ul className="mt-3 space-y-3 leading-relaxed text-slate-600">{a.checked.map((c) => <li key={c.claim}><strong className="text-slate-900">✓ {c.claim}.</strong> {c.finding}</li>)}</ul>
      <h3 className="font-display mt-8 text-xl font-extrabold text-red-800">What is not confirmed</h3>
      <p className="mt-3 leading-relaxed text-slate-600">{a.notConfirmed}</p>
      <h3 className="font-display mt-8 text-xl font-extrabold">Why it matters</h3>
      <p className="mt-3 leading-relaxed text-slate-600">{a.whyItMatters}</p>
      <h3 className="font-display mt-8 text-xl font-extrabold">Sources</h3>
      <ol className="mt-3 list-decimal space-y-2 pl-6 leading-relaxed text-slate-600">
        {a.sources.map((s) => <li key={s.url}><a className="font-bold text-navy-800 underline decoration-gold-400 decoration-2 underline-offset-4" href={s.url} target="_blank" rel="noopener noreferrer">{s.publisher} — {s.title}</a></li>)}
      </ol>
      <p className="mt-8 flex flex-wrap gap-5">
        <Link href={`/articles/${a.slug}`} className="font-black text-navy-800 hover:text-gold-500">Full verdict page →</Link>
        {(a.shortUrl ?? a.facebookUrl) && <a href={a.shortUrl ?? a.facebookUrl} target="_blank" rel="noreferrer" className="font-black text-navy-800 hover:text-gold-500">▶ {a.shortUrl ? "Watch the Short" : "Watch the verdict video"}</a>}
      </p>
    </article>
  );
}

export default function Sample() {
  const issue = [getArticle("states-sue-ai-giants")!, getArticle("ai-agent-degree")!, getArticle("korea-ai-exam-ban")!];
  return <main id="main" className="mx-auto max-w-3xl px-5 py-14 lg:px-8">
    <p className="text-xs font-black tracking-[0.2em] text-gold-500 uppercase">Sample issue · Free daily briefing · {formatInstantDate(publishedISO(issue[0]))} UTC</p>
    <h1 className="font-display mt-4 text-[clamp(32px,4.5vw,48px)] leading-[1.02] font-black text-navy-900">This is what lands in your inbox.</h1>
    <p className="mt-5 text-lg leading-relaxed text-slate-600">A complete issue, exactly as subscribers receive it: <strong>three verdicts</strong> — confirmed and still developing — each with a direct answer first, then the checks, then what is <em>not</em> confirmed, with every source linked. No hype, no allegation dressed as fact.</p>
    <div className="mt-8"><SubscribeBlock /></div>
    {issue.map((a, i) => <IssueVerdict key={a.slug} a={a} n={i + 1} />)}
    <p className="mt-10 text-center text-sm font-bold tracking-wide text-slate-500 uppercase">— End of issue · Three more verdicts tomorrow —</p>
    <div className="mt-8"><SubscribeBlock /></div>
  </main>;
}
