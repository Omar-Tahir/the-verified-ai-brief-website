import Link from "next/link";
import { refWording } from "@/lib/articles";
import { SubscribeBlock } from "@/components/ui";
export default function StaticPage({ kicker, title, lede, children }: { kicker: string; title: string; lede: string; children: React.ReactNode }) {
  return <main id="main">
    <header className="bg-[radial-gradient(900px_420px_at_90%_-10%,#27408f_0,transparent_55%),linear-gradient(135deg,#04091f,#0b183d)] text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 lg:grid-cols-[1.4fr_0.6fr] lg:px-8 lg:py-20"><div>
        <p className="text-xs font-black tracking-[0.2em] text-gold-400 uppercase">{kicker}</p>
        <h1 className="font-display mt-4 max-w-4xl text-[clamp(32px,4.5vw,48px)] leading-[0.98] font-black">{title}</h1>
        <p className="mt-6 max-w-3xl text-xl leading-relaxed text-slate-300">{lede}</p>
      </div>
    <aside className="rounded-3xl border border-white/15 bg-white/5 p-7" aria-label="Our standard"><p className="text-xs font-black tracking-[0.2em] text-gold-400 uppercase">The standard</p><ul className="mt-4 space-y-3 leading-relaxed text-slate-200"><li>✓ Primary sources first, linked</li><li>✓ {refWording}</li><li>✓ Allegations labelled</li><li>✓ Corrections in public</li></ul></aside></div></header>
    <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
      <div className="mx-auto max-w-3xl space-y-10 text-lg leading-relaxed text-slate-700 [&_h2]:font-display [&_h2]:text-3xl [&_h2]:font-black [&_h2]:text-slate-950 [&_a]:font-black [&_a]:text-navy-800 [&_a]:underline [&_a]:decoration-gold-400 [&_a]:decoration-2 [&_a]:underline-offset-4 [&_li]:ml-6 [&_li]:list-disc">
        {children}
      </div>
      <div className="mx-auto mt-16 max-w-3xl"><SubscribeBlock /></div>
    </section>
  </main>;
}
