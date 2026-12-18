import type { Metadata } from "next";
import Link from "next/link";
import StaticPage from "@/components/static-page";
export const metadata: Metadata = { title: "The people behind the verdicts.", description: "A small, independent newsroom. Every story is checked against primary sources first, then 5–7 credible, genuinely independent references.", alternates: { canonical: "/masthead" } };
export default function Page() {
  return <StaticPage kicker="Masthead" title="The people behind the verdicts." lede="A small, independent newsroom. Every story is checked against primary sources first, then 5–7 credible, genuinely independent references."><div><h2>Editorial</h2><p><strong>Omar Tahir</strong> — Founder &amp; Editor. Sets the verification standard, approves every story before publication, and owns corrections.</p></div>
<div><h2>Research &amp; production</h2><p>Research, verification, scripting and production are supported by AI tools under human editorial approval. Nothing publishes without explicit human sign-off on the exact story.</p></div>
<div><h2>Editor&apos;s note</h2><p>We are a young, independent newsroom and we say so plainly. No inflated team page, no borrowed credentials: one editor accountable for every verdict, AI-assisted research under human approval, and a public corrections log.</p></div><div><h2>Contact the newsroom</h2><p>Tips, corrections and source documents: <a href="mailto:theverifiedaibrief@gmail.com">theverifiedaibrief@gmail.com</a> or the <Link href="/contact">contact page</Link>.</p></div></StaticPage>;
}
