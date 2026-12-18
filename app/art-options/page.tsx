import type { Metadata } from "next";
import { articles } from "@/lib/articles";
import { ArticleCard } from "@/components/ui";

export const metadata: Metadata = {
  title: "Card art direction options",
  description: "Three editorial art directions shown on real verdict cards for owner selection.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/art-options" },
};

const sample = ["states-sue-ai-giants", "characterai-chats-sale", "korea-ai-exam-ban"]
  .map((s) => articles.find((a) => a.slug === s)!).filter(Boolean);

const options = [
  { id: "a" as const, name: "Option A — Orbital navy (live default)", note: "Deep navy field, gold dashed orbit, data ticks seeded per story, central conceptual motif. Premium, consistent, each card subtly different." },
  { id: "b" as const, name: "Option B — Seal & ledger", note: "Ledger lines behind a gold verdict seal holding the motif. Most institutional; reads like a stamped record." },
  { id: "c" as const, name: "Option C — Light editorial", note: "Off-white field, navy medallion, gold ring. Brightest in feeds and grids; strongest contrast against navy headers." },
];

export default function ArtOptions() {
  return (
    <main id="main" className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
      <p className="text-xs font-black tracking-[0.2em] text-gold-500 uppercase">Owner review · Not indexed</p>
      <h1 className="font-display mt-4 text-[clamp(32px,4.5vw,48px)] leading-[1.02] font-black text-navy-900">Three art directions, on real cards.</h1>
      <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-600">
        Same navy/gold family, no baked-in headline text, correct 16:9 aspect, per-story motifs.
        Option A is live as the default. Tell us A, B or C and it rolls out everywhere in one config change.
      </p>
      {options.map((o) => (
        <section key={o.id} aria-labelledby={`art-${o.id}`} className="mt-14">
          <h2 id={`art-${o.id}`} className="font-display text-3xl font-black text-navy-900">{o.name}</h2>
          <p className="mt-2 max-w-3xl leading-relaxed text-slate-600">{o.note}</p>
          <div className="mt-7 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
            {sample.map((a) => <ArticleCard key={a.slug} article={a} artVariant={o.id} />)}
          </div>
        </section>
      ))}
    </main>
  );
}
