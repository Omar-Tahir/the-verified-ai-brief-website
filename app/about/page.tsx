import type { Metadata } from "next";
import Link from "next/link";
import StaticPage from "@/components/static-page";
import { site } from "@/lib/config";
export const metadata: Metadata = { title: "Not first. Verified.", description: "The Verified AI Brief is an AI newsroom built on one rule: credibility before virality. We publish two verified Shorts daily and a verdict page for every story.", alternates: { canonical: "/about" } };
export default function Page() {
  return <StaticPage kicker="About" title="Not first. Verified." lede="The Verified AI Brief is an AI newsroom built on one rule: credibility before virality. We publish two verified Shorts daily and a verdict page for every story."><div><h2>What we do</h2><p>We track the AI stories that affect people — lawsuits, bans, jobs, cheating, money and government power — and check every claim before publishing. Each story carries a verdict: <strong>CONFIRMED</strong> when evidence settles it, <strong>REPORTED — DEVELOPING</strong> when it does not yet.</p></div>
<div><h2>Why verdicts</h2><p>AI news moves faster than facts. Headlines repeat allegations as truth and predictions as outcomes. Our claim-by-claim checks separate what is proven, what is alleged, and what is simply not known yet.</p></div>
<div><h2>Who runs it</h2><p>Founded by <strong>Omar</strong>, founder. Verification desk led by <strong>Elias Grant (Nexus)</strong>, AI Verification Editor — research, claim-checking and sources. Faceless by design, no photos: trust comes from linked primary sources, a public corrections log, transparent methodology and verdicts that age well. The byline is the desk.</p></div><div><h2>Where to watch</h2><p>Two verified Shorts daily on <a href={site.social.youtube}>YouTube</a>, <a href={site.social.facebook}>Facebook</a> and <a href={site.social.instagram}>Instagram (@thevabriefai)</a>, with the full verdict and sources here. Follow us on <a href={site.social.x}>X (@TheVABriefAI)</a> too.</p></div></StaticPage>;
}
