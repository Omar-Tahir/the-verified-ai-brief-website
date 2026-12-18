import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { articles, categories } from "@/lib/articles";
import { ArticleCard, SubscribeBlock } from "@/components/ui";
export function generateStaticParams() { return categories.map((c) => ({ slug: c.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const c = categories.find((x) => x.slug === slug); if (!c) return {};
  return { title: c.label, description: `Verified ${c.label} stories with CONFIRMED or DEVELOPING verdicts, claim checks and primary sources.`, alternates: { canonical: `/category/${c.slug}` } };
}
export default async function Category({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const c = categories.find((x) => x.slug === slug); if (!c) notFound();
  const list = articles.filter((a) => a.category === c.slug);
  return <main id="main">
    <header className="bg-navy-900 text-white"><div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
      <p className="text-xs font-black tracking-[0.2em] text-gold-400 uppercase">Section</p>
      <h1 className="font-display mt-3 text-[clamp(32px,4.5vw,48px)] font-black">{c.label}</h1>
      <p className="mt-4 max-w-2xl text-lg text-slate-300">{c.label} verdicts: what counts here is a claim with public consequences, checked against primary documents. Confirmed means proven; developing means not yet.{list.length<3?" This is a new section — the archive is growing two verdicts a day; subscribe below and read the methodology while it fills.":""}</p>
    </div></header>
    <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
      {list.length ? <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">{list.map((a) => <ArticleCard key={a.slug} article={a} />)}</div>
      : <p className="text-lg text-slate-600">No verdicts in this section yet.</p>}
    </section><section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8"><SubscribeBlock /></section></main>;
}
