import { articles, type Article } from "@/lib/articles";

const STOP = new Set("the a an and or of to in on for is are was were did does do can could will would what who when where why how is it its this that with from by at as be been has have had i you we they he she his her their our your me my about into than then there here".split(" "));
const tokens = (s: string) => s.toLowerCase().replace(/[^a-z0-9$ ]/g, " ").split(/\s+/).filter((t) => t.length > 1 && !STOP.has(t));

function score(article: Article, qTokens: string[], raw: string) {
  let s = 0;
  const fields: [string, number][] = [
    [article.title, 6], [article.lede, 3], [article.categoryLabel, 2],
    [article.checked.map((c) => `${c.claim} ${c.finding}`).join(" "), 3],
    [article.notConfirmed, 2], [article.whyItMatters, 1],
    [article.sources.map((x) => `${x.publisher} ${x.title} ${x.supports}`).join(" "), 2],
  ];
  for (const t of qTokens) for (const [text, w] of fields) if (text.toLowerCase().includes(t)) s += w;
  if (raw.includes("$1") && article.slug.includes("huang")) s += 12;
  if (raw.includes("190") && article.slug.includes("characterai")) s += 12;
  if (raw.includes("222") && article.slug.includes("korea")) s += 12;
  return s;
}

export interface ChatResult {
  matched: boolean;
  answer: string;
  verdict?: string;
  article?: { title: string; url: string };
  notConfirmed?: string;
  sources: { publisher: string; title: string; url: string }[];
  suggestions: string[];
}

export const SUGGESTIONS = [
  "Did Jensen Huang really take a $1 salary?",
  "Can 190 million Character.AI chats be sold?",
  "What happens if you cheat with AI in Korea's exam?",
  "Why did US states ask for $0?",
];

export function retrieve(question: string): { article: Article; score: number } | null {
  const q = tokens(question);
  if (!q.length) return null;
  const ranked = articles.map((a) => ({ article: a, score: score(a, q, question.toLowerCase()) })).sort((x, y) => y.score - x.score);
  return ranked[0].score >= 6 ? ranked[0] : null;
}

export function deterministicAnswer(question: string): ChatResult {
  const hit = retrieve(question);
  if (!hit) return {
    matched: false,
    answer: "We haven't verified that yet. I only answer from verdicts The Verified AI Brief has checked against linked sources — I won't guess. Try one of the topics below, or search the archive.",
    sources: [], suggestions: SUGGESTIONS,
  };
  const a = hit.article;
  const label = a.verdict === "CONFIRMED" ? "Confirmed" : "Reported / Developing";
  return {
    matched: true,
    verdict: label,
    answer: `${label}: ${a.lede}`,
    article: { title: a.title, url: `/articles/${a.slug}` },
    notConfirmed: a.notConfirmed,
    sources: a.sources.slice(0, 4).map(({ publisher, title, url }) => ({ publisher, title, url })),
    suggestions: SUGGESTIONS.filter((s) => !s.toLowerCase().includes(a.title.split(" ")[0].toLowerCase())).slice(0, 3),
  };
}

export async function geminiPhrase(question: string, base: ChatResult): Promise<string | null> {
  const key = process.env.GEMINI_API_KEY;
  if (!key || !base.matched) return null;
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 8000);
    const res = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent", {
      method: "POST", signal: ctrl.signal,
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: "You phrase answers ONLY from the supplied verified context. Never add facts. Keep the verdict label first. Cite sources inline as [Publisher]. If context does not answer, say we haven't verified that yet. Max 120 words." }] },
        contents: [{ role: "user", parts: [{ text: `Question: ${question}\n\nVerified context:\nVerdict: ${base.verdict}\nAnswer: ${base.answer}\nNot confirmed: ${base.notConfirmed}\nSources: ${base.sources.map((s) => `[${s.publisher}] ${s.title}`).join("; ")}` }] }],
        generationConfig: { maxOutputTokens: 300, temperature: 0.2 },
      }),
    });
    clearTimeout(timer);
    if (!res.ok) return null;
    const data = await res.json() as { candidates?: { content?: { parts?: { text?: string }[] } }[] };
    const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("").trim();
    return text && text.length <= 1500 ? text : null;
  } catch { return null; }
}
