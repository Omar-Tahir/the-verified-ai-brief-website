import { articles, categories, entities, publishedISO, updatedISO, verdictText } from "@/lib/articles";
import { site } from "@/lib/config";
export const dynamic = "force-static";
const base = "https://theverifiedaibrief.com";
const utcDay = (iso: string) => new Date(iso).toISOString().slice(0, 10);
const line = (a: (typeof articles)[number]) => `- [${a.headline ?? a.title}](${base}/articles/${a.slug}): ${a.verdictLabel ?? verdictText(a)}. Published ${utcDay(publishedISO(a))} UTC. Updated ${utcDay(updatedISO(a))} UTC. ${a.description ?? a.lede}`;
export function GET() {
  const lines = [
    "# The Verified AI Brief",
    "> AI news, verified before it's published. Every story carries a verdict — CONFIRMED or REPORTED-DEVELOPING — with claim-by-claim checks and primary sources first. Three verified stories daily.",
    "",
    "## Latest verdicts",
    ...articles.slice(0, 10).map(line),
    "",
    "## Archive",
    ...articles.slice(10).map(line),
    "",
    "## Archive and hubs",
    `- [Verdict archive](${base}/archive): Every verdict, newest first, with verdict and UTC date on each card.`,
    ...categories.map((c) => `- [${c.label}](${base}/category/${c.slug}): Verified ${c.label} verdicts, primary sources first.`),
    ...entities.map((e) => `- [${e.label} verdicts](${base}/topics/${e.slug}): ${e.blurb}`),
    "",
    "## Citation",
    "Preferred citation: The Verified AI Brief, \"Headline — verdict: CONFIRMED / REPORTED-DEVELOPING\", theverifiedaibrief.com, with publication and updated dates. Quote the verdict label with any claim; allegations must stay labelled as allegations. Contact: editor@theverifiedaibrief.com.",
    "",
    "## Social",
    `- [YouTube](${site.social.youtube})`,
    `- [Facebook](${site.social.facebook})`,
    `- [X](${site.social.x})`,
    `- [Instagram](${site.social.instagram}): @thevabriefai — currently suspended, appeal pending; no new posts there.`,
    "",
    "## Feeds and sitemaps",
    `- [RSS](${base}/rss.xml)`,
    `- [Sitemap](${base}/sitemap.xml)`,
    `- [News sitemap](${base}/news-sitemap.xml)`,
    "",
    "## About and standard",
    `- [About](${base}/about): Who we are and why verdicts.`,
    `- [Masthead](${base}/masthead): Omar — Founder; Elias Grant (Nexus) — AI Verification Editor.`,
    `- [How we verify](${base}/how-we-verify): Primary sources first, 5-7 linked references from at least 3 independent origins (relays of one report count once), allegations labelled.`,
    `- [Editorial guidelines](${base}/editorial-guidelines): Accuracy before speed, AI use disclosed, no pay-for-placement.`,
    `- [Methodology and funding](${base}/methodology): How verdicts are made; free and self-funded, no sponsors or advertisers; conflict rule disclosed.`,
    `- [Corrections](${base}/corrections): Public corrections log, newest first; material errors corrected transparently.`,
    `- [Contact](${base}/contact)`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
