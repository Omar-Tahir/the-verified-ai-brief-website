import type { Metadata } from "next";
import { corrections } from "@/lib/articles";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, entities, formatDate, formatInstantDate, getArticle, metaDescription, publishedISO, readMins, refWording, updatedISO, verdictText } from "@/lib/articles";
import { ArticleCard, Badge, NewsletterForm } from "@/components/ui";

export const dynamic = "force-static";
export function generateStaticParams() { return articles.map((a) => ({ slug: a.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const a = getArticle(slug); if (!a) return {};
  const description = metaDescription(a);
  const seoTitle = a.seoTitle ?? a.title;
  // No openGraph.images override: app/articles/[slug]/opengraph-image.tsx generates the 1200x630 card per article.
  return { title: { absolute: `${seoTitle} | The Verified AI Brief` }, description, alternates: { canonical: `/articles/${a.slug}` },
    authors: [{ name: "Omar — Founder", url: "/masthead" }, { name: "Elias Grant (Nexus) — AI Verification Editor", url: "/masthead" }],
    openGraph: { type: "article", url: `/articles/${a.slug}`, title: seoTitle, description, publishedTime: publishedISO(a), modifiedTime: updatedISO(a), authors: ["https://theverifiedaibrief.com/masthead"], section: a.categoryLabel },
    twitter: { card: "summary_large_image", title: seoTitle, description, images: [`/articles/${a.slug}/opengraph-image`] } };
}


// Link first mentions of hub entities inside body copy to /topics/<slug>.
const entityLinks: [RegExp, string][] = [
  [/\bOpenAI\b/, "/topics/openai"], [/\bMeta\b/, "/topics/meta"], [/\bTrump\b/, "/topics/trump"],
  [/\bGoogle\b/, "/topics/google"], [/\bNvidia\b/, "/topics/nvidia"], [/\bAnthropic\b/, "/topics/anthropic"], [/\bChina\b/, "/topics/china"],
];
function linkify(text: string, keyPrefix: string) {
  for (const [re, href] of entityLinks) {
    const m = text.match(re);
    if (m && m.index !== undefined) {
      return <>{text.slice(0, m.index)}<Link key={keyPrefix} href={href} className="font-bold text-navy-800 underline decoration-gold-400 decoration-2 underline-offset-4 hover:text-gold-500">{m[0]}</Link>{text.slice(m.index + m[0].length)}</>;
    }
  }
  return text;
}
export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const a = getArticle(slug); if (!a) notFound();
  const related = articles.filter((x) => x.slug !== a.slug).map((x) => ({ x, score: (x.entities?.filter((e) => a.entities?.includes(e)).length ?? 0) * 2 + (x.category === a.category ? 1 : 0) })).filter((r) => r.score > 0).sort((m, n) => n.score - m.score).slice(0, 6).map((r) => r.x);
  const idx = articles.findIndex((x) => x.slug === a.slug);
  const newer = idx > 0 ? articles[idx - 1] : null;
  const older = idx >= 0 && idx < articles.length - 1 ? articles[idx + 1] : null;
  const articleCorrections = corrections.filter((c) => c.slug === a.slug);
  const schema = { "@context": "https://schema.org", "@type": "NewsArticle", headline: a.headline ?? a.title, description: a.description ?? a.lede,
    datePublished: publishedISO(a), dateModified: updatedISO(a), image: [`https://theverifiedaibrief.com${a.image}`],
    articleSection: a.categoryLabel, isAccessibleForFree: true,
    author: [{ "@type": "Person", "@id": "https://theverifiedaibrief.com/masthead#omar", name: "Omar", jobTitle: "Founder", url: "https://theverifiedaibrief.com/masthead" },
             { "@type": "Person", "@id": "https://theverifiedaibrief.com/masthead#elias-grant-nexus", name: "Elias Grant (Nexus)", jobTitle: "AI Verification Editor", description: "AI verification editor (artificial intelligence, not a human reporter).", url: "https://theverifiedaibrief.com/masthead" }],
    keywords: [a.categoryLabel, "AI news", "artificial intelligence", a.verdict], about: { "@type": "Thing", name: a.categoryLabel },
    publisher: { "@type": "NewsMediaOrganization", "@id": "https://theverifiedaibrief.com/#organization", name: "The Verified AI Brief", logo: { "@type": "ImageObject", url: "https://theverifiedaibrief.com/assets/logo.png", width: 256, height: 256 } },
    mainEntityOfPage: `https://theverifiedaibrief.com/articles/${a.slug}`,
    citation: a.sources.map((s) => ({ "@type": "CreativeWork", name: s.title, url: s.url, publisher: { "@type": "Organization", name: s.publisher } })),
    isBasedOn: a.sources.map((s) => s.url) };
  const claimSchema = a.checked.map((c) => ({ "@context": "https://schema.org", "@type": "ClaimReview",
    url: `https://theverifiedaibrief.com/articles/${a.slug}`, datePublished: publishedISO(a),
    author: { "@type": "NewsMediaOrganization", "@id": "https://theverifiedaibrief.com/#organization", name: "The Verified AI Brief" },
    claimReviewed: c.claim,
    reviewRating: { "@type": "Rating", ratingValue: a.verdict === "CONFIRMED" ? 5 : 3, bestRating: 5, worstRating: 1, alternateName: a.verdictLabel ?? (a.verdict === "CONFIRMED" ? "CONFIRMED" : "REPORTED — DEVELOPING") },
    itemReviewed: { "@type": "Claim", appearance: a.sources.slice(0, 3).map((s) => ({ "@type": "CreativeWork", name: s.title, url: s.url })) } }));
  const ytId = a.shortUrl?.match(/shorts\/([\w-]+)/)?.[1];
  const videoSchema = ytId ? { "@context": "https://schema.org", "@type": "VideoObject", name: a.title, description: metaDescription(a),
    thumbnailUrl: [`https://theverifiedaibrief.com${a.cover ?? a.image}`], uploadDate: publishedISO(a),
    contentUrl: a.shortUrl, embedUrl: `https://www.youtube.com/embed/${ytId}` } : null;
  const faqSchema = a.faqs?.length ? { "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: a.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) } : null;
  const crumbs = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://theverifiedaibrief.com/" },
    { "@type": "ListItem", position: 2, name: a.categoryLabel, item: `https://theverifiedaibrief.com/category/${a.category}` },
    { "@type": "ListItem", position: 3, name: a.title }] };
  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}
      {claimSchema.map((c, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(c) }} />)}
      {videoSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }} />}
      <article>
        <header className="bg-navy-900 text-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-[1.3fr_0.7fr] lg:px-8 lg:py-20">
            <div className="flex flex-col items-start justify-center">
              <nav aria-label="Breadcrumb" className="text-sm font-bold text-slate-400">
                <Link href="/" className="hover:text-gold-400">Home</Link> / <Link href={`/category/${a.category}`} className="hover:text-gold-400">{a.categoryLabel}</Link>
              </nav>
              <div className="mt-6"><Badge verdict={a.verdict} /></div>
              <h1 className="font-display mt-5 text-[clamp(32px,4.5vw,52px)] leading-[0.98] font-black">{a.headline ?? a.title}</h1>
              <p className="mt-6 max-w-3xl text-xl leading-relaxed text-slate-300">{a.lede}</p>
              <p className="mt-7 text-sm font-bold tracking-wide text-slate-400 uppercase">By <Link href="/masthead#omar" className="underline decoration-gold-400 decoration-2 underline-offset-4 hover:text-gold-400">Omar — Founder</Link> · Verification: <Link href="/masthead#elias-grant-nexus" className="underline decoration-gold-400 decoration-2 underline-offset-4 hover:text-gold-400">Elias Grant (Nexus) — AI Verification Editor</Link> · <time dateTime={publishedISO(a)}>{formatInstantDate(publishedISO(a))} UTC</time> · Updated <time dateTime={updatedISO(a)}>{formatInstantDate(updatedISO(a))} UTC</time> · {readMins(a)} min read</p>
              <p className="mt-5 flex flex-wrap gap-2"><Link href={`/category/${a.category}`} className="rounded-full bg-gold-400 px-3.5 py-1.5 text-sm font-bold text-[#171200] hover:bg-white">{a.categoryLabel} verdicts</Link>{(a.entities ?? []).map((e) => { const ent = entities.find((x) => x.slug === e); return ent ? <Link key={e} href={`/topics/${e}`} className="rounded-full border border-gold-400/60 px-3.5 py-1.5 text-sm font-bold text-gold-400 hover:bg-gold-400 hover:text-[#171200]">{ent.label} verdicts</Link> : null; })}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                {a.shortUrl && <a href={a.shortUrl} target="_blank" rel="noreferrer" className="rounded-full bg-gold-400 px-6 py-3 font-black text-[#171200] hover:bg-white">▶ Watch the Short</a>}
                {a.facebookUrl && <a href={a.facebookUrl} target="_blank" rel="noreferrer" className="rounded-full border border-white/30 px-6 py-3 font-black hover:border-gold-400 hover:text-gold-400">Watch on Facebook</a>}
                <a href={`https://x.com/intent/post?text=${encodeURIComponent(a.title + " — verdict: " + verdictText(a))}&url=${encodeURIComponent("https://theverifiedaibrief.com/articles/" + a.slug)}`} target="_blank" rel="noreferrer" className="rounded-full border border-white/30 px-6 py-3 font-black hover:border-gold-400 hover:text-gold-400">Share on X</a>
              </div>
            </div>
            <figure className="relative mx-auto aspect-[16/9] w-full overflow-hidden rounded-[24px] shadow-2xl ring-1 ring-slate-200 self-center"><Image src={a.image} alt={a.imageAlt} fill priority sizes="(max-width: 1024px) 90vw, 520px" className="object-cover" /><span className="absolute top-3 left-3"><Badge verdict={a.verdict} /></span></figure>
          </div>
        </header>

        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[1fr_360px] lg:px-8">
          <div className="max-w-3xl">
            <section aria-labelledby="direct-answer" className="rounded-3xl border-l-8 border-gold-400 bg-white p-8 shadow-xl">
              <h2 id="direct-answer" className="text-xs font-black tracking-[0.2em] text-gold-500 uppercase">Direct answer</h2>
              <p className="font-display mt-3 text-2xl leading-snug font-extrabold">Our verdict: {a.verdictLabel ?? (a.verdict === "CONFIRMED" ? "CONFIRMED" : "REPORTED — DEVELOPING")}.</p>
              <p className="mt-3 leading-relaxed text-slate-600">{a.bodySections ? a.analysis[0] : a.lede}</p>
            </section>

            {a.photos?.map((p) => (
              <figure key={p.src} className="mt-10 overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-slate-100">
                <div className="relative aspect-[4/3] w-full"><Image src={p.src} alt={p.alt} fill sizes="(max-width: 1024px) 90vw, 768px" className="object-cover object-top" /></div>
                <figcaption className="p-5 text-sm leading-relaxed text-slate-600">{p.caption} <span className="text-slate-400">{p.credit}.</span></figcaption>
              </figure>
            ))}
            {a.keyFacts && <section aria-labelledby="key-facts" className="mt-12 rounded-3xl bg-white p-8 shadow-lg ring-1 ring-slate-100">
              <h2 id="key-facts" className="font-display text-3xl font-black">Key facts</h2>
              <ul className="mt-4 list-disc space-y-2.5 pl-5 leading-relaxed text-slate-700">{a.keyFacts.map((k) => <li key={k.slice(0,32)}>{k}</li>)}</ul>
            </section>}
            {a.bodySections?.map((s) => (
              <section key={s.heading} className="mt-12">
                <h2 className="font-display text-4xl font-black">{s.heading}</h2>
                {s.paragraphs.map((para, pi) => <p key={para.slice(0,24)} className="mt-5 text-lg leading-[1.75] text-slate-700">{linkify(para, `${s.heading}-${pi}`)}</p>)}
                {s.bullets && <ul className="mt-5 list-disc space-y-2.5 pl-5 text-lg leading-relaxed text-slate-700">{s.bullets.map((b) => <li key={b.slice(0,32)}>{b}</li>)}</ul>}
                {s.after?.map((para) => <p key={para.slice(0,24)} className="mt-5 text-lg leading-[1.75] text-slate-700">{para}</p>)}
              </section>
            ))}
            <section aria-labelledby="checked" className="mt-14">
              <h2 id="checked" className="font-display text-4xl font-black">{a.bodySections ? "Claim check" : "What we checked"}</h2>
              {!a.bodySections && a.analysis.map((para, pi) => <p key={para.slice(0,24)} className="mt-5 text-lg leading-[1.75] text-slate-700">{linkify(para, `analysis-${pi}`)}</p>)}
              <div className="mt-7 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg">
                {a.checked.map((c, i) => (
                  <div key={c.claim} className={`grid gap-2 p-7 md:grid-cols-[1fr_1.4fr] md:gap-8 ${i ? "border-t border-slate-100" : ""}`}>
                    <h3 className="font-display text-lg font-extrabold"><span className="mr-2 text-gold-500">{a.verdict === "CONFIRMED" ? "✓" : "?"}</span>{c.claim}</h3>
                    <p className="leading-relaxed text-slate-600">{c.finding}</p>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="not-confirmed" className="mt-12 rounded-3xl bg-red-50 p-8 ring-1 ring-red-100">
              <h2 id="not-confirmed" className="font-display text-3xl font-black text-red-800">What is not confirmed</h2>
              <p className="mt-4 text-lg leading-relaxed text-red-900/80">{a.notConfirmed}</p>
            </section>

            <section aria-labelledby="why" className="mt-12">
              <h2 id="why" className="font-display text-4xl font-black">Why it matters</h2>
              <p className="mt-5 text-lg leading-[1.75] text-slate-700">{a.whyItMatters}</p>
              <div className="mt-7 rounded-3xl border-l-8 border-navy-800 bg-white p-8 shadow-lg">
                <h3 className="text-xs font-black tracking-[0.2em] text-gold-500 uppercase">What would change this verdict</h3>
                <p className="mt-3 leading-relaxed text-slate-700">{a.whatChangesVerdict}</p>
              </div>
            </section>

            {a.faqs && <section aria-labelledby="faq" className="mt-12">
              <h2 id="faq" className="font-display text-4xl font-black">FAQ</h2>
              {a.faqs.map((f) => <div key={f.q} className="mt-7"><h3 className="font-display text-xl font-extrabold">{f.q}</h3><p className="mt-2 text-lg leading-[1.75] text-slate-700">{f.a}</p></div>)}
            </section>}
            <section aria-labelledby="sources" className="mt-12">
              <h2 id="sources" className="font-display text-4xl font-black">Sources</h2>
              <p className="tabular mt-3 text-slate-600">{a.sources.length} linked references checked for this story{a.sources.some((s) => ["primary","court","regulator","company"].includes(s.type)) ? ", primary source first" : " — primary statements and documents as reported in the linked coverage"}. Every entry links to the document or report itself.</p>
              <ol className="mt-6 space-y-4">
                {a.sources.map((s, i) => (
                  <li key={s.url} id={`source-${i + 1}`} className="flex gap-4 rounded-2xl bg-white p-6 shadow">
                    <span className="tabular font-display text-2xl font-black text-gold-500">{i + 1}</span>
                    <span className="leading-relaxed text-slate-700">
                      <a className="font-bold text-navy-800 underline decoration-gold-400 decoration-2 underline-offset-4 hover:text-gold-500" href={s.url} target="_blank" rel="noopener noreferrer">{s.publisher} — {s.title}</a>
                      <span className="block text-sm text-slate-500">{s.type}{s.origin ? ` · origin: ${s.origin}` : ""}{s.publishedAt ? ` · ${formatDate(s.publishedAt)}` : ""} · accessed {formatDate(s.accessedAt)} · supports: {s.supports}</span>
                    </span>
                  </li>
                ))}
              </ol>
              {articleCorrections.length > 0 && <div className="mt-8 rounded-2xl bg-amber-50 p-6 ring-1 ring-amber-200"><h3 className="font-display text-xl font-extrabold">Corrections &amp; updates</h3>{articleCorrections.map((c) => <p key={c.date} className="mt-2 leading-relaxed text-slate-700"><strong>{formatDate(c.date)}:</strong> {c.was} {c.now}</p>)}</div>}
              <p className="mt-6 text-slate-600">Spot an error? <Link href="/corrections" className="font-black text-navy-800 underline decoration-gold-400 decoration-2 underline-offset-4">Flag it</Link> — material errors are corrected transparently.</p>
            </section>
          </div>

          <aside className="space-y-7 lg:sticky lg:top-44 lg:self-start">
            {a.cover && (a.shortUrl || a.facebookUrl) && (
              <section className="overflow-hidden rounded-3xl bg-navy-900 text-white shadow-2xl" aria-label="Watch the verdict video">
                <div className="relative mx-auto aspect-[9/16] max-h-[520px] w-full"><Image src={a.cover} alt={`Reel cover: ${a.title}`} fill sizes="360px" className="object-cover" /></div>
                <div className="space-y-3 p-6">
                  {a.shortUrl && <a href={a.shortUrl} target="_blank" rel="noreferrer" className="block rounded-full bg-gold-400 px-6 py-3 text-center font-black text-[#171200] hover:bg-white">▶ Watch the Short</a>}
                  {a.facebookUrl && <a href={a.facebookUrl} target="_blank" rel="noreferrer" className="block rounded-full border border-white/30 px-6 py-3 text-center font-black hover:border-gold-400 hover:text-gold-400">Watch on Facebook</a>}
                </div>
              </section>
            )}
            <section className="rounded-3xl bg-navy-900 p-8 text-white shadow-2xl">
              <p className="text-xs font-black tracking-[0.2em] text-gold-400 uppercase">Free newsletter</p>
              <h2 className="font-display mt-3 text-3xl font-black">Get the next verdict first.</h2>
              <div className="mt-6"><NewsletterForm dark /></div>
            </section>
            <section className="rounded-3xl bg-white p-8 shadow-xl" aria-label="Latest verdicts">
              <h2 className="font-display text-2xl font-black">Latest verdicts</h2>
              <ul className="mt-4 space-y-3">{articles.filter((x) => x.slug !== a.slug).slice(0, 5).map((x) => <li key={x.slug}><Link href={`/articles/${x.slug}`} className="font-bold text-navy-800 underline decoration-gold-400 decoration-2 underline-offset-4 hover:text-gold-500">{x.title}</Link> <span className="text-sm text-slate-500">· {verdictText(x)} · {formatInstantDate(publishedISO(x))} UTC</span></li>)}</ul>
            </section>
            <section className="rounded-3xl bg-white p-8 shadow-xl">
              <h2 className="font-display text-2xl font-black">Our standard</h2>
              <p className="mt-3 leading-relaxed text-slate-600">{refWording}. Allegations stay labelled as allegations.</p>
              <Link href="/how-we-verify" className="mt-4 inline-block font-black text-navy-800 hover:text-gold-500">How we verify →</Link>
            </section>
          </aside>
        </div>
      </article>

      <nav aria-label="More verdicts" className="mx-auto grid max-w-7xl gap-4 px-5 pb-12 md:grid-cols-2 lg:px-8">
        {newer ? <Link href={`/articles/${newer.slug}`} className="rounded-3xl border border-slate-200 bg-white p-6 shadow hover:border-gold-400"><span className="text-xs font-black tracking-[0.18em] text-gold-500 uppercase">← Newer verdict · {verdictText(newer)}</span><span className="font-display mt-2 block text-xl font-extrabold">{newer.title}</span></Link> : <span />}
        {older && <Link href={`/articles/${older.slug}`} className="rounded-3xl border border-slate-200 bg-white p-6 text-right shadow hover:border-gold-400"><span className="text-xs font-black tracking-[0.18em] text-gold-500 uppercase">Older verdict · {verdictText(older)} →</span><span className="font-display mt-2 block text-xl font-extrabold">{older.title}</span></Link>}
      </nav>
      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8" aria-labelledby="related">
        <h2 id="related" className="font-display text-4xl font-black">Related verdicts</h2>
        <div className="mt-8 grid gap-7 md:grid-cols-2 xl:grid-cols-3">{related.map((r) => <ArticleCard key={r.slug} article={r} />)}</div>
      </section>
    </main>
  );
}
