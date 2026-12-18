import type { Metadata } from "next";
import Link from "next/link";
import StaticPage from "@/components/static-page";
import { refWording } from "@/lib/articles";
export const metadata: Metadata = { title: "The people behind the verdicts.", description: `A small, independent newsroom. Every story is checked claim by claim: ${refWording}.`, alternates: { canonical: "/masthead" } };
export default function Page() {
  return <StaticPage kicker="Masthead" title="Desks, not personalities." lede={`A small, independent newsroom. Every story is checked claim by claim: ${refWording}.`}><div><h2>Editorial desk</h2><p>Sets the verification standard, approves every story before publication, owns corrections. Bylines read “The Verified AI Brief Editorial”.</p></div><div><h2>Research desk</h2><p>{refWording}, claim-by-claim checks, allegations labelled.</p></div><div><h2>Production desk</h2><p>Shorts, site and briefing production under human editorial approval. Nothing publishes without explicit human sign-off on the exact story.</p></div><div><h2>Contact the newsroom</h2><p>Tips, corrections and source documents: <a href="mailto:editor@theverifiedaibrief.com">editor@theverifiedaibrief.com</a> or the <Link href="/contact">contact page</Link>.</p></div></StaticPage>;
}
