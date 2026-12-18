export type Verdict = "CONFIRMED" | "DEVELOPING";
export interface Article {
  slug: string; title: string; verdict: Verdict; date: string; category: string;
  categoryLabel: string; image: string; imageAlt: string; lede: string;
  checked: { claim: string; finding: string }[]; notConfirmed: string;
  sources: { label: string; url?: string }[]; shortUrl?: string; facebookUrl?: string;
  views?: number; updated: string;
}
export const categories = [
  { slug: "lawsuits", label: "AI Lawsuits" }, { slug: "regulation", label: "AI Regulation" },
  { slug: "jobs", label: "AI Jobs" }, { slug: "cheating", label: "AI Cheating" },
];
export const articles: Article[] = [
  {
    slug: "states-sue-ai-giants", title: "US states sue AI giants — and ask for $0",
    verdict: "CONFIRMED", date: "2026-12-17", updated: "2026-12-18", category: "lawsuits", categoryLabel: "AI Lawsuits",
    image: "/assets/landscape/states-sue.jpg", imageAlt: "Cover art: US states sue AI giants", views: 212,
    lede: "Four plaintiff states — Rhode Island, Kentucky, New Mexico and New Hampshire — filed suit asking courts to halt high-risk AI training. They seek $0 in damages, though the complaint does seek fees and costs.",
    checked: [
      { claim: "Exactly four plaintiff states", finding: "Rhode Island, Kentucky, New Mexico and New Hampshire in the complaint itself — some early reporting said five; the filing is the primary source and it lists four." },
      { claim: "$0 damages", finding: "Confirmed in the complaint, alongside a request for fees and costs." },
      { claim: "Compute conditions", finding: "The filing asks that no more than 10% of compute go to advancement unless at least 10% goes to safety work." },
    ],
    notConfirmed: "A filed complaint is an allegation and a request, not a court ruling. Whether any court orders a halt is undecided.",
    sources: [{ label: "Rhode Island Attorney General — complaint and press release, 16 Dec 2026 (primary source)" }, { label: "Reuters — reviewed the complaint, 16 Dec 2026" }, { label: "Associated Press via WVLT — filing and plaintiff states" }, { label: "CNN — company responses, including Anthropic" }, { label: "USA Today — relief sought and responses" }, { label: "The Register — defendants and monitors requested" }, { label: "CNA — independent filing report" }],
    shortUrl: "https://youtube.com/shorts/bXu02NvLAMo", facebookUrl: "https://www.facebook.com/reel/1939118127463918/",
  },
  {
    slug: "ai-agent-degree", title: "An AI agent earned a degree?",
    verdict: "DEVELOPING", date: "2026-12-17", updated: "2026-12-18", category: "cheating", categoryLabel: "AI Cheating",
    image: "/assets/landscape/ai-degree.jpg", imageAlt: "Cover art: AI earned a degree",
    lede: "Riley Walz's claim that an AI agent earned a degree is reported, not settled — which is why this story carries the DEVELOPING tag, not the gold VERIFIED badge.",
    checked: [
      { claim: "The claim exists and is attributed", finding: "To Riley Walz in reporting we reviewed." },
      { claim: "Independent confirmation is missing", finding: "We could not settle the claim against primary records, so we do not present it as confirmed fact." },
    ],
    notConfirmed: "Whether a degree was genuinely earned by an AI agent, and on what terms, is NOT confirmed. Treat viral versions of this claim with caution until primary evidence appears.",
    sources: [{ label: "New York Times Opinion — Riley Walz guest essay, 14 Dec 2026 (primary account)" }, { label: "Yahoo News — claim and university review" }, { label: "SFGATE, 15 Dec 2026 — Newlane response" }, { label: "The Decoder, 15 Dec 2026 — 22 courses and oral exams" }, { label: "AfroTech / Ticker News, 15 Dec 2026" }, { label: "TechPlugged, 16 Dec 2026" }],
    shortUrl: "https://youtube.com/shorts/aaCOFbRLih0", facebookUrl: "https://www.facebook.com/reel/2230414934491275/",
  },
  {
    slug: "stubb-trump-ai-rules", title: "AI catastrophe in 6 months? Trump says no global rules",
    verdict: "CONFIRMED", date: "2026-12-16", updated: "2026-12-18", category: "regulation", categoryLabel: "AI Regulation",
    image: "/assets/landscape/stubb-trump.jpg", imageAlt: "Cover art: Stubb versus Trump on AI rules", views: 3041,
    lede: "Finland's President Stubb warned on AI timelines while the G20 text left AI policy to each nation's own rules. Both halves of that contrast check out against the record.",
    checked: [
      { claim: "Stubb's warning", finding: "On AI catastrophe timelines — confirmed in reporting of his remarks." },
      { claim: "The G20 outcome", finding: "The declaration left AI policy to each country's own national policies rather than setting global rules." },
    ],
    notConfirmed: "Predictions about AI timelines are forecasts, not facts. We confirm who said what; we do not confirm the prediction itself.",
    sources: [{ label: "G20 Doral Declaration via the White House, 15 Dec 2026 (primary source)" }, { label: "Reuters — Trump remarks and Xi talks" }, { label: "Associated Press — leaders pressed for guardrails; Stubb quote" }, { label: "CNA / AFP — summit remarks strand" }, { label: "Anadolu Agency factbox — Stubb and Merz quotes" }, { label: "USA Today — Stubb warning and declaration text" }, { label: "The Times — declaration wording" }],
    shortUrl: "https://youtube.com/shorts/hJ7kbCHG8-4", facebookUrl: "https://facebook.com/reel/1195163396301449/",
  },
  {
    slug: "turin-judge-chatgpt-rulings", title: "Judge used ChatGPT on 27 rulings — fake cases cited",
    verdict: "CONFIRMED", date: "2026-12-16", updated: "2026-12-18", category: "cheating", categoryLabel: "AI Cheating",
    image: "/assets/landscape/turin-judge.jpg", imageAlt: "Cover art: judge used ChatGPT on 27 rulings",
    lede: "Turin judge Annalisa Palomba was censured over 27 rulings. She was cleared of delegating decisions to AI; her defence was that she used it for editing only.",
    checked: [
      { claim: "27 rulings", finding: "Were at issue in the censure — confirmed." },
      { claim: "Cleared of delegation", finding: "The finding did not establish that she handed decisions to ChatGPT." },
      { claim: "Her defence", finding: "Editing-only use; fake cases were cited in the rulings." },
    ],
    notConfirmed: "Claims that the judge let ChatGPT decide cases go beyond the finding. The censure and the clearance are both part of the record.",
    sources: [{ label: "ANSA — disciplinary outcome, Dec 2026" }, { label: "La Stampa via dpa — censure and defence" }, { label: "Euronews, 14–15 Dec 2026 — 27 rulings" }, { label: "TorinoOggi / Quotidiano Piemontese — local reporting" }, { label: "Decode39 / TorinoToday — case background" }, { label: "Ground News / La Stampa strand — cross-check" }],
    shortUrl: "https://youtube.com/shorts/n5OKQUfFqn0", facebookUrl: "https://www.facebook.com/reel/2398690070933365/",
  },
  {
    slug: "characterai-chats-sale", title: "190 million Character.AI chats could be sold — 42 attorneys general say no",
    verdict: "CONFIRMED", date: "2026-12-15", updated: "2026-12-18", category: "lawsuits", categoryLabel: "AI Lawsuits",
    image: "/assets/landscape/characterai.jpg", imageAlt: "Cover art: 190 million Character.AI chats", views: 326,
    lede: "A Delaware bankruptcy court is deciding whether Character.AI accounts, characters and chat histories — about 190 million accounts — can transfer in a sale. Forty-two attorneys general asked the court to refuse or narrow the transfer.",
    checked: [
      { claim: "~190 million accounts", finding: "Are in scope of the proposed transfer." },
      { claim: "42 attorneys general", finding: "Objected, asking the court to refuse or narrow the sale of user data." },
      { claim: "Under-18 accounts", finding: "The company says they will not transfer." },
    ],
    notConfirmed: "The under-18 assurance is the company's position, not a court ruling. The court's decision on the transfer was pending when we published; do not read the sale as approved or blocked.",
    sources: [{ label: "Delaware bankruptcy court, In re Character Technologies No. 26-11603 (primary source)" }, { label: "Privacy ombudsman Lucy L. Thomson report, filed 11 Dec 2026 (Dkt 357), via PPC Land" }, { label: "Bloomberg Law — $24.7M cash auction result" }, { label: "California Attorney General, 24 Nov 2026 — objection" }, { label: "North Carolina Attorney General, 30 Nov 2026 — 42 AGs" }, { label: "PPC Land — ombudsman conditions and account figures" }],
    shortUrl: "https://youtube.com/shorts/9mp7_opuPDA", facebookUrl: "https://www.facebook.com/reel/1955827252531075/",
  },
  {
    slug: "eu-algorithm-firing-draft", title: "Europe wants to ban your boss's algorithm from firing you",
    verdict: "DEVELOPING", date: "2026-12-15", updated: "2026-12-18", category: "jobs", categoryLabel: "AI Jobs",
    image: "/assets/landscape/eu-algorithm.jpg", imageAlt: "Cover art: Europe bans algorithm firing",
    lede: "A leaked EU draft, not yet law, would require a human being — not an algorithmic management system — to take termination decisions. The draft text had not been officially confirmed when we published.",
    checked: [
      { claim: "The leaked draft exists in reporting", finding: "And describes a human-decision requirement for firing." },
      { claim: "Official confirmation was missing", finding: "The Commission had not confirmed the leaked text at publication." },
    ],
    notConfirmed: "This is NOT law. A leaked draft can change or die; it would still need the full EU legislative process. We label it DEVELOPING until the official text is presented and checked.",
    sources: [{ label: "European Commission — Quality Jobs Act consultations (primary source)" }, { label: "Euronews, 9 Dec 2026 — leaked draft" }, { label: "CNBC, 10 Dec 2026 — draft not independently verified" }, { label: "Financial Times via CNBC — Commissioner Mînzatu on human oversight" }, { label: "Agence Europe — draft versions" }, { label: "ETUC — union response" }, { label: "The Next Web — brain-data provisions" }],
    facebookUrl: "https://www.facebook.com/reel/1858933665415922/",
  },
  {
    slug: "jensen-huang-one-dollar-salary", title: "Did Jensen Huang really take a $1 salary at Nvidia?",
    verdict: "CONFIRMED", date: "2026-12-14", updated: "2026-12-18", category: "jobs", categoryLabel: "AI Jobs",
    image: "/assets/landscape/huang-dollar.jpg", imageAlt: "Cover art: Huang works for $1", views: 227,
    lede: "Yes. Nvidia's Form 8-K, filed with the SEC on 9 Dec 2026, sets chief executive Jensen Huang's base salary at $1 after benefit deductions, with no cash incentive through the end of fiscal 2028 and no new equity in the fiscal 2028 annual process.",
    checked: [
      { claim: "$1 base salary", finding: "Confirmed in Nvidia's SEC filing (event 7 Dec, filed 9 Dec 2026)." },
      { claim: "No cash incentive", finding: "Through end of fiscal 2028 — confirmed in the same filing." },
      { claim: "No new equity", finding: "In the fiscal 2028 annual process, expected March 2027 — that cycle, not forever." },
      { claim: "Forfeited unvested equity of about $189M", finding: "Nvidia's valuation assuming maximum performance, as reported by CNBC; other estimates differ, so we attribute it." },
    ],
    notConfirmed: "Investigations and lawsuits around Huang and Nvidia are allegations and inquiries, not findings. We do not present them as fact.",
    sources: [{ label: "Nvidia Form 8-K, SEC (primary source)", url: "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000100/nvda-20261207.htm" }, { label: "Nvidia Form 10-Q filed 9 Dec 2026 (primary source)" }, { label: "CNBC — forfeited equity estimate" }, { label: "Wall Street Journal — board and salary reporting" }, { label: "CNN — filing cross-check" }, { label: "Reuters via CNA — investigation context" }, { label: "Nikkei Asia — independent strand" }],
  },
  {
    slug: "korea-ai-exam-ban", title: "South Korea votes 222–0: cheat with AI in the college exam, face a ban of up to 10 years",
    verdict: "CONFIRMED", date: "2026-12-14", updated: "2026-12-18", category: "cheating", categoryLabel: "AI Cheating",
    image: "/assets/landscape/korea-ban.jpg", imageAlt: "Cover art: cheat with AI, banned 10 years",
    lede: "South Korea's National Assembly passed a Higher Education Act revision 222–0 on 10 Dec 2026. Serious cheating in the college entrance exam, including AI and electronic devices, can invalidate results and bar retakes for up to ten years.",
    checked: [
      { claim: "The vote was 222–0", finding: "For the Higher Education Act revision." },
      { claim: "Up to a 10-year ban", finding: "For serious cheating, raised from one year, covering AI/electronic devices, impersonation and leaked questions." },
      { claim: "The 474 misconduct figure", finding: "Reported during the exam period is total misconduct — it is NOT 474 AI-cheating cases, and we do not present it that way." },
    ],
    notConfirmed: "Passage by lawmakers is confirmed; claims about how many students actually used AI to cheat are not established by the misconduct totals.",
    sources: [{ label: "South Korea Education Ministry via Korea.kr, 10 Dec 2026 (primary source)" }, { label: "Yonhap — 222–0 vote and ban terms" }, { label: "Maeil Business (MK) — vote reporting" }, { label: "Chosun Ilbo — misconduct figures" }, { label: "Newsis — exam-period cases" }, { label: "Hankook Ilbo — independent strand" }, { label: "Korea Times — English-language cross-check" }],
    facebookUrl: "https://www.facebook.com/reel/1487220583590393/",
  },
];
export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
export const formatDate = (iso: string) =>
  new Date(iso + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export const readMins=(a:Article)=>Math.max(1,Math.round(([a.title,a.lede,a.notConfirmed,...a.checked.flatMap(c=>[c.claim,c.finding])].join(" ").split(/\s+/).length)/180));
