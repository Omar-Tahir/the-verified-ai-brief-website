import type { Metadata } from "next";
import Link from "next/link";
import StaticPage from "@/components/static-page";
export const metadata: Metadata = { title: "Privacy, in plain English.", description: "We collect as little as possible. No accounts, no selling personal data, no hidden trackers on this site.", alternates: { canonical: "/privacy" } };
export default function Page() {
  return <StaticPage kicker="Privacy" title="Privacy, in plain English." lede="We collect as little as possible. No accounts, no selling personal data, no hidden trackers on this site."><div><h2>What we collect</h2><p>If you subscribe to the free newsletter, we collect your email address to send it. If you contact us, we receive what you send. That is the list.</p></div>
<div><h2>What we do not do</h2><ul><li>No selling or renting personal data.</li><li>No advertising trackers on this site.</li><li>No accounts or passwords to leak.</li></ul></div>
<div><h2>Analytics &amp; hosting</h2><p>Our host processes standard server logs (IP address, browser, pages requested) for security and delivery. Privacy-friendly aggregate analytics may be used to count readers without profiling them.</p></div>
<div><h2>Who we are</h2><p>The Verified AI Brief is the publisher of this site. Effective date: 18 December 2026. Processors: Vercel (hosting and delivery) processes standard server logs; if you subscribe, your email is processed only to send the briefing. Questions are handled under the laws applicable to the publisher, without limiting any privacy rights you hold where you live.</p></div><div><h2>Your choices</h2><p>Unsubscribe from the newsletter at any time via the link in every email, or write to <a href="mailto:theverifiedaibrief@gmail.com">theverifiedaibrief@gmail.com</a> to have your data deleted.</p></div></StaticPage>;
}
