import Link from "next/link";
export default function StaticPage({ kicker, title, lede, children }: { kicker: string; title: string; lede: string; children: React.ReactNode }) {
  return <main>
    <header className="bg-[radial-gradient(900px_420px_at_90%_-10%,#27408f_0,transparent_55%),linear-gradient(135deg,#04091f,#0b183d)] text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
        <p className="text-xs font-black tracking-[0.2em] text-gold-400 uppercase">{kicker}</p>
        <h1 className="font-display mt-4 max-w-4xl text-[clamp(32px,4.5vw,48px)] leading-[0.98] font-black">{title}</h1>
        <p className="mt-6 max-w-3xl text-xl leading-relaxed text-slate-300">{lede}</p>
      </div>
    </header>
    <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
      <div className="max-w-3xl space-y-10 text-lg leading-relaxed text-slate-700 [&_h2]:font-display [&_h2]:text-3xl [&_h2]:font-black [&_h2]:text-slate-950 [&_a]:font-black [&_a]:text-navy-800 [&_a]:underline [&_a]:decoration-gold-400 [&_a]:decoration-2 [&_a]:underline-offset-4 [&_li]:ml-6 [&_li]:list-disc">
        {children}
      </div>
      <div className="mt-16 max-w-3xl rounded-3xl bg-navy-900 p-8 text-white">
        <h2 className="font-display text-3xl font-black">AI news, verified before it&apos;s published.</h2>
        <Link href="/" className="mt-5 inline-block rounded-full bg-gold-400 px-7 py-3.5 font-black text-[#171200] no-underline hover:bg-white">Read latest verdicts</Link>
      </div>
    </section>
  </main>;
}
