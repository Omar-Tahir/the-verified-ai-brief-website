import type { Metadata } from "next";
import StaticPage from "@/components/static-page";
export const metadata: Metadata = { title: "Contact", description: "Contact The Verified AI Brief newsroom: tips, corrections and source documents.", openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630 }], type: "website", url: "/contact", title: "Contact", description: "Contact The Verified AI Brief newsroom: tips, corrections and source documents." }, twitter: { card: "summary_large_image", title: "Contact", description: "Contact The Verified AI Brief newsroom: tips, corrections and source documents.", images: ["/opengraph-image"] }, alternates: { canonical: "/contact" } };
export default function Contact() {
  return (
    <StaticPage kicker="Contact" title="Talk to the newsroom" lede="Corrections first: send the story link, the claim, and the primary source. Tips with documents beat tips with screenshots.">
      <div>
        <h2>Direct email</h2><p>We aim to respond within two working days. The form below is the fastest route for corrections.</p>
        <p><a href="mailto:editor@theverifiedaibrief.com">editor@theverifiedaibrief.com</a></p>
      </div>
      <form action="/api/contact" method="post" className="rounded-3xl bg-white p-8 shadow-xl">
        <h2>Send a message</h2>
        <label className="mt-6 block font-bold" htmlFor="name">Name</label>
        <input id="name" name="name" required maxLength={100} className="mt-2 w-full rounded-2xl border border-slate-300 px-5 py-3.5 outline-none focus:ring-4 focus:ring-gold-400/50" />
        <label className="mt-5 block font-bold" htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required autoComplete="email" className="mt-2 w-full rounded-2xl border border-slate-300 px-5 py-3.5 outline-none focus:ring-4 focus:ring-gold-400/50" />
        <label className="mt-5 block font-bold" htmlFor="topic">Topic</label>
        <select id="topic" name="topic" className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-5 py-3.5">
          <option>Correction</option><option>News tip</option><option>Source document</option><option>Partnership</option><option>Other</option>
        </select>
        <label className="mt-5 block font-bold" htmlFor="message">Message</label>
        <textarea id="message" name="message" required maxLength={4000} rows={7} className="mt-2 w-full rounded-2xl border border-slate-300 px-5 py-3.5 outline-none focus:ring-4 focus:ring-gold-400/50" />
        <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
        <button className="mt-7 rounded-full bg-navy-900 px-8 py-4 font-black text-white transition hover:bg-gold-400 hover:text-[#171200]">Send to newsroom</button>
      </form>
    </StaticPage>
  );
}
