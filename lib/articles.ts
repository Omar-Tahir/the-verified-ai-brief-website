export type Verdict = "CONFIRMED" | "DEVELOPING";
export interface Article {
  slug: string; title: string; verdict: Verdict; date: string; category: string;
  categoryLabel: string; image: string; imageAlt: string; lede: string;
  checked: { claim: string; finding: string }[]; notConfirmed: string;
  sources: { label: string; url?: string }[]; shortUrl?: string; facebookUrl?: string;
  views?: number;
}
export const categories = [
  { slug: "lawsuits", label: "AI Lawsuits" }, { slug: "bans", label: "AI Bans" },
  { slug: "jobs", label: "AI Jobs" }, { slug: "cheating", label: "AI Cheating" },
];
export const articles: Article[] = [
  {
    slug: "states-sue-ai-giants", title: "US states sue AI giants — and ask for $0",
    verdict: "CONFIRMED", date: "2026-12-17", category: "lawsuits", categoryLabel: "AI Lawsuits",
    image: "/assets/states-sue.jpg", imageAlt: "Cover art: US states sue AI giants", views: 212,
    lede: "Four plaintiff states — Rhode Island, Kentucky, New Mexico and New Hampshire — filed suit asking courts to halt high-risk AI training. They seek $0 in damages, though the complaint does seek fees and costs.",
    checked: [
      { claim: "Exactly four plaintiff states", finding: "Rhode Island, Kentucky, New Mexico and New Hampshire in the complaint itself — some early reporting said five; the filing is the primary source and it lists four." },
      { claim: "$0 damages", finding: "Confirmed in the complaint, alongside a request for fees and costs." },
      { claim: "Compute conditions", finding: "The filing asks that no more than 10% of compute go to advancement unless at least 10% goes to safety work." },
    ],
    notConfirmed: "A filed complaint is an allegation and a request, not a court ruling. Whether any court orders a halt is undecided.",
    sources: [{ label: "The states' complaint (primary source), read directly" }, { label: "Independent reporting on the filing, cross-checked 17 Dec 2026" }],
    shortUrl: "https://youtube.com/shorts/bXu02NvLAMo", facebookUrl: "https://www.facebook.com/reel/1939118127463918/",
  },
  {
    slug: "ai-agent-degree", title: "An AI agent earned a degree?",
    verdict: "DEVELOPING", date: "2026-12-17", category: "jobs", categoryLabel: "AI Jobs",
    image: "/assets/ai-degree.jpg", imageAlt: "Cover art: AI earned a degree",
    lede: "Riley Walz's claim that an AI agent earned a degree is reported, not settled — which is why this story carries the DEVELOPING tag, not the gold VERIFIED badge.",
    checked: [
      { claim: "The claim exists and is attributed", finding: "To Riley Walz in reporting we reviewed." },
      { claim: "Independent confirmation is missing", finding: "We could not settle the claim against primary records, so we do not present it as confirmed fact." },
    ],
    notConfirmed: "Whether a degree was genuinely earned by an AI agent, and on what terms, is NOT confirmed. Treat viral versions of this claim with caution until primary evidence appears.",
    sources: [{ label: "Reporting of the claim, reviewed 17 Dec 2026; no primary record confirming the degree was available to us" }],
    shortUrl: "https://youtube.com/shorts/aaCOFbRLih0", facebookUrl: "https://www.facebook.com/reel/2230414934491275/",
  },
  {
    slug: "stubb-trump-ai-rules", title: "AI catastrophe in 6 months? Trump says no global rules",
    verdict: "CONFIRMED", date: "2026-12-16", category: "bans", categoryLabel: "AI Bans",
    image: "/assets/stubb-trump.jpg", imageAlt: "Cover art: Stubb versus Trump on AI rules", views: 3041,
    lede: "Finland's President Stubb warned on AI timelines while the G20 text left AI policy to each nation's own rules. Both halves of that contrast check out against the record.",
    checked: [
      { claim: "Stubb's warning", finding: "On AI catastrophe timelines — confirmed in reporting of his remarks." },
      { claim: "The G20 outcome", finding: "The declaration left AI policy to each country's own national policies rather than setting global rules." },
    ],
    notConfirmed: "Predictions about AI timelines are forecasts, not facts. We confirm who said what; we do not confirm the prediction itself.",
    sources: [{ label: "G20 declaration text (primary source) on national AI policies" }, { label: "Reporting of President Stubb's remarks, cross-checked 16 Dec 2026" }],
    shortUrl: "https://youtube.com/shorts/hJ7kbCHG8-4", facebookUrl: "https://facebook.com/reel/1195163396301449/",
  },
  {
    slug: "turin-judge-chatgpt-rulings", title: "Judge used ChatGPT on 27 rulings — fake cases cited",
    verdict: "CONFIRMED", date: "2026-12-16", category: "cheating", categoryLabel: "AI Cheating",
    image: "/assets/turin-judge.jpg", imageAlt: "Cover art: judge used ChatGPT on 27 rulings",
    lede: "Turin judge Annalisa Palomba was censured over 27 rulings. She was cleared of delegating decisions to AI; her defence was that she used it for editing only.",
    checked: [
      { claim: "27 rulings", finding: "Were at issue in the censure — confirmed." },
      { claim: "Cleared of delegation", finding: "The finding did not establish that she handed decisions to ChatGPT." },
      { claim: "Her defence", finding: "Editing-only use; fake cases were cited in the rulings." },
    ],
    notConfirmed: "Claims that the judge let ChatGPT decide cases go beyond the finding. The censure and the clearance are both part of the record.",
    sources: [{ label: "Reporting of the disciplinary outcome, cross-checked 16 Dec 2026" }],
    shortUrl: "https://youtube.com/shorts/n5OKQUfFqn0", facebookUrl: "https://www.facebook.com/reel/2398690070933365/",
  },
  {
    slug: "characterai-chats-sale", title: "190 million Character.AI chats could be sold — 42 attorneys general say no",
    verdict: "CONFIRMED", date: "2026-12-15", category: "lawsuits", categoryLabel: "AI Lawsuits",
    image: "/assets/characterai.jpg", imageAlt: "Cover art: 190 million Character.AI chats", views: 326,
    lede: "A Delaware bankruptcy court is deciding whether Character.AI accounts, characters and chat histories — about 190 million accounts — can transfer in a sale. Forty-two attorneys general asked the court to refuse or narrow the transfer.",
    checked: [
      { claim: "~190 million accounts", finding: "Are in scope of the proposed transfer." },
      { claim: "42 attorneys general", finding: "Objected, asking the court to refuse or narrow the sale of user data." },
      { claim: "Under-18 accounts", finding: "The company says they will not transfer." },
    ],
    notConfirmed: "The under-18 assurance is the company's position, not a court ruling. The court's decision on the transfer was pending when we published; do not read the sale as approved or blocked.",
    sources: [{ label: "Delaware bankruptcy court filings in the Character.AI case (primary source)" }, { label: "Attorneys general's objection, cross-checked 15 Dec 2026" }],
    shortUrl: "https://youtube.com/shorts/9mp7_opuPDA", facebookUrl: "https://www.facebook.com/reel/1955827252531075/",
  },
  {
    slug: "eu-algorithm-firing-draft", title: "Europe wants to ban your boss's algorithm from firing you",
    verdict: "DEVELOPING", date: "2026-12-15", category: "jobs", categoryLabel: "AI Jobs",
    image: "/assets/eu-algorithm.jpg", imageAlt: "Cover art: Europe bans algorithm firing",
    lede: "A leaked EU draft, not yet law, would require a human being — not an algorithmic management system — to take termination decisions. The draft text had not been officially confirmed when we published.",
    checked: [
      { claim: "The leaked draft exists in reporting", finding: "And describes a human-decision requirement for firing." },
      { claim: "Official confirmation was missing", finding: "The Commission had not confirmed the leaked text at publication." },
    ],
    notConfirmed: "This is NOT law. A leaked draft can change or die; it would still need the full EU legislative process. We label it DEVELOPING until the official text is presented and checked.",
    sources: [{ label: "Reporting of the leaked draft, reviewed 15 Dec 2026; official presented text still to be re-checked before any update" }],
    facebookUrl: "https://www.facebook.com/reel/1858933665415922/",
  },
  {
    slug: "jensen-huang-one-dollar-salary", title: "Did Jensen Huang really take a $1 salary at Nvidia?",
    verdict: "CONFIRMED", date: "2026-12-14", category: "jobs", categoryLabel: "AI Jobs",
    image: "/assets/huang-dollar.jpg", imageAlt: "Cover art: Huang works for $1", views: 227,
    lede: "Yes. Nvidia's Form 8-K, filed with the SEC on 9 Dec 2026, sets chief executive Jensen Huang's base salary at $1 after benefit deductions, with no cash incentive through the end of fiscal 2028 and no new equity in the fiscal 2028 annual process.",
    checked: [
      { claim: "$1 base salary", finding: "Confirmed in Nvidia's SEC filing (event 7 Dec, filed 9 Dec 2026)." },
      { claim: "No cash incentive", finding: "Through end of fiscal 2028 — confirmed in the same filing." },
      { claim: "No new equity", finding: "In the fiscal 2028 annual process, expected March 2027 — that cycle, not forever." },
      { claim: "Forfeited unvested equity of about $189M", finding: "Nvidia's valuation assuming maximum performance, as reported by CNBC; other estimates differ, so we attribute it." },
    ],
    notConfirmed: "Investigations and lawsuits around Huang and Nvidia are allegations and inquiries, not findings. We do not present them as fact.",
    sources: [
      { label: "Nvidia Form 8-K, SEC (primary source)", url: "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000100/nvda-20261207.htm" },
      { label: "CNBC, WSJ, CNN and Reuters reporting on the filing, cross-checked 14 Dec 2026" },
    ],
  },
  {
    slug: "korea-ai-exam-ban", title: "South Korea votes 222–0: cheat with AI in the college exam, face a ban of up to 10 years",
    verdict: "CONFIRMED", date: "2026-12-14", category: "cheating", categoryLabel: "AI Cheating",
    image: "/assets/korea-ban.jpg", imageAlt: "Cover art: cheat with AI, banned 10 years",
    lede: "South Korea's National Assembly passed a Higher Education Act revision 222–0 on 10 Dec 2026. Serious cheating in the college entrance exam, including AI and electronic devices, can invalidate results and bar retakes for up to ten years.",
    checked: [
      { claim: "The vote was 222–0", finding: "For the Higher Education Act revision." },
      { claim: "Up to a 10-year ban", finding: "For serious cheating, raised from one year, covering AI/electronic devices, impersonation and leaked questions." },
      { claim: "The 474 misconduct figure", finding: "Reported during the exam period is total misconduct — it is NOT 474 AI-cheating cases, and we do not present it that way." },
    ],
    notConfirmed: "Passage by lawmakers is confirmed; claims about how many students actually used AI to cheat are not established by the misconduct totals.",
    sources: [{ label: "South Korea Education Ministry / Korea.kr release (primary source)" }, { label: "Yonhap and independent Korean reporting, cross-checked 14 Dec 2026" }],
    facebookUrl: "https://www.facebook.com/reel/1487220583590393/",
  },
];
export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
export const formatDate = (iso: string) =>
  new Date(iso + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
