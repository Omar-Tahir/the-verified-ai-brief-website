import Link from "next/link";
export default function NotFound() {
  return <main id="main" className="bg-navy-900 text-white"><div className="mx-auto max-w-7xl px-5 py-28 lg:px-8">
    <p className="text-xs font-black tracking-[0.2em] text-gold-400 uppercase">Verdict: not found</p>
    <h1 className="font-display mt-4 text-6xl font-black">This page isn&apos;t verified.<br />It doesn&apos;t exist.</h1>
    <Link href="/" className="mt-10 inline-block rounded-full bg-gold-400 px-8 py-4 font-black text-[#171200]">Read latest verdicts</Link>
  </div></main>;
}
