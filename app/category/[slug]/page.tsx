import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, categories, entities, formatInstantDate, publishedISO, refWording } from "@/lib/articles";
import { ArticleCard, Badge, SubscribeBlock } from "@/components/ui";
import Image from "next/image";
export function generateStaticParams() { return categories.map((c) => ({ slug: c.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const c = categories.find((x) => x.slug === slug); if (!c) return {};
  const description = `${c.label}, verified: every story carries a CONFIRMED or REPORTED — DEVELOPING verdict, claim-by-claim checks and linked primary sources.`;
  return { title: c.label, description, alternates: { canonical: `/category/${c.slug}` },
    openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630 }], type: "website", url: `/category/${c.slug}`, title: `${c.label} — verified verdicts`, description },
    twitter: { card: "summary_large_image", title: `${c.label} — verified verdicts`, description, images: ["/opengraph-image"] } };
}
const definitions: Record<string, string> = {
  lawsuits: "Court filings, regulator actions and legal claims about AI — read from the complaint and the docket first, with allegations labelled as allegations until a court rules.",
  regulation: "Laws, proposals and government decisions that set the rules for AI. A proposal is never reported as a law, and a speech is never reported as a statute.",
  jobs: "What AI is doing to work: pay, hiring, firing and workplace rules — checked against filings, proposals and employer documents, not vibes.",
  safety: "AI systems and the people they can harm — children, patients, workers and users — checked against regulator filings and company statements, with allegations labelled until a court or regulator settles them.",
  money: "AI and money: banks, payments, salaries and markets — checked against regulator notices, filings and company statements, with allegations labelled.",
  cheating: "AI in exams, credentials and professional documents. We separate proven misconduct from suspicion, and totals from subsets.",
};
export default async function Category({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const c = categories.find((x) => x.slug === slug); if (!c) notFound();
  const list = articles.filter((a) => a.category === c.slug);
  const lead = list[0];
  return <main id="main">
    <header className="bg-navy-900 text-white"><div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
      <div>
        <p className="text-xs font-black tracking-[0.2em] text-gold-400 uppercase">Section · <span className="tabular">{list.length}</span> {list.length === 1 ? "verdict" : "verdicts"}</p>
        <h1 className="font-display mt-3 text-[clamp(32px,4.5vw,48px)] font-black">{c.label}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-300"><strong className="text-white">What counts as a verdict here:</strong> {definitions[c.slug]}</p>
        <p className="mt-3 max-w-2xl leading-relaxed text-slate-300">This hub collects every {c.label.toLowerCase()} verdict we have published, newest first, so a developing story can be followed from first filing to final outcome without trusting a headline.</p><p className="mt-3 max-w-2xl leading-relaxed text-slate-400">Confirmed means proven against primary documents. Developing means credible reporting, facts still moving — and we say so on the card, not in a footnote.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="#subscribe" className="min-h-11 content-center rounded-full bg-gold-400 px-6 py-3 font-black text-[#171200] hover:bg-white">Subscribe free</Link>
          <Link href="/how-we-verify" className="min-h-11 content-center rounded-full border border-white/30 px-6 py-3 font-black hover:border-gold-400 hover:text-gold-400">How we verify</Link>
        </div>
      </div>
      <aside className="rounded-3xl border border-white/15 bg-white/5 p-7" aria-label="Section standard">
        {lead && <figure className="relative aspect-[16/9] overflow-hidden rounded-2xl"><Image src={lead.image} alt={lead.imageAlt} fill sizes="(max-width: 1024px) 90vw, 480px" className="object-cover" /><span className="absolute top-3 left-3"><Badge verdict={lead.verdict} /></span></figure>}
        <p className="mt-5 text-xs font-black tracking-[0.2em] text-gold-400 uppercase">The standard in this section</p>
        <ul className="mt-3 space-y-2 leading-relaxed text-slate-200">
          <li>✓ {refWording}</li>
          <li>✓ Allegations labelled, never stated as fact</li>
          <li>✓ What is not confirmed, stated on every verdict</li>
          <li>✓ Corrections in public</li>
        </ul>
        {list.length < 3 && <p className="mt-4 leading-relaxed text-slate-300">New section: the archive grows three verdicts a day. The methodology and subscribe block carry this page until it fills — no lone card in empty space.</p>}
        {lead && <p className="mt-4 flex flex-wrap items-center gap-3"><Badge verdict={lead.verdict} /><span className="text-sm text-slate-300"><time dateTime={publishedISO(lead)}>{formatInstantDate(publishedISO(lead))} UTC</time></span><Link href={`/articles/${lead.slug}`} className="font-bold text-white underline decoration-gold-400 decoration-2 underline-offset-4">Latest: {lead.title}</Link></p>}
      </aside>
    </div></header>
    <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
      <nav aria-label="More sections and topics" className="mb-10 flex flex-wrap gap-2">
        {categories.filter((x) => x.slug !== c.slug).map((x) => <Link key={x.slug} href={`/category/${x.slug}`} className="rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-sm font-bold hover:border-navy-900">{x.label}</Link>)}
        {entities.map((x) => <Link key={x.slug} href={`/topics/${x.slug}`} className="rounded-full border border-gold-400/70 bg-white px-3.5 py-1.5 text-sm font-bold text-navy-800 hover:border-gold-500">{x.label} verdicts</Link>)}
        <Link href="/archive" className="rounded-full bg-navy-900 px-3.5 py-1.5 text-sm font-bold text-white">Full archive</Link>
      </nav>
      {list.length ? <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">{list.map((a) => <ArticleCard key={a.slug} article={a} />)}</div>
      : <p className="text-lg text-slate-600">No verdicts in this section yet.</p>}
    </section><section id="subscribe" className="mx-auto max-w-7xl scroll-mt-40 px-5 pb-20 lg:px-8"><SubscribeBlock /></section></main>;
}
