import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, categories, entities, refWording } from "@/lib/articles";
import { ArticleCard, SubscribeBlock } from "@/components/ui";
export function generateStaticParams() { return entities.map((e) => ({ slug: e.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const e = entities.find((x) => x.slug === slug); if (!e) return {};
  const description = `${e.label} AI news, verified: ${e.blurb}`.slice(0, 165);
  return { title: { absolute: `${e.label} AI News, Verified | The Verified AI Brief` }, description,
    alternates: { canonical: `/topics/${e.slug}` },
    openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630 }], type: "website", url: `/topics/${e.slug}`, title: `${e.label} AI news, verified`, description },
    twitter: { card: "summary_large_image", title: `${e.label} AI news, verified`, description, images: ["/opengraph-image"] } };
}
export default async function Topic({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const e = entities.find((x) => x.slug === slug); if (!e) notFound();
  const list = articles.filter((a) => a.entities?.includes(e.slug));
  return <main id="main">
    <header className="bg-navy-900 text-white"><div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
      <p className="text-xs font-black tracking-[0.2em] text-gold-400 uppercase">Topic · <span className="tabular">{list.length}</span> verdicts</p>
      <h1 className="font-display mt-3 text-[clamp(32px,4.5vw,48px)] font-black">{e.label}: AI news, verified</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-300">{e.blurb}</p>
      <p className="mt-3 max-w-2xl leading-relaxed text-slate-400">{refWording}. Allegations labelled, what is not confirmed stated on every verdict.</p>
      <p className="mt-6 flex flex-wrap gap-2">{entities.filter((x) => x.slug !== e.slug).map((x) => <Link key={x.slug} href={`/topics/${x.slug}`} className="rounded-full border border-white/30 px-3.5 py-1.5 text-sm font-bold hover:border-gold-400 hover:text-gold-400">{x.label}</Link>)}
      {categories.map((x) => <Link key={x.slug} href={`/category/${x.slug}`} className="rounded-full border border-gold-400/60 px-3.5 py-1.5 text-sm font-bold text-gold-400 hover:bg-gold-400 hover:text-[#171200]">{x.label}</Link>)}</p>
      <p className="mt-6 max-w-2xl leading-relaxed text-slate-300">Follow {e.label} across lawsuits, regulation, jobs and money in one place — {list.length} verdicts so far, newest first, each dated and scored CONFIRMED or REPORTED — DEVELOPING.</p><p className="mt-3 max-w-2xl leading-relaxed text-slate-400">Every verdict below states what is confirmed, what is only reported, and what would change the verdict — with the primary documents linked so you can check the receipts yourself.</p>
    </div></header>
    <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
      <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">{list.map((a) => <ArticleCard key={a.slug} article={a} />)}</div>
    </section><section id="subscribe" className="mx-auto max-w-7xl scroll-mt-40 px-5 pb-20 lg:px-8"><SubscribeBlock /></section></main>;
}
