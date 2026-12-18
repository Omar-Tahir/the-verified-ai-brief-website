import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import "./globals.css";
import { articles } from "@/lib/articles";
import { NewsletterForm } from "@/components/ui";

const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://theverifiedaibrief.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "The Verified AI Brief — AI News, Verified Before It's Published", template: "%s — The Verified AI Brief" },
  description: "AI news verified against primary sources first. Every story carries a verdict — CONFIRMED or DEVELOPING — with claim-by-claim checks and source links.",
  alternates: { canonical: "/", types: { "application/rss+xml": "/rss.xml" } },
  openGraph: { type: "website", siteName: "The Verified AI Brief", title: "The Verified AI Brief", description: "AI news, verified before it's published.", url: siteUrl, images: [{ url: "/assets/stubb-trump.jpg", width: 1080, height: 1920, alt: "The Verified AI Brief top story cover" }] },
  twitter: { card: "summary_large_image", title: "The Verified AI Brief", description: "AI news, verified before it's published.", images: ["/assets/stubb-trump.jpg"] },
  icons: { icon: "/assets/logo.png" },
  robots: { index: true, follow: true },
};

const nav = [["Latest", "/"], ["Lawsuits", "/category/lawsuits"], ["Regulation", "/category/regulation"], ["Jobs", "/category/jobs"], ["Cheating", "/category/cheating"], ["How we verify", "/how-we-verify"], ["About", "/about"], ["Search", "/search"]] as const;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const org = { "@context": "https://schema.org", "@type": "NewsMediaOrganization", name: "The Verified AI Brief", url: siteUrl, logo: `${siteUrl}/assets/logo.png`, slogan: "AI news, verified before it's published.", description: "AI news verified against primary sources, with a published verdict and claim-by-claim checks for every story.", sameAs: ["https://www.youtube.com/@TheVerifiedAIBrief", "https://www.facebook.com/profile.php?id=61597339225475", "https://x.com/TheVABriefAI"] };
  const ticker = [...articles, ...articles];
  return (
    <html lang="en" className={`${archivo.variable} ${inter.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
        <div className="ticker overflow-hidden bg-black py-2 text-white [mask-image:linear-gradient(90deg,transparent,black_4%,black_96%,transparent)]" aria-label="Latest verified headlines">
          <div className="ticker-track flex w-max gap-10 pr-10 text-[12px] font-bold tracking-wide">
            {ticker.map((a, i) => <Link key={i} href={`/articles/${a.slug}`} className="whitespace-nowrap hover:text-gold-400"><span className="text-gold-400">● {a.verdict === "CONFIRMED" ? "Confirmed" : "Developing"}</span>&nbsp; {a.title}</Link>)}
          </div>
        </div>
        <header className="sticky top-0 z-40 bg-navy-900 text-white shadow-[0_18px_50px_rgba(4,9,31,0.35)] backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center gap-4 px-5 py-4 lg:px-8">
            <Link href="/" className="flex items-center gap-4">
              <Image src="/assets/logo.png" alt="The Verified AI Brief gold shield logo" width={56} height={56} className="rounded-2xl ring-2 ring-gold-400/70" priority />
              <span><span className="font-display block text-[clamp(20px,3vw,32px)] leading-none font-black tracking-tight">THE VERIFIED <span className="text-gold-400">AI BRIEF</span></span>
              <span className="mt-1 block text-sm text-slate-300">AI news, verified before it&apos;s published.</span></span>
            </Link>
            <span className="ml-auto flex shrink-0 items-center gap-3"><a href="https://www.youtube.com/@TheVerifiedAIBrief" target="_blank" rel="noreferrer" className="hidden min-h-11 content-center rounded-full border border-white/30 px-5 py-2.5 font-black transition hover:border-gold-400 hover:text-gold-400 lg:block">▶ Watch daily</a><Link href="/#subscribe" className="min-h-11 content-center rounded-full bg-gold-400 px-5 py-2.5 font-black text-[#171200] transition hover:bg-white">Subscribe free</Link></span>
          </div>
          <nav aria-label="Primary" className="border-t border-white/10">
            <div className="mx-auto flex max-w-7xl gap-7 overflow-x-auto px-5 py-3 lg:px-8">
              {nav.map(([label, href]) => <Link key={href} href={href} className="text-[13px] font-black tracking-[0.1em] whitespace-nowrap uppercase hover:text-gold-400">{label}</Link>)}
            </div>
          </nav>
        </header>
        {children}
        <footer className="bg-navy-950 text-slate-300">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 xl:grid-cols-[1.4fr_1fr_1fr_1fr_1.4fr] lg:px-8">
            <div>
              <p className="font-display text-2xl font-black text-white">THE VERIFIED <span className="text-gold-400">AI BRIEF</span></p>
              <p className="mt-4 max-w-sm leading-relaxed">Primary sources first. Allegations labelled. If a claim cannot be confirmed, we say so — in the headline, not the footnotes.</p>
            </div>
            <nav aria-label="Sections"><p className="font-black tracking-widest text-white uppercase">Sections</p><ul className="mt-4 space-y-3">
              <li><Link href="/category/lawsuits">AI Lawsuits</Link></li><li><Link href="/category/regulation">AI Regulation</Link></li>
              <li><Link href="/category/jobs">AI Jobs</Link></li><li><Link href="/category/cheating">AI Cheating</Link></li></ul></nav>
            <nav aria-label="Company"><p className="font-black tracking-widest text-white uppercase">Company</p><ul className="mt-4 space-y-3">
              <li><Link href="/about">About</Link></li><li><Link href="/masthead">Masthead</Link></li>
              <li><Link href="/how-we-verify">How we verify</Link></li><li><Link href="/corrections">Corrections</Link></li>
              <li><Link href="/contact">Contact</Link></li></ul></nav>
            <nav aria-label="Follow"><p className="font-black tracking-widest text-white uppercase">Follow</p><ul className="mt-4 space-y-3">
              <li><a href="https://www.youtube.com/@TheVerifiedAIBrief">YouTube — @TheVerifiedAIBrief</a></li>
              <li><a href="https://www.facebook.com/profile.php?id=61597339225475">Facebook — The Verified AI Brief</a></li>
              <li><a href="https://x.com/TheVABriefAI">X — @TheVABriefAI</a></li><li><a href="/rss.xml">RSS feed</a></li></ul></nav>
            <div><p className="font-black tracking-widest text-white uppercase">Legal</p><ul className="mt-4 space-y-3">
              <li><Link href="/privacy">Privacy policy</Link></li><li><Link href="/terms">Terms of use</Link></li>
              <li><Link href="/corrections">Corrections</Link></li></ul>
              <p className="mt-6 font-black tracking-widest text-white uppercase">Free briefing</p>
              <div className="mt-4"><NewsletterForm dark id="nl-footer" /></div>
              <p className="mt-3 text-sm"><a href="mailto:theverifiedaibrief@gmail.com" className="underline decoration-gold-400 underline-offset-4">theverifiedaibrief@gmail.com</a></p></div>
          </div>
          <div className="border-t border-white/10 py-6 text-center text-sm">© 2026 The Verified AI Brief · AI news, verified before it&apos;s published.</div>
        </footer>
      </body>
    </html>
  );
}
