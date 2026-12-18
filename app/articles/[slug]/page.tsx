import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, formatDate, getArticle, readMins } from "@/lib/articles";
import { ArticleCard, Badge, NewsletterForm } from "@/components/ui";

export function generateStaticParams() { return articles.map((a) => ({ slug: a.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const a = getArticle(slug); if (!a) return {};
  return { title: a.title, description: a.lede, alternates: { canonical: `/articles/${a.slug}` },
    openGraph: { type: "article", title: a.title, description: a.lede, publishedTime: a.date, images: [{ url: a.image, alt: a.imageAlt }] },
    twitter: { card: "summary_large_image", title: a.title, description: a.lede, images: [a.image] } };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const a = getArticle(slug); if (!a) notFound();
  const related = articles.filter((x) => x.slug !== a.slug).slice(0, 3);
  const schema = { "@context": "https://schema.org", "@type": "NewsArticle", headline: a.title, description: a.lede,
    datePublished: a.date, dateModified: a.updated, image: [`https://theverifiedaibrief.com${a.image}`],
    author: { "@type": "Organization", name: "The Verified AI Brief" },
    publisher: { "@type": "NewsMediaOrganization", name: "The Verified AI Brief", logo: { "@type": "ImageObject", url: "https://theverifiedaibrief.com/assets/logo.png" } },
    mainEntityOfPage: `https://theverifiedaibrief.com/articles/${a.slug}` };
  const crumbs = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://theverifiedaibrief.com/" },
    { "@type": "ListItem", position: 2, name: a.categoryLabel, item: `https://theverifiedaibrief.com/category/${a.category}` },
    { "@type": "ListItem", position: 3, name: a.title }] };
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <article>
        <header className="bg-navy-900 text-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-[1.3fr_0.7fr] lg:px-8 lg:py-20">
            <div className="flex flex-col items-start justify-center">
              <nav aria-label="Breadcrumb" className="text-sm font-bold text-slate-400">
                <Link href="/" className="hover:text-gold-400">Home</Link> / <Link href={`/category/${a.category}`} className="hover:text-gold-400">{a.categoryLabel}</Link>
              </nav>
              <div className="mt-6"><Badge verdict={a.verdict} /></div>
              <h1 className="font-display mt-5 text-[clamp(32px,4.5vw,52px)] leading-[0.98] font-black">{a.title}</h1>
              <p className="mt-6 max-w-3xl text-xl leading-relaxed text-slate-300">{a.lede}</p>
              <p className="mt-7 text-sm font-bold tracking-wide text-slate-400 uppercase">By The Verified AI Brief Editorial · <time dateTime={a.date}>{formatDate(a.date)}</time> · Updated <time dateTime={a.updated}>{formatDate(a.updated)}</time> · {readMins(a)} min read</p>
              <div className="mt-8 flex flex-wrap gap-3">
                {a.shortUrl && <a href={a.shortUrl} target="_blank" rel="noreferrer" className="rounded-full bg-gold-400 px-6 py-3 font-black text-[#171200] hover:bg-white">▶ Watch the Short</a>}
                {a.facebookUrl && <a href={a.facebookUrl} target="_blank" rel="noreferrer" className="rounded-full border border-white/30 px-6 py-3 font-black hover:border-gold-400 hover:text-gold-400">Watch on Facebook</a>}
                <a href={`https://x.com/intent/post?text=${encodeURIComponent(a.title + " — verdict: " + a.verdict)}&url=${encodeURIComponent("https://theverifiedaibrief.com/articles/" + a.slug)}`} target="_blank" rel="noreferrer" className="rounded-full border border-white/30 px-6 py-3 font-black hover:border-gold-400 hover:text-gold-400">Share on X</a>
              </div>
            </div>
            <figure className="relative mx-auto aspect-[16/9] w-full overflow-hidden rounded-[24px] bg-mist shadow-2xl ring-1 ring-slate-200">
              <Image src={a.image} alt={a.imageAlt} fill priority sizes="(max-width:1024px) 100vw,35vw" className="object-cover" />
            </figure>
          </div>
        </header>

        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[1fr_360px] lg:px-8">
          <div className="max-w-3xl">
            <section aria-labelledby="direct-answer" className="rounded-3xl border-l-8 border-gold-400 bg-white p-8 shadow-xl">
              <h2 id="direct-answer" className="text-xs font-black tracking-[0.2em] text-gold-500 uppercase">Direct answer</h2>
              <p className="font-display mt-3 text-2xl leading-snug font-extrabold">Our verdict: {a.verdict === "CONFIRMED" ? "CONFIRMED" : "REPORTED — DEVELOPING"}.</p>
              <p className="mt-3 leading-relaxed text-slate-600">{a.lede}</p>
            </section>

            <section aria-labelledby="checked" className="mt-14">
              <h2 id="checked" className="font-display text-4xl font-black">What we checked</h2>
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

            <section aria-labelledby="sources" className="mt-12">
              <h2 id="sources" className="font-display text-4xl font-black">Sources</h2><p className="mt-3 text-slate-600">{a.sources.length} references checked for this story, primary source first. Where a publisher link is available it is linked directly; otherwise the outlet and date are named.</p>
              <ol className="mt-6 space-y-4">
                {a.sources.map((s, i) => (
                  <li key={s.label} className="flex gap-4 rounded-2xl bg-white p-6 shadow">
                    <span className="font-display text-2xl font-black text-gold-500">{i + 1}</span>
                    <span className="leading-relaxed text-slate-700">{s.url ? <a className="font-bold text-navy-800 underline decoration-gold-400 decoration-2 underline-offset-4" href={s.url} target="_blank" rel="noreferrer">{s.label}</a> : s.label}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-6 text-slate-600">Spot an error? <Link href="/corrections" className="font-black text-navy-800 underline decoration-gold-400 decoration-2 underline-offset-4">Tell us</Link> — material errors are corrected transparently.</p>
            </section>
          </div>

          <aside className="space-y-7 lg:sticky lg:top-44 lg:self-start">
            <section className="rounded-3xl bg-navy-900 p-8 text-white shadow-2xl">
              <p className="text-xs font-black tracking-[0.2em] text-gold-400 uppercase">Free newsletter</p>
              <h2 className="font-display mt-3 text-3xl font-black">Get the next verdict first.</h2>
              <div className="mt-6"><NewsletterForm dark /></div>
            </section>
            <section className="rounded-3xl bg-white p-8 shadow-xl">
              <h2 className="font-display text-2xl font-black">Our standard</h2>
              <p className="mt-3 leading-relaxed text-slate-600">Primary sources first, then 5–7 independent references. Allegations stay labelled as allegations.</p>
              <Link href="/how-we-verify" className="mt-4 inline-block font-black text-navy-800 hover:text-gold-500">How we verify →</Link>
            </section>
          </aside>
        </div>
      </article>

      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8" aria-labelledby="related">
        <h2 id="related" className="font-display text-4xl font-black">Related verdicts</h2>
        <div className="mt-8 grid gap-7 md:grid-cols-2 xl:grid-cols-3">{related.map((r) => <ArticleCard key={r.slug} article={r} />)}</div>
      </section>
    </main>
  );
}
