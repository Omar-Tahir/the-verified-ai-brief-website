import type { Metadata } from "next";
import Link from "next/link";
import StaticPage from "@/components/static-page";
export const metadata: Metadata = { title: "We correct in public.", description: "Material errors are corrected transparently. We state what changed and why; we do not silently rewrite history.", alternates: { canonical: "/corrections" } };
export default function Page() {
  return <StaticPage kicker="Corrections" title="We correct in public." lede="Material errors are corrected transparently. We state what changed and why; we do not silently rewrite history."><div><h2>How to report an error</h2><p>Email <a href="mailto:theverifiedaibrief@gmail.com">theverifiedaibrief@gmail.com</a> with the story link, the claim you believe is wrong, and the primary source that shows it. Source documents beat screenshots.</p></div>
<div><h2>What happens next</h2><p>We re-check against primary sources. If we were wrong, the article is updated with a visible correction note stating what changed. If the claim is developing, the verdict tag changes to match the evidence.</p></div>
<div><h2>Corrections log</h2><p>No corrections yet — the log starts here. When a material error is corrected, it will be listed on this page with the date, the story, and what changed.</p></div><div><h2>What we never do</h2><p>Silently delete a material claim, change a number without a note, or present an allegation as a finding after being shown otherwise.</p></div></StaticPage>;
}
