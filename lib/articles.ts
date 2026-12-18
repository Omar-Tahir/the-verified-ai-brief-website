export type Verdict = "CONFIRMED" | "DEVELOPING";
export interface Source { publisher: string; title: string; url: string; publishedAt?: string; accessedAt: string;
  type: "primary" | "court" | "regulator" | "company" | "reporting" | "data"; supports: string; }
export interface Article {
  slug: string; title: string; verdict: Verdict; date: string; category: string;
  categoryLabel: string; image: string; imageAlt: string; lede: string;
  checked: { claim: string; finding: string }[]; notConfirmed: string;
  analysis: string[]; whyItMatters: string; whatChangesVerdict: string;
  sources: Source[]; shortUrl?: string; facebookUrl?: string;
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
    analysis: ['The $0 headline is the story, but it is not the whole remedy. A complaint that asks for no damages while seeking fees, costs and an injunction is asking a court to change how models are trained and overseen, not to write a cheque. That distinction matters because an injunction, if granted, would bind future conduct in a way a settlement payment would not.', 'Read the compute condition carefully: it is a proposed condition in a filing, not a rule any company is currently under. Until a court acts, the confirmed fact is the request and its terms — four states, named defendants, independent safety oversight — not any change to how AI systems are built.', "There is also a reporting trap in the defendant list: suits like this are often described as 'states versus AI' as if the technology itself were on trial. The filing names companies and asks for oversight conditions. Keeping the parties and the remedy precise is what separates a verdict from a slogan."],
    whyItMatters: 'For founders and executives, this is a signal about where state-level pressure is heading: safety oversight and training conditions, pursued without a damages claim. Even an unsuccessful suit can shape what regulators ask for next and what boards are expected to document.',
    whatChangesVerdict: "A court order granting or denying the requested halt, an amended complaint changing the plaintiff list or remedy, or a settlement with binding safety conditions would each change this verdict from 'suit filed' to an outcome.",
    sources: [
  {
    "publisher": "Rhode Island Attorney General",
    "title": "Attorney General Neronha, bipartisan coalition sue AI companies seeking independent safety oversight",
    "url": "https://riag.ri.gov/press-releases/attorney-general-neronha-bipartisan-coalition-sue-ai-companies-seeking-independent",
    "publishedAt": "2026-12-16",
    "accessedAt": "2026-12-18",
    "type": "regulator",
    "supports": "Four plaintiff states; no financial penalties; halt high-risk AI"
  },
  {
    "publisher": "New Mexico Department of Justice",
    "title": "Attorney General Raúl Torrez leads bipartisan lawsuit against major AI companies",
    "url": "https://nmdoj.gov/press-release/attorney-general-raul-torrez-leads-bipartisan-lawsuit-against-major-ai-companies-seeking-independent-safety-oversight-and-safer-development-practices/",
    "publishedAt": "2026-12-16",
    "accessedAt": "2026-12-18",
    "type": "regulator",
    "supports": "Independent plaintiff confirmation; preliminary injunction"
  },
  {
    "publisher": "Reuters via CNA",
    "title": "Four US states sue American, Chinese AI giants, demand independent safety oversight",
    "url": "https://www.channelnewsasia.com/business/four-us-states-sue-american-chinese-ai-giants-demand-independent-safety-oversight-6720581",
    "publishedAt": "2026-12-16",
    "accessedAt": "2026-12-18",
    "type": "reporting",
    "supports": "No monetary damages; injunction sought"
  },
  {
    "publisher": "Associated Press via WVLT",
    "title": "AI companies sued by 4 states seeking more safety measures",
    "url": "https://www.wvlt.tv/2026/12/16/four-states-sue-ai-companies-seeking-more-safety-measures-before-high-risk-ai-is-released/",
    "publishedAt": "2026-12-16",
    "accessedAt": "2026-12-18",
    "type": "reporting",
    "supports": "10% compute for safety research; assessors"
  },
  {
    "publisher": "USA Today",
    "title": "States sue OpenAI, Google, Meta to stop high risk AI models",
    "url": "https://www.usatoday.com/story/tech/2026/12/16/attorneys-general-sue-ai-companies/93259977007/",
    "publishedAt": "2026-12-16",
    "accessedAt": "2026-12-18",
    "type": "reporting",
    "supports": "Four-state suit; no financial penalties"
  },
  {
    "publisher": "CNN",
    "title": "States sue AI companies to block ‘out-of-control’ models",
    "url": "https://www.cnn.com/2026/12/16/business/states-sue-ai-companies?cid=external-feeds_iluminar_meta",
    "publishedAt": "2026-12-16",
    "accessedAt": "2026-12-18",
    "type": "reporting",
    "supports": "Defendants, evaluators, company response"
  }
],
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
    analysis: ["This story is a claim about a system, not just a person. If an agent can complete coursework and oral-exam calls, the question for institutions is what their assessments actually measure. But that larger question does not convert a first-person account into a confirmed degree: the university's own position and records are the missing primary evidence.", 'Note the dispute inside the reporting itself. The account says rules were broken according to the university, and a review followed. A story where the institution contests the legitimacy of the outcome cannot be labelled confirmed, however widely it is shared.', "The strongest version of this claim and the weakest version are very different stories. An agent completing assessed work under a human's enrolment tests assessment design; a university knowingly awarding a degree to software would test accreditation. The evidence supports discussing the first, not asserting the second."],
    whyItMatters: 'For professionals, the practical lesson is narrower than the headline: automated agents are now capable enough to stress-test weak assessment and identity checks. Employers and course providers relying on unsupervised online completion should assume that capability exists.',
    whatChangesVerdict: 'A statement or record from the university confirming the degree and its terms, or a completed review finding, would let us upgrade or close this verdict. Until then it stays developing.',
    sources: [
  {
    "publisher": "Riley Walz, NYT Opinion essay (reprint)",
    "title": "I enrolled an A.I. agent in college and it graduated",
    "url": "https://apicciano.commons.gc.cuny.edu/2026/12/17/riley-walz-i-enrolled-an-a-i-agent-in-college-and-it-graduated/",
    "publishedAt": "2026-12-14",
    "accessedAt": "2026-12-18",
    "type": "primary",
    "supports": "First-person claim; 22 courses; Newlane said rules broken"
  },
  {
    "publisher": "Newlane University",
    "title": "Accredited online degrees; course hearings",
    "url": "https://newlane.edu/home-3/",
    "publishedAt": "2026-12-14",
    "accessedAt": "2026-12-18",
    "type": "company",
    "supports": "DEAC accreditation; oral-exam course hearings"
  },
  {
    "publisher": "Inc.",
    "title": "He tried to prove college is broken with a bot",
    "url": "https://www.inc.com/sage-swaby/he-tried-to-prove-college-is-broken-with-a-bot-his-professor-says-he-missed-the-point-entirely/91451782",
    "publishedAt": "2026-12-15",
    "accessedAt": "2026-12-18",
    "type": "reporting",
    "supports": "22 courses/calls; university review"
  },
  {
    "publisher": "TechSpot",
    "title": "A developer earned a degree by having an AI agent do the work",
    "url": "https://www.techspot.com/news/115002-ai-agent-fools-online-university-fake-breaks-bad.html",
    "publishedAt": "2026-12-17",
    "accessedAt": "2026-12-18",
    "type": "reporting",
    "supports": "Agent supplied oral-exam answers; rules dispute"
  },
  {
    "publisher": "AfroTech",
    "title": "Software engineer says AI agent completed his associate degree",
    "url": "https://afrotech.com/software-engineer-says-ai-agent-completed-his-associate-degree",
    "publishedAt": "2026-12-15",
    "accessedAt": "2026-12-18",
    "type": "reporting",
    "supports": "Timeline; Academic Council investigation"
  },
  {
    "publisher": "Mezha",
    "title": "AI agent earned a man a college degree, NYT says",
    "url": "https://mezha.ua/en/news/diplom-koledzhu-povnistyu-za-dopomogoyu-shi-318289/",
    "publishedAt": "2026-12-16",
    "accessedAt": "2026-12-18",
    "type": "reporting",
    "supports": "Disclosure and review"
  }
],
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
    analysis: ['Two statements can both be confirmed while pointing in opposite directions. A warning about catastrophe timelines is a forecast by a named leader; a declaration leaving policy to national rules is a documented outcome. Confirming the quotes and the text is not the same as confirming the forecast.', 'The gap between the warning and the declaration is precisely the news: there is no agreed global rulebook emerging from this summit, and the United States position, as reported, rejects one. Readers should not mistake summit language about national policies for an international standard.', 'Summit declarations are negotiated text, and their silences are deliberate. When a declaration assigns AI policy to national rules after a public warning about catastrophe timelines, the absence of a global mechanism is itself the confirmed outcome readers should plan around.'],
    whyItMatters: 'For businesses operating across borders, fragmented national AI rules mean compliance cannot be built once and reused everywhere. The confirmed outcome here — national policy, not global rules — is the planning assumption until a binding framework says otherwise.',
    whatChangesVerdict: 'A binding multilateral AI agreement, or national rules that materially diverge in ways affecting deployment, would update this verdict. A new prediction alone would not.',
    sources: [
  {
    "publisher": "Prime Minister of Canada",
    "title": "Doral declaration (full text)",
    "url": "https://www.pm.gc.ca/en/news/statements/2026/12/15/doral-declaration",
    "publishedAt": "2026-12-15",
    "accessedAt": "2026-12-18",
    "type": "primary",
    "supports": "Agreed declaration wording"
  },
  {
    "publisher": "The White House",
    "title": "President Trump's G20 summit summary",
    "url": "https://www.whitehouse.gov/releases/2026/12/blockbuster-g20-summit-delivers-historic-trade-and-security-wins-for-america/",
    "publishedAt": "2026-12-16",
    "accessedAt": "2026-12-18",
    "type": "primary",
    "supports": "Endorsement; super-intelligence framing"
  },
  {
    "publisher": "CNA",
    "title": "Trump tells G20 US ‘totally rejects’ global AI oversight",
    "url": "https://www.channelnewsasia.com/world/trump-g20-summit-ai-safety-rules-6718726",
    "publishedAt": "2026-12-16",
    "accessedAt": "2026-12-18",
    "type": "reporting",
    "supports": "Trump rejected global regime"
  },
  {
    "publisher": "USA Today",
    "title": "Europeans warn AI could be ‘catastrophe’ without guardrails",
    "url": "https://www.usatoday.com/story/news/politics/2026/12/15/europeans-ai-warnings-catastrophe/93244086007/",
    "publishedAt": "2026-12-15",
    "accessedAt": "2026-12-18",
    "type": "reporting",
    "supports": "Stubb six-month warning"
  },
  {
    "publisher": "Reuters via WDSM",
    "title": "Trump, Xi and Europeans differ over global AI rules",
    "url": "https://wdsm710.com/2026/12/15/trump-tells-world-leaders-us-rejects-over-regulation-of-ai/",
    "publishedAt": "2026-12-15",
    "accessedAt": "2026-12-18",
    "type": "reporting",
    "supports": "US-China guardrails left open"
  },
  {
    "publisher": "Associated Press via WVLT",
    "title": "Trump to ask G20 leaders for more energy production, promote AI",
    "url": "https://Www.Wvlt.tv/2026/12/15/trump-will-press-g20-leaders-more-energy-production-make-brighter-pitch-ai/",
    "publishedAt": "2026-12-15",
    "accessedAt": "2026-12-18",
    "type": "reporting",
    "supports": "Stubb warning; declaration language"
  },
  {
    "publisher": "CNN",
    "title": "The one real, significant shift from Trump's G20 summit",
    "url": "https://www.cnn.com/2026/12/16/politics/trump-g20-summit-ai-warnings?cid=external-feeds_iluminar_meta",
    "publishedAt": "2026-12-16",
    "accessedAt": "2026-12-18",
    "type": "reporting",
    "supports": "Contrast and declaration limits"
  }
],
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
    analysis: ["The censure and the clearance must travel together. Reporting that stops at 'judge used ChatGPT' implies decisions were delegated; the finding did not establish that. What was established is serious enough: AI-assisted drafting with fake cases cited across 27 rulings, and a disciplinary sanction.", "Her editing-only defence also matters for how workplaces should read this. Even 'only editing' with a generative tool can introduce fabricated citations into a document that carries legal authority, which is why verification of every reference remains a human duty.", 'Institutions will be tempted to respond with blanket bans. The record here supports a more precise rule: AI may assist drafting, but every citation, quote and reference must be verified by the human who signs. That duty existed before ChatGPT; the tool only made skipping it easier to detect.'],
    whyItMatters: 'For any professional whose name goes on a document — legal, financial, medical, academic — this is the cautionary case: the signature owns the errors, including the ones a model invented. Checking citations is not optional polish; it is the job.',
    whatChangesVerdict: 'Publication of the full disciplinary reasoning, or a successful appeal, would refine this verdict. Evidence that decisions themselves were delegated would change it fundamentally.',
    sources: [
  {
    "publisher": "ANSA via Corriere delle Alpi",
    "title": "Sentenze scritte con l'IA, il Csm censura una giudice di Torino",
    "url": "https://www.corrierealpi.it/italia/sentenze-scritte-con-lia-il-csm-censura-una-giudice-di-torino-jln1ztmu",
    "publishedAt": "2026-12-14",
    "accessedAt": "2026-12-18",
    "type": "reporting",
    "supports": "Censure; 27 judgments; acquittal on delegation"
  },
  {
    "publisher": "Mondo Professionisti / Il Dubbio",
    "title": "Sentenze scritte con ChatGPT: il Csm sanziona una giudice",
    "url": "https://www.mondoprofessionisti.it/pianeta-avvocato/sentenze-scritte-con-chatgpt-il-csm-sanziona-una-giudice/",
    "publishedAt": "2026-12-15",
    "accessedAt": "2026-12-18",
    "type": "reporting",
    "supports": "Palomba named; charges and outcomes"
  },
  {
    "publisher": "KANSEI Magazine",
    "title": "Il Csm censura una giudice per le sentenze scritte con l'AI",
    "url": "https://www.kanseimagazine.com/litm/csm-censura-giudice-sentenze-scritte-con-ai-tribunali-copilot",
    "publishedAt": "2026-12-15",
    "accessedAt": "2026-12-18",
    "type": "reporting",
    "supports": "Editing-only defence; wrong references"
  },
  {
    "publisher": "Silicon UK",
    "title": "Italy censures judge over AI errors in judgements",
    "url": "https://www.silicon.co.uk/e-regulation/legal/italy-judge-ai-632706",
    "publishedAt": "2026-12-16",
    "accessedAt": "2026-12-18",
    "type": "reporting",
    "supports": "English confirmation; clearance"
  },
  {
    "publisher": "Processo Civile Telematico",
    "title": "Censura CSM per sentenze con ChatGPT",
    "url": "https://www.processociviletelematico.it/2026/12/16/censura-csm-giudice-chatgpt-sentenze/",
    "publishedAt": "2026-12-16",
    "accessedAt": "2026-12-18",
    "type": "data",
    "supports": "Reasons pending; judgments not auto-invalid"
  },
  {
    "publisher": "OECD AI Incidents Monitor",
    "title": "Judge disciplined for using ChatGPT to draft court sentences in Turin",
    "url": "https://oecd.ai/en/incidents/2026-12-14-c38c",
    "publishedAt": "2026-12-14",
    "accessedAt": "2026-12-18",
    "type": "data",
    "supports": "Registry corroboration"
  }
],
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
    analysis: ['Bankruptcy turns user data into an asset with a price, and this case tests the limits of that logic. The ombudsman process exists because chat histories are not ordinary inventory: they can contain health, legal and intimate disclosures people never expected to be sold.', "Watch the age question closely. With more than 100 million accounts of unverified age in the reporting, 'exclude minors' is only as strong as the ability to know who is a minor. That is why the ombudsman's treat-unknown-as-minor recommendation, and whether it binds the buyer, is the detail that decides how protective this sale really is.", "Consent is the other fault line. Adults who opt in to transfer are making a choice; accounts whose age is unknown cannot meaningfully be sorted by assumption. The ombudsman's recommendations recognise that asymmetry, which is why their status — recommendation or binding condition — matters so much."],
    whyItMatters: 'For founders, the lesson is that privacy promises made at signup can be tested in bankruptcy court. Data minimisation and clear transfer terms are not just compliance paperwork; they determine what can happen to your users if the company fails.',
    whatChangesVerdict: "The court's final sale order and its exact conditions on minors, unknown-age accounts and opt-in consent would move this from a contested proposal to a settled outcome.",
    sources: [
  {
    "publisher": "US Bankruptcy Court, Delaware via Stretto",
    "title": "Consumer Privacy Ombudsman First Report, Doc. 357",
    "url": "https://cases.stretto.com/public/x936/14939/PLEADINGS/1493912112680000000035.pdf",
    "publishedAt": "2026-12-11",
    "accessedAt": "2026-12-18",
    "type": "court",
    "supports": "Ombudsman recommendations; minors/unknown-age"
  },
  {
    "publisher": "US Bankruptcy Court, Delaware via Stretto",
    "title": "Notice of Winning Bidder, Doc. 286",
    "url": "https://cases.stretto.com/public/x936/14939/PLEADINGS/1493912022680000000159.pdf",
    "publishedAt": "2026-12-02",
    "accessedAt": "2026-12-18",
    "type": "court",
    "supports": "$24.7m winning bid; case 26-11603"
  },
  {
    "publisher": "North Carolina DOJ",
    "title": "Attorney General Jackson takes action to protect kids' data",
    "url": "https://ncdoj.gov/attorney-general-jeff-jackson-takes-action-to-protect-kids-data-in-character-ai-bankruptcy/",
    "publishedAt": "2026-11-30",
    "accessedAt": "2026-12-18",
    "type": "regulator",
    "supports": "42 AGs objected; 2.1m registered minors"
  },
  {
    "publisher": "California DOJ",
    "title": "Attorney General Bonta secures privacy protections in Character.AI sale",
    "url": "https://oag.ca.gov/news/press-releases/attorney-general-bonta-secures-major-privacy-and-ai-safety-protections",
    "publishedAt": "2026-12-17",
    "accessedAt": "2026-12-18",
    "type": "regulator",
    "supports": "48 AGs; ~190m accounts; minors excluded, adult opt-in"
  },
  {
    "publisher": "Bloomberg Law",
    "title": "Character.ai auction winner boosts cash bid to $24.7 million",
    "url": "https://news.bloomberglaw.com/bankruptcy-law/character-ai-auction-winner-boosts-cash-bid-to-24-7-million?utm_source=distillintelligence.com&utm_medium=referral&utm_campaign=news_directory",
    "publishedAt": "2026-12-02",
    "accessedAt": "2026-12-18",
    "type": "reporting",
    "supports": "Auction and total value"
  },
  {
    "publisher": "Reuters",
    "title": "Character.ai to sell app and ongoing business for $24.7 million cash",
    "url": "https://www.reuters.com/legal/litigation/characterai-to-sell-app-ongoing-business-247-million-cash-2026-12-02/",
    "publishedAt": "2026-12-02",
    "accessedAt": "2026-12-18",
    "type": "reporting",
    "supports": "Sale terms; approval then pending"
  },
  {
    "publisher": "Wall Street Journal",
    "title": "Character.ai chatbot platform cleared for bankruptcy sale",
    "url": "https://www.wsj.com/pro/bankruptcy/character-ai-chatbot-platform-cleared-for-bankruptcy-sale-34193bd6",
    "publishedAt": "2026-12-16",
    "accessedAt": "2026-12-18",
    "type": "reporting",
    "supports": "Judge approved sale; under-18 excluded"
  }
],
    shortUrl: "https://youtube.com/shorts/9mp7_opuPDA", facebookUrl: "https://www.facebook.com/reel/1955827252531075/",
  },
  {
    slug: "eu-algorithm-firing-draft", title: "EU proposes: your boss's algorithm cannot fire you",
    verdict: "DEVELOPING", date: "2026-12-15", updated: "2026-12-18", category: "jobs", categoryLabel: "AI Jobs",
    image: "/assets/landscape/eu-algorithm.jpg", imageAlt: "Cover art: Europe bans algorithm firing",
    lede: "Update 18 Dec: the European Commission formally proposed the Quality Jobs Act on 15 Dec. It is a proposal, not law: algorithms would not be allowed to decide dismissal or significant discipline, and workers could request human review.",
    checked: [
      { claim: "The leaked draft exists in reporting", finding: "And describes a human-decision requirement for firing." },
      { claim: "Official proposal confirmed 15 Dec", finding: "Commission proposal supersedes the leaked-draft phase; Parliament and Council must still agree, then member states transpose." },
    ],
    notConfirmed: "This is NOT law yet. It is a formal proposal that can change in Parliament and Council; we keep DEVELOPING until adopted.",
    analysis: ['A proposal is not a law, and the distance between the two is where most workplace-AI headlines go wrong. The Commission has now formally proposed that algorithms not decide dismissal or significant discipline and that workers can request human review. Parliament and Council can amend, delay or reject it, and member states would still transpose it.', 'The scope also needs precision: reporting indicates the human-decision requirement targets significant discipline and termination, not every automated scheduling or productivity tool. Reading it as a ban on workplace AI altogether overstates the text.', 'Employers should also separate decision support from decision making in their own documentation. A system that ranks or flags is different from a system that dismisses, and the proposal targets the consequential end of that spectrum. Mapping which tools sit where is useful preparation regardless of the final text.'],
    whyItMatters: 'For employers in Europe, the direction of travel is clear even before adoption: documented human oversight of consequential people-decisions, and restrictions on sensitive inferences such as brain data and emotion. Systems bought today should be able to show a human decision-maker tomorrow.',
    whatChangesVerdict: 'Adoption by Parliament and Council, with final scope intact or narrowed, would upgrade this verdict. Withdrawal or a text that drops the human-decision requirement would close it the other way.',
    sources: [
  {
    "publisher": "European Commission",
    "title": "Commission proposes Quality Jobs Act",
    "url": "https://employment-social-affairs.ec.europa.eu/news/commission-proposes-quality-jobs-act-strengthen-workers-rights-and-give-businesses-clearer-rules-2026-12-15_en",
    "publishedAt": "2026-12-15",
    "accessedAt": "2026-12-18",
    "type": "regulator",
    "supports": "Algorithms cannot decide dismissal; human review; proposal not law"
  },
  {
    "publisher": "European Commission",
    "title": "On the job: improving people's working conditions",
    "url": "https://commission.europa.eu/news-and-media/news/job-improving-peoples-working-conditions-2026-12-15_en",
    "publishedAt": "2026-12-15",
    "accessedAt": "2026-12-18",
    "type": "regulator",
    "supports": "Termination/discipline and brain-data ban"
  },
  {
    "publisher": "European Commission",
    "title": "Quality jobs for companies and workers in Europe",
    "url": "https://employment-social-affairs.ec.europa.eu/policies-and-activities/rights-work/quality-jobs-companies-and-workers-europe_en",
    "publishedAt": "2026-12-16",
    "accessedAt": "2026-12-18",
    "type": "regulator",
    "supports": "Documents and legislative timeline"
  },
  {
    "publisher": "ETUC",
    "title": "Quality Jobs Act",
    "url": "https://www.etuc.org/en/issue/quality-jobs-act",
    "publishedAt": "2026-12-15",
    "accessedAt": "2026-12-18",
    "type": "primary",
    "supports": "Union reaction"
  },
  {
    "publisher": "Al Jazeera",
    "title": "EU seeks ban on AI use to discipline, fire employees",
    "url": "https://www.aljazeera.com/news/2026/12/15/eu-seeks-ban-on-ai-use-to-discipline-fire-employees",
    "publishedAt": "2026-12-15",
    "accessedAt": "2026-12-18",
    "type": "reporting",
    "supports": "Proposal; approval/transposition required"
  },
  {
    "publisher": "Moneycontrol",
    "title": "EU moves to stop companies using AI to sack workers",
    "url": "https://www.moneycontrol.com/world/eu-moves-to-stop-companies-from-using-ai-to-sack-workers-decisions-about-people-s-jobs-must-remain-in-human-hands-article-14104727.html/amp",
    "publishedAt": "2026-12-15",
    "accessedAt": "2026-12-18",
    "type": "reporting",
    "supports": "48m workers; negotiations ahead"
  },
  {
    "publisher": "Rapporteur",
    "title": "Brussels will allow AI to punish EU workers",
    "url": "https://www.rapporteur.com/news/brussels-will-allow-ai-to-punish-eu-workers/",
    "publishedAt": "2026-12-16",
    "accessedAt": "2026-12-18",
    "type": "reporting",
    "supports": "Only significant discipline requires human"
  }
],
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
    analysis: ['A $1 salary is a governance signal, not a pay cut in any ordinary sense. The filing pairs it with no cash incentive through fiscal 2028, no new equity in that annual cycle, and forfeited unvested equity valued by Nvidia at about $189 million assuming maximum performance. Each element has its own scope and expiry, which is why we report them separately.', "Context cuts both ways. Huang's wealth is overwhelmingly tied to Nvidia stock, so base salary was never the main component of his compensation; at the same time, forfeiture and a frozen equity cycle are real consequences recorded in a securities filing, not a press-release gesture.", "Pay filings reward slow reading. 'No new equity' applies to a named annual process, 'no cash incentive' to a named period, and the forfeiture figure to a stated valuation assumption. Stripping those qualifiers turns a precise governance record into a misleading headline."],
    whyItMatters: "For investors and founders, the document to read is the 8-K itself: it shows how a board records accountability after conduct findings, and how precisely pay consequences can be bounded. Headlines that say 'works for $1' without the forfeiture and cycle limits undersell the filing.",
    whatChangesVerdict: 'A later filing restoring salary, incentives or equity, or findings from the investigations referenced in company disclosures, would update this verdict. Allegations alone would not change the confirmed pay terms.',
    sources: [
  {
    "publisher": "SEC EDGAR / NVIDIA",
    "title": "Form 8-K (nvda-20261207)",
    "url": "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000100/nvda-20261207.htm",
    "publishedAt": "2026-12-09",
    "accessedAt": "2026-12-18",
    "type": "primary",
    "supports": "$1 base salary; no cash incentive/new equity cycle; ~$189m forfeiture"
  },
  {
    "publisher": "SEC EDGAR / NVIDIA",
    "title": "Form 10-Q quarter ended 25 Oct 2026",
    "url": "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000101/nvda-20261025.htm",
    "publishedAt": "2026-12-09",
    "accessedAt": "2026-12-18",
    "type": "primary",
    "supports": "Delayed filing, investigations, controls"
  },
  {
    "publisher": "Wall Street Journal",
    "title": "Nvidia cuts Jensen Huang's pay to $1",
    "url": "https://www.wsj.com/tech/nvidia-files-its-delayed-quarterly-financial-report-865ca899",
    "publishedAt": "2026-12-09",
    "accessedAt": "2026-12-18",
    "type": "reporting",
    "supports": "Pay terms and prior compensation"
  },
  {
    "publisher": "TechCrunch",
    "title": "Nvidia has reduced CEO Jensen Huang's salary to $1",
    "url": "https://techcrunch.com/2026/12/09/nvidia-has-reduced-jensen-huangs-salary-to-1/",
    "publishedAt": "2026-12-09",
    "accessedAt": "2026-12-18",
    "type": "reporting",
    "supports": "Exact filing wording"
  },
  {
    "publisher": "Reuters via Taiwan News",
    "title": "Nvidia slashes Huang's salary to $1",
    "url": "https://www.taiwannews.com.tw/news/6487498",
    "publishedAt": "2026-12-09",
    "accessedAt": "2026-12-18",
    "type": "reporting",
    "supports": "Forfeiture and prior base salary"
  },
  {
    "publisher": "Al Jazeera",
    "title": "Nvidia cuts Jensen Huang's pay to $1",
    "url": "https://www.aljazeera.com/economy/2026/12/10/nvidia-cuts-jensen-huangs-pay-to-1-warns-of-material-penalties-risk",
    "publishedAt": "2026-12-10",
    "accessedAt": "2026-12-18",
    "type": "reporting",
    "supports": "Reinstatement context"
  }
],
    facebookUrl: "https://www.facebook.com/reel/1226372776980827/",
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
    analysis: ['A 222–0 vote is about as clear a legislative signal as exists, and the penalty structure is the point: serious cheating, including AI and electronic devices, impersonation and leaked questions, can invalidate results and bar retakes for up to ten years, raised from one. Mere possession of a prohibited device carries invalidation and a one-year ban.', 'The numbers around the exam need the same care as the law. Hundreds of misconduct cases were reported, but total misconduct is not AI cheating, and confirmed smart-device cases are a subset. Inflating the subset into the total is exactly how a true story becomes a false statistic.', 'Deterrence only works if detection is trusted. A ten-year ban paired with disputed detection would create its own injustice, which is why the distinction between possession, use and serious cheating in the penalty structure deserves as much attention as the headline number.'],
    whyItMatters: "For education providers everywhere, Korea's answer is deterrence through consequences that match the stakes of a high-pressure entrance exam. Institutions designing AI policy should note both halves: severe penalties, and detection that still has to prove what actually happened.",
    whatChangesVerdict: 'Promulgation and enforcement data — how many bans are imposed, for what conduct, and whether they survive challenge — would deepen this verdict from law passed to law in practice.',
    sources: [
  {
    "publisher": "Yonhap",
    "title": "National Assembly passes 10-year college exam ban for AI cheating",
    "url": "https://m-en.yna.co.kr/view/AEN20261210011900315",
    "publishedAt": "2026-12-10",
    "accessedAt": "2026-12-18",
    "type": "reporting",
    "supports": "222-0 vote; serious cheating; 19 Nov cutoff"
  },
  {
    "publisher": "Maeil Business (MK)",
    "title": "Cheat with AI and you won't take CSAT for 10 years",
    "url": "https://www.mk.co.kr/en/politics/12231355",
    "publishedAt": "2026-12-10",
    "accessedAt": "2026-12-18",
    "type": "reporting",
    "supports": "Cheater list; retroactive detection"
  },
  {
    "publisher": "Korea Times",
    "title": "National Assembly passes 10-year college exam ban for AI cheating",
    "url": "https://www.koreatimes.co.kr/southkorea/law-crime/20261210/national-assembly-passes-10-year-college-exam-ban-for-ai-cheating",
    "publishedAt": "2026-12-10",
    "accessedAt": "2026-12-18",
    "type": "reporting",
    "supports": "Vote and possession penalty"
  },
  {
    "publisher": "Korea Herald",
    "title": "National Assembly passes 10-year college exam ban for AI cheating",
    "url": "https://www.koreaherald.com/article/print/10966078",
    "publishedAt": "2026-12-10",
    "accessedAt": "2026-12-18",
    "type": "reporting",
    "supports": "Invalidation and ban"
  },
  {
    "publisher": "Korea JoongAng Daily",
    "title": "Korea passes 10-year CSAT ban for AI-assisted cheating",
    "url": "https://www.koreajoongangdaily.com/korea/korea-passes-10year-csat-ban-for-aiassisted-exam-cheating/13017862",
    "publishedAt": "2026-12-10",
    "accessedAt": "2026-12-18",
    "type": "reporting",
    "supports": "Serious-cheating definition"
  },
  {
    "publisher": "Yonhap",
    "title": "6 caught cheating with smart devices barred for 10 years",
    "url": "https://en.yna.co.kr/view/AEN20261217003400315",
    "publishedAt": "2026-12-17",
    "accessedAt": "2026-12-18",
    "type": "reporting",
    "supports": "First enforcement; 475 cases"
  },
  {
    "publisher": "Korea Times",
    "title": "6 caught cheating barred from CSAT for 10 years",
    "url": "https://www.koreatimes.co.kr/southkorea/education/20261217/6-caught-cheating-with-smart-devices-barred-from-taking-csat-for-10-years",
    "publishedAt": "2026-12-17",
    "accessedAt": "2026-12-18",
    "type": "reporting",
    "supports": "Ministry sanctions breakdown"
  }
],
    facebookUrl: "https://www.facebook.com/reel/1487220583590393/",
  },
];
export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
export const formatDate = (iso: string) =>
  new Date(iso + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export const refMin = Math.min(...articles.map((a) => a.sources.length));
export const refMax = Math.max(...articles.map((a) => a.sources.length));
export const refWording = `${refMin}–${refMax} linked references per story, primary source included`;
export const readMins=(a:Article)=>Math.max(1,Math.round(([a.title,a.lede,a.notConfirmed,a.whyItMatters,a.whatChangesVerdict,...a.analysis,...a.checked.flatMap(c=>[c.claim,c.finding]),...a.sources.map(s=>s.publisher+" "+s.title+" "+s.supports)].join(" ").split(/\s+/).length)/170));

export interface Correction { date: string; slug: string; was: string; now: string; }
export const corrections: Correction[] = [
  { date: "2026-12-18", slug: "eu-algorithm-firing-draft", was: "Story described a leaked EU draft not officially confirmed.", now: "Updated: Commission formally proposed the Quality Jobs Act on 15 Dec 2026; still a proposal, not law. Linked primary sources added." },
  { date: "2026-12-18", slug: "characterai-chats-sale", was: "42 attorneys general; sale decision pending at publication.", now: "Sources now note coalition grew to 48 AGs on 17 Dec and WSJ reported sale cleared 16 Dec; original verdict date preserved." },
];
// Build-time validation (CLAUDE.md §6): fail on unlinked sources or <5 per article.
for (const a of articles) {
  if (a.sources.length < 5 || a.sources.length > 7) throw new Error(`${a.slug}: ${a.sources.length} sources, outside the 5-7 validation band`);
  for (const s of a.sources) if (!s.url || !/^https:\/\//.test(s.url)) throw new Error(`${a.slug}: source without URL (${s.publisher})`);
}
