import type { Metadata } from "next";
import Link from "next/link";
import StaticPage from "@/components/static-page";
import { corrections, formatDate, getArticle } from "@/lib/articles";
export const metadata: Metadata = { title: "We correct in public.", description: "Material errors are corrected transparently. We state what changed and why; we do not silently rewrite history.", openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630 }], type: "website", url: "/corrections", title: "We correct in public.", description: "Material errors are corrected transparently. We state what changed and why; we do not silently rewrite history." }, alternates: { canonical: "/corrections" } };
export default function Page() {
  return <StaticPage kicker="Corrections" title="We correct in public." lede="Material errors are corrected transparently. We state what changed and why; we do not silently rewrite history."><div><h2>How to report an error</h2><p>Email <a href="mailto:editor@theverifiedaibrief.com">editor@theverifiedaibrief.com</a> with the story link, the claim you believe is wrong, and the primary source that shows it. Source documents beat screenshots.</p></div>
<div><h2>What happens next</h2><p>We re-check against primary sources. If we were wrong, the article is updated with a visible correction note stating what changed. If the claim is developing, the verdict tag changes to match the evidence.</p></div>
<div><h2>Corrections log — newest first</h2>{corrections.length ? <ul>{[...corrections].sort((a,b)=>b.date.localeCompare(a.date)).map((c) => <li key={c.slug + c.date}><strong>{formatDate(c.date)}</strong> — <Link href={`/articles/${c.slug}`}>{getArticle(c.slug)?.title}</Link>: {c.was} {c.now}</li>)}</ul> : <p>No corrections yet — the log starts here.</p>}</div><div><h2>What we never do</h2><p>Silently delete a material claim, change a number without a note, or present an allegation as a finding after being shown otherwise.</p></div><form action="/api/contact" method="post" className="rounded-3xl bg-white p-8 shadow-xl"><h2>Flag an error</h2>
<label className="mt-6 block font-bold" htmlFor="c-name">Name</label><input id="c-name" name="name" required maxLength={100} className="mt-2 w-full rounded-2xl border border-slate-300 px-5 py-3.5"/>
<label className="mt-5 block font-bold" htmlFor="c-email">Email</label><input id="c-email" name="email" type="email" required autoComplete="email" className="mt-2 w-full rounded-2xl border border-slate-300 px-5 py-3.5"/>
<input type="hidden" name="topic" value="Correction"/>
<label className="mt-5 block font-bold" htmlFor="c-message">Story link, claim, and primary source</label><textarea id="c-message" name="message" required maxLength={4000} rows={6} className="mt-2 w-full rounded-2xl border border-slate-300 px-5 py-3.5"/>
<input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true"/>
<button className="mt-7 min-h-11 rounded-full bg-navy-900 px-8 py-4 font-black text-white">Submit correction</button></form></StaticPage>;
}
