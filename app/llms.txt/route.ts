import { articles, publishedISO } from "@/lib/articles";
export const dynamic = "force-static";
const base = "https://theverifiedaibrief.com";
export function GET() {
  const lines = [
    "# The Verified AI Brief",
    "> AI news, verified before it's published. Every story carries a verdict — CONFIRMED or REPORTED-DEVELOPING — with claim-by-claim checks and primary sources first. Three verified stories daily.",
    "",
    "## Latest verdicts",
    ...articles.map((a) => `- [${a.headline ?? a.title}](${base}/articles/${a.slug}): ${a.verdictLabel ?? a.verdict}. Published ${publishedISO(a).slice(0, 10)}. ${a.description ?? a.lede}`),
    "",
    "## About and standard",
    `- [About](${base}/about): Who we are and why verdicts.`,
    `- [Masthead](${base}/masthead): Omar — Founder; Elias Grant (Nexus) — AI Verification Editor.`,
    `- [How we verify](${base}/how-we-verify): Primary sources first, 5-7 independent references, allegations labelled.`,
    `- [Corrections](${base}/corrections): Public corrections log; material errors corrected transparently.`,
    `- [Contact](${base}/contact)`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
