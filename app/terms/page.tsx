import type { Metadata } from "next";
import Link from "next/link";
import StaticPage from "@/components/static-page";
export const metadata: Metadata = { title: "Terms of use", description: "By using The Verified AI Brief you agree to these terms. Our verdicts are journalism, not legal, financial or professional advice.", alternates: { canonical: "/terms" } };
export default function Page() {
  return <StaticPage kicker="Terms" title="Terms of use" lede="By using The Verified AI Brief you agree to these terms. Our verdicts are journalism, not legal, financial or professional advice."><div><h2>Content</h2><p>Verdicts, articles and graphics are published for information. Quotations and source material remain the property of their owners and are credited where used.</p></div>
<div><h2>Accuracy</h2><p>We verify before publishing and correct material errors transparently, but developing stories can change. Check the verdict tag and date before relying on a story.</p></div>
<div><h2>Acceptable use</h2><p>Do not scrape the site at abusive rates, attempt to bypass security, or misrepresent our verdicts. Linking and quoting with attribution is welcome.</p></div>
<div><h2>Publisher &amp; effective date</h2><p>Published by The Verified AI Brief. Effective date: 18 December 2026. Hosting is provided by Vercel. These terms are governed by the laws applicable to the publisher; nothing here limits rights you cannot waive where you live.</p></div><div><h2>Contact</h2><p>Questions about these terms: <a href="mailto:editor@theverifiedaibrief.com">editor@theverifiedaibrief.com</a>.</p></div><div><h2>Legal details</h2><p>Effective date: 18 December 2026. Hosting: Vercel. The Verified AI Brief is operated by its founder, Omar. A registered legal entity will be named here if and when one is formed.</p></div></StaticPage>;
}
