"use client";
import { useMemo, useState } from "react";
import { articles } from "@/lib/articles";
import { ArticleCard } from "@/components/ui";
export default function SearchClient() {
  const [q, setQ] = useState("");
  const results = useMemo(() => {
    const n = q.trim().toLowerCase();
    if (!n) return articles;
    return articles.filter((a) => [a.title, a.lede, a.categoryLabel, a.verdict, ...a.checked.map((c) => c.claim + " " + c.finding)].join(" ").toLowerCase().includes(n));
  }, [q]);
  return <>
    <label className="sr-only" htmlFor="site-search">Search verdicts</label>
    <input id="site-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} autoFocus
      placeholder="Search Huang, ban, lawsuit, judge…" className="w-full rounded-full border border-slate-300 bg-white px-7 py-5 text-lg shadow-xl outline-none focus:ring-4 focus:ring-gold-400/50" />
    <p className="mt-5 font-bold text-slate-600" role="status">{results.length} verdict{results.length === 1 ? "" : "s"} found</p>
    <div className="mt-8 grid gap-7 md:grid-cols-2 xl:grid-cols-3">{results.map((a) => <ArticleCard key={a.slug} article={a} />)}</div>
    {!results.length && <p className="mt-10 text-lg text-slate-600">No verdict matches yet. Try a name, company, or “ban”.</p>}
  </>;
}
