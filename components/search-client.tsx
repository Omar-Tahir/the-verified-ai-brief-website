"use client";
import { useMemo, useState } from "react";
import { articles, categories } from "@/lib/articles";
import { ArticleCard } from "@/components/ui";
export default function SearchClient() {
  const [q, setQ] = useState(""); const [verdict, setVerdict] = useState("ALL"); const [cat, setCat] = useState("ALL");
  const results = useMemo(() => {
    const n = q.trim().toLowerCase();
    return articles.filter((a) =>
      (verdict === "ALL" || a.verdict === verdict) && (cat === "ALL" || a.category === cat) &&
      (!n || [a.title, a.lede, a.categoryLabel, a.verdict, ...a.checked.map((c) => c.claim + " " + c.finding)].join(" ").toLowerCase().includes(n)));
  }, [q, verdict, cat]);
  const sel = "min-h-11 rounded-full border border-slate-300 bg-white px-5 py-2.5 font-bold";
  return <>
    <label className="sr-only" htmlFor="site-search">Search verdicts</label>
    <div className="flex flex-col gap-3 md:flex-row">
      <input id="site-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} autoFocus
        placeholder="Search Huang, ban, lawsuit, judge…" className="min-h-12 flex-1 rounded-full border border-slate-300 bg-white px-7 py-4 text-lg shadow-xl outline-none focus:ring-4 focus:ring-gold-400/50" />
      {q && <button type="button" onClick={() => setQ("")} className={sel}>Clear</button>}
    </div>
    <div className="mt-5 flex flex-wrap gap-3">
      <label className="sr-only" htmlFor="f-verdict">Verdict</label>
      <select id="f-verdict" value={verdict} onChange={(e) => setVerdict(e.target.value)} className={sel}>
        <option value="ALL">All verdicts</option><option value="CONFIRMED">Confirmed</option><option value="DEVELOPING">Reported — Developing</option>
      </select>
      <label className="sr-only" htmlFor="f-cat">Category</label>
      <select id="f-cat" value={cat} onChange={(e) => setCat(e.target.value)} className={sel}>
        <option value="ALL">All categories</option>{categories.map((c) => <option key={c.slug} value={c.slug}>{c.label}</option>)}
      </select>
    </div>
    <p className="tabular mt-5 font-bold text-slate-600" role="status">{results.length} verdict{results.length === 1 ? "" : "s"} found</p>
    <div className="mt-8 grid gap-7 md:grid-cols-2 xl:grid-cols-3">{results.map((a) => <ArticleCard key={a.slug} article={a} />)}</div>
    {!results.length && <p className="mt-10 text-lg text-slate-600">No verdict matches yet. Try a name, company, or “ban” — or clear the filters.</p>}
  </>;
}
