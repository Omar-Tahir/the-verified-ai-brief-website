"use client";
import { useEffect, useRef, useState } from "react";

interface Source { publisher: string; title: string; url: string }
interface Msg { role: "user" | "bot"; text: string; verdict?: string; article?: { title: string; url: string }; notConfirmed?: string; sources?: Source[] }
const SUGGESTED = ["Did Jensen Huang really take a $1 salary?", "Can 190 million Character.AI chats be sold?", "What happens if you cheat with AI in Korea's exam?", "Why did US states ask for $0?"];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ role: "bot", text: "Ask the verdicts. I only answer questions about The Verified AI Brief — our published verdicts, their linked sources, how we verify, and the newsletter. Anything else, I'll politely decline." }]);
  const logRef = useRef<HTMLDivElement>(null);
  useEffect(() => { logRef.current?.scrollTo({ top: logRef.current.scrollHeight }); }, [msgs, open]);

  async function ask(q: string) {
    const question = q.trim(); if (!question || busy) return;
    setMsgs((m) => [...m, { role: "user", text: question }]); setInput(""); setBusy(true);
    try {
      const res = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question, website: "" }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setMsgs((m) => [...m, { role: "bot", text: data.answer, verdict: data.verdict, article: data.article, notConfirmed: data.notConfirmed, sources: data.sources }]);
    } catch (e) {
      setMsgs((m) => [...m, { role: "bot", text: e instanceof Error ? e.message : "Something went wrong. Try again." }]);
    } finally { setBusy(false); }
  }

  return (
    <div className="fixed right-3 bottom-3 z-50 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {open && (
        <section role="dialog" aria-label="Ask the verdicts chatbot" className="flex max-h-[min(620px,calc(100dvh-110px))] w-[min(400px,calc(100vw-32px))] flex-col overflow-hidden rounded-3xl bg-white shadow-[0_24px_70px_rgba(4,9,31,0.4)] ring-1 ring-navy-900/15">
          <header className="bg-navy-900 px-5 py-4 text-white">
            <p className="font-display text-lg font-black">Ask the <span className="text-gold-400">verdicts</span></p>
            <p className="text-sm text-slate-300">Grounded in checked stories only. Questions are not stored.</p>
          </header>
          <div ref={logRef} aria-live="polite" className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {msgs.map((m, i) => (
              <div key={i} className={m.role === "user" ? "ml-10 rounded-2xl rounded-br-sm bg-navy-900 px-4 py-3 text-white" : "mr-6 rounded-2xl rounded-bl-sm bg-slate-100 px-4 py-3 text-slate-900"}>
                {m.verdict && <span className={`mb-2 inline-block rounded-full px-2.5 py-1 text-xs font-black tracking-wide uppercase ${m.verdict === "Confirmed" ? "bg-gold-400 text-[#171200]" : "bg-amber-200 text-amber-950"}`}>{m.verdict}</span>}
                <p className="leading-relaxed whitespace-pre-wrap">{m.text}</p>
                {m.notConfirmed && <p className="mt-2 text-sm text-slate-600"><strong>Not confirmed:</strong> {m.notConfirmed}</p>}
                {m.sources && m.sources.length > 0 && (
                  <ul className="mt-3 space-y-1.5 text-sm">
                    {m.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="font-bold text-navy-900 underline decoration-gold-400 underline-offset-2">[{s.publisher}] {s.title}</a></li>)}
                  </ul>
                )}
                {m.article && <a href={m.article.url} className="mt-3 inline-block font-black text-navy-900 underline decoration-gold-400 underline-offset-4">Read the full verdict →</a>}
              </div>
            ))}
            {busy && <p className="text-sm text-slate-500">Checking the verdicts…</p>}
          </div>
          <div className="border-t border-slate-200 px-4 py-3">
            <div className="mb-3 flex flex-wrap gap-2">
              {SUGGESTED.map((s) => <button key={s} onClick={() => ask(s)} disabled={busy} className="min-h-11 rounded-full border border-navy-900/25 px-3 py-2 text-left text-sm font-bold hover:border-gold-500 disabled:opacity-50">{s}</button>)}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); ask(input); }} className="flex gap-2">
              <label htmlFor="chat-q" className="sr-only">Ask about a verified story</label>
              <input id="chat-q" value={input} onChange={(e) => setInput(e.target.value)} maxLength={500} placeholder="Ask about a checked story…" className="min-h-11 min-w-0 flex-1 rounded-full border border-slate-300 px-4" />
              <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              <button type="submit" disabled={busy || !input.trim()} className="min-h-11 shrink-0 rounded-full bg-gold-400 px-5 font-black text-[#171200] disabled:opacity-50">Ask</button>
            </form>
          </div>
        </section>
      )}
      <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close Ask the verdicts chat" : "Open Ask the verdicts chat"} className="min-h-11 rounded-full bg-navy-900 px-4 py-2.5 text-sm font-black text-white shadow-[0_16px_40px_rgba(4,9,31,0.45)] ring-2 ring-gold-400 transition hover:bg-navy-950 sm:min-h-12 sm:px-6 sm:py-3 sm:text-base">
        {open ? "Close ✕" : "✓ Ask the verdicts"}
      </button>
    </div>
  );
}
