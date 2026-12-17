import type { Metadata } from "next";
import Link from "next/link";
import StaticPage from "@/components/static-page";
export const metadata: Metadata = { title: "How we verify", description: "Primary sources first. Allegations labelled. If a claim cannot be confirmed, we say so in the verdict — not in small print.", alternates: { canonical: "/how-we-verify" } };
export default function Page() {
  return <StaticPage kicker="Editorial standard" title="How we verify" lede="Primary sources first. Allegations labelled. If a claim cannot be confirmed, we say so in the verdict — not in small print."><div><h2>1. Primary sources first</h2><p>Filings, court records, official statements and original documents before commentary. If the primary source says four states, we report four — even when early headlines said five.</p></div>
<div><h2>2. Five to seven independent references</h2><p>We cross-check against credible, genuinely independent reporting. Republishing the same wire story does not count as independent confirmation.</p></div>
<div><h2>3. Verdict on every story</h2><ul><li><strong>CONFIRMED</strong> — evidence settles the claim.</li><li><strong>REPORTED — DEVELOPING</strong> — reported, leaked or claimed, but not settled.</li></ul></div>
<div><h2>4. Allegations stay allegations</h2><p>A lawsuit is a request, an investigation is an inquiry, a forecast is a prediction. We confirm who said what; we never upgrade it into fact.</p></div>
<div><h2>5. Corrections in public</h2><p>Material errors are corrected transparently. See our <Link href="/corrections">corrections policy</Link>.</p></div></StaticPage>;
}
