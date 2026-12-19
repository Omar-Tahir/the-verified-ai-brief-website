"use client";
import Link from "next/link";
import { useState } from "react";

export interface TickerItem { slug: string; title: string; verdict: string }
export default function Ticker({ articles }: { articles: TickerItem[] }) {
  const [paused, setPaused] = useState(false);
  const items = [...articles, ...articles];
  return (
    <div className="ticker flex items-stretch bg-black text-white" aria-label="Latest verdict headlines">
      <button type="button" onClick={() => setPaused((p) => !p)} aria-pressed={paused}
        aria-label={paused ? "Play headlines ticker" : "Pause headlines ticker"}
        className="min-h-11 shrink-0 px-4 text-sm font-black text-gold-400 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-gold-400">
        {paused ? "▶" : "❚❚"}<span className="sr-only">{paused ? "Play" : "Pause"}</span>
      </button>
      <div className="overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,black_4%,black_96%,transparent)]">
        <div className={`ticker-track flex w-max gap-10 pr-10 text-[12px] font-bold tracking-wide ${paused ? "[animation-play-state:paused]" : ""}`}>
          {items.map((a, i) => (
            <Link key={i} href={`/articles/${a.slug}`} tabIndex={i < articles.length ? 0 : -1} aria-hidden={i >= articles.length}
              className="whitespace-nowrap hover:text-gold-400 focus-visible:outline-2 focus-visible:outline-gold-400">
              <span className="text-gold-400">● {a.verdict === "CONFIRMED" ? "Confirmed" : "Reported — Developing"}</span>&nbsp; {a.title}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
