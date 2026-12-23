import type { Metadata } from "next";
import { Archivo, Inter, Source_Serif_4 } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import "./globals.css";
import Ticker from "@/components/ticker";
import { site } from "@/lib/config";
import { articles } from "@/lib/articles";
import { NewsletterForm } from "@/components/ui";
import ChatWidget from "@/components/chat-widget";

const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo", display: "swap" });
const serif = Source_Serif_4({ subsets: ["latin"], variable: "--font-serif", display: "swap", weight: ["600","700","800"] });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
export const siteUrl = site.url;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "The Verified AI Brief — AI News, Verified Before It's Published", template: "%s — The Verified AI Brief" },
  description: "Three AI stories a day, verified against primary sources first. Every story carries a verdict — CONFIRMED or DEVELOPING — with claim-by-claim checks, linked sources and what is not confirmed.",
  alternates: { canonical: "/", types: { "application/rss+xml": "/rss.xml" } },
  openGraph: { type: "website", siteName: "The Verified AI Brief", title: "The Verified AI Brief", description: "AI news, verified before it's published.", url: siteUrl, images: [{ url: "/assets/stubb-trump.jpg", width: 1080, height: 1920, alt: "The Verified AI Brief top story cover" }] },
  twitter: { card: "summary_large_image", title: "The Verified AI Brief", description: "AI news, verified before it's published.", images: ["/assets/stubb-trump.jpg"] },
  icons: { icon: "/assets/logo.png" },
  robots: { index: true, follow: true },
};

const nav = [["Latest", "/"], ["Lawsuits", "/category/lawsuits"], ["Regulation", "/category/regulation"], ["Jobs", "/category/jobs"], ["Cheating", "/category/cheating"], ["How we verify", "/how-we-verify"], ["About", "/about"], ["Search", "/search"]] as const;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const org = { "@context": "https://schema.org", "@type": "NewsMediaOrganization", "@id": `${siteUrl}/#organization`, name: "The Verified AI Brief", url: siteUrl, logo: { "@type": "ImageObject", url: `${siteUrl}/assets/logo.png`, width: 256, height: 256 }, slogan: "AI news, verified before it's published.", description: "AI news verified against primary sources, with a published verdict and claim-by-claim checks for every story.", email: "editor@theverifiedaibrief.com", contactPoint: { "@type": "ContactPoint", email: "editor@theverifiedaibrief.com", contactType: "editorial" }, sameAs: [site.social.youtube, site.social.facebook, site.social.x, site.social.instagram, site.social.tiktok] };
  const website = { "@context": "https://schema.org", "@type": "WebSite", "@id": `${siteUrl}/#website`, name: "The Verified AI Brief", url: siteUrl, publisher: { "@id": `${siteUrl}/#organization` }, inLanguage: "en" };
  return (
    <html lang="en" className={`${archivo.variable} ${inter.variable} ${serif.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-gold-400 focus:px-5 focus:py-3 focus:font-black focus:text-black">Skip to content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }} />
        <Ticker articles={articles.map((a) => ({ slug: a.slug, title: a.title, verdict: a.verdict }))} />
        <header className="sticky top-0 z-40 bg-navy-900 text-white shadow-[0_18px_50px_rgba(4,9,31,0.35)] backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center gap-2.5 px-4 py-3 sm:gap-4 sm:px-5 sm:py-4 lg:px-8">
            <Link href="/" className="flex min-w-0 items-center gap-2.5 sm:gap-4">
              <Image src="/assets/logo.png" alt="The Verified AI Brief gold shield logo" width={56} height={56} className="h-10 w-10 shrink-0 rounded-xl ring-2 ring-gold-400/70 sm:h-14 sm:w-14 sm:rounded-2xl" priority />
              <span><span className="font-display block text-[16px] leading-tight font-black tracking-tight whitespace-nowrap min-[420px]:text-[19px] sm:text-[clamp(20px,3vw,32px)] sm:leading-none">THE VERIFIED <span className="text-gold-400">AI BRIEF</span></span>
              <span className="mt-1 hidden text-sm text-slate-300 sm:block">AI news, verified before it&apos;s published.</span></span>
            </Link>
            <span className="ml-auto flex shrink-0 items-center gap-3"><a href={site.social.youtube} target="_blank" rel="noreferrer" className="hidden min-h-11 content-center rounded-full border border-white/30 px-5 py-2.5 font-black transition hover:border-gold-400 hover:text-gold-400 lg:block">▶ Watch daily</a><Link href="/#subscribe" className="min-h-11 content-center rounded-full bg-gold-400 px-3.5 py-2 text-sm font-black whitespace-nowrap text-[#171200] transition hover:bg-white sm:px-5 sm:py-2.5 sm:text-base">Subscribe free</Link></span>
          </div>
          <nav aria-label="Primary" className="border-t border-white/10">
            <div className="mx-auto flex max-w-7xl gap-5 overflow-x-auto px-4 py-2.5 [scrollbar-width:none] sm:gap-7 sm:px-5 sm:py-3 lg:px-8 [&::-webkit-scrollbar]:hidden">
              {nav.map(([label, href]) => <Link key={href} href={href} className="py-1 text-sm font-bold whitespace-nowrap hover:text-gold-400 sm:text-[15px]">{label}</Link>)}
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
              <li><a href={site.social.youtube}>{site.social.youtubeLabel}</a></li>
              <li><a href={site.social.facebook}>{site.social.facebookLabel}</a></li>
              <li><a href={site.social.x}>{site.social.xLabel}</a></li>
              <li><a href={site.social.instagram}>{site.social.instagramLabel}</a></li>
              <li><a href={site.social.tiktok}>{site.social.tiktokLabel}</a></li><li><a href="/rss.xml">RSS feed</a></li></ul></nav>
            <div><p className="font-black tracking-widest text-white uppercase">Legal</p><ul className="mt-4 space-y-3">
              <li><Link href="/privacy">Privacy policy</Link></li><li><Link href="/terms">Terms of use</Link></li>
              <li><Link href="/corrections">Corrections</Link></li></ul>
              <p className="mt-6 font-black tracking-widest text-white uppercase">Free briefing</p>
              <div className="mt-4"><NewsletterForm dark id="nl-footer" /></div>
              <p className="mt-3 text-sm"><a href={`mailto:${site.email}`} className="underline decoration-gold-400 underline-offset-4">{site.email}</a></p></div>
          </div>
          <div className="border-t border-white/10 py-6 text-center text-sm">© {new Date().getFullYear()} The Verified AI Brief · AI news, verified before it&apos;s published.</div>
        </footer>
        <ChatWidget />
      </body>
    </html>
  );
}
