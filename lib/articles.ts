export type Verdict = "CONFIRMED" | "DEVELOPING";
export interface Source { publisher: string; title: string; url: string; publishedAt?: string; accessedAt: string;
  type: "primary" | "court" | "regulator" | "company" | "reporting" | "data"; supports: string; }
export interface ArticlePhoto { src: string; alt: string; caption: string; credit: string; }
export interface Article {
  slug: string; title: string; verdict: Verdict; date: string; category: string;
  categoryLabel: string; image: string; imageAlt: string; lede: string;
  checked: { claim: string; finding: string }[]; notConfirmed: string;
  analysis: string[]; whyItMatters: string; whatChangesVerdict: string;
  sources: Source[]; shortUrl?: string; facebookUrl?: string;
  views?: number; updated: string; publishedAt?: string; updatedAt?: string;
  headline?: string; description?: string; verdictLabel?: string; cover?: string;
  keyFacts?: string[]; faqs?: { q: string; a: string }[];
  bodySections?: { heading: string; paragraphs: string[]; bullets?: string[]; after?: string[] }[];
  photos?: ArticlePhoto[];
}
export const categories = [
  { slug: "lawsuits", label: "AI Lawsuits" }, { slug: "regulation", label: "AI Regulation" },
  { slug: "jobs", label: "AI Jobs" }, { slug: "cheating", label: "AI Cheating" }, { slug: "safety", label: "AI Safety" },
];
export const articles: Article[] = [
  {
    "slug": "meta-whatsapp-rival-ai-cma-order",
    "title": "Meta ordered to keep rival AI on WhatsApp — no finding yet",
    "headline": "Britain Orders Meta to Keep Rival AI Agents on WhatsApp — or Risk 5% of Global Sales",
    "description": "UK CMA interim order, 14 Dec 2026: Meta must let rival AI assistants message UK WhatsApp users on pre-probe terms. No law-breaking finding; 5% is a penalty ceiling, not a fine.",
    "verdict": "CONFIRMED",
    "verdictLabel": "CONFIRMED interim order — NO law-breaking finding",
    "date": "2026-12-19",
    "updated": "2026-12-19",
    "category": "regulation",
    "categoryLabel": "AI Regulation",
    "image": "/assets/landscape/meta-whatsapp-cma.jpg",
    "cover": "/assets/meta-whatsapp-cma-cover.jpg",
    "imageAlt": "Cover art: Meta must keep rival AI on WhatsApp, interim order, no finding yet",
    "lede": "Britain's Competition and Markets Authority (CMA) imposed interim measures on Meta on 14 December 2026, ordering it to keep rival general-purpose AI assistants and agents operating on WhatsApp for UK users while the regulator investigates whether Meta has broken competition law. The order is confirmed. A law-breaking finding is not: the CMA says the measures protect competition during the investigation and do not prejudge its outcome.",
    "keyFacts": [
      "Interim directions made 17:30 GMT, 14 December 2026, in CMA case 51816, under section 35 of the Competition Act 1998; in force immediately.",
      "Investigation opened 9 December 2026 under Chapter II of the Competition Act 1998 (abuse of a dominant position).",
      "Meta must let third-party general-purpose AI assistants and agents message users with UK (+44) numbers on terms, including fees, no less favourable than other WhatsApp Business Platform businesses had on 8 December 2026.",
      "Meta must amend its WhatsApp Business Platform terms within five working days, must not enforce the AI-provider restriction against UK messages meanwhile, and must report compliance in writing within 15 working days.",
      "Agents forced to announce discontinuation may send a further message saying their UK service is restored; punitive or retaliatory circumvention is barred.",
      "Penalty ceiling for non-compliance without reasonable excuse: up to 5% of worldwide turnover, plus daily penalties of up to 5% of daily worldwide turnover. No penalty has been imposed.",
      "Meta launched its Muse agent in the UK on 23 November 2026 with prominent WhatsApp access, the CMA says. Meta says there is no reason for the CMA to intervene."
    ],
    "bodySections": [
      {
        "heading": "What happened?",
        "paragraphs": [
          "On 9 December 2026 the CMA opened a Chapter II investigation into whether Meta is abusing a dominant position by preventing third-party AI assistants and agents from engaging with users through WhatsApp, while making its own Muse agent readily accessible and prominently placed. The CMA said Meta launched Muse in the UK on 23 November 2026, incorporating prominent and direct access to millions of WhatsApp users, while taking steps to reverse and prohibit access for a number of competing agents. That dominance-and-abuse concern is the allegation under investigation, not a finding.",
          "Five days later, at 17:30 GMT on 14 December 2026, the CMA imposed binding interim measures in case 51816. Chief executive Sarah Cardell said the regulator had \"acted swiftly given Meta's imminent threat to remove rival AI agents from WhatsApp\" and was stepping in to prevent rivals being shut out while the investigation continues. TechCrunch reported that personal AI assistant Instinct had told users its agent had to stop serving them on WhatsApp after 14 December — the kind of removal the order is meant to hold off for UK numbers."
        ]
      },
      {
        "heading": "What the order actually requires",
        "paragraphs": [
          "The directions require Meta to permit third-party general-purpose AI assistants and agents to deliver messages to users with UK (+44) telephone numbers on terms and conditions, including fees and charges, no less favourable than those applicable to other businesses using the WhatsApp Business Platform on 8 December 2026 — the day before the CMA notified Meta of the investigation. Within five working days Meta must vary its WhatsApp Business Platform terms to permit those messages; the directions note Meta may comply by adding the UK to the countries excluded from the AI Providers clause (paragraph 4.7). Until the terms change, Meta must not apply or enforce that restriction against UK-number messages.",
          "Agents that had to notify users their WhatsApp service was being discontinued must be allowed to send a further message saying the service is restored in the UK. Meta must not circumvent the directions, including through punitive or retaliatory measures, and must notify the CMA in writing of its compliance measures within 15 working days. The directions stay in force until replaced, varied, superseded or withdrawn — or for three years from 14 December 2026 if none of that happens first."
        ]
      },
      {
        "heading": "The 5% figure, and Meta's response",
        "paragraphs": [
          "The 5% in the headline is a ceiling, not a fine. Under sections 35A and 35B of the Competition Act 1998, failure without reasonable excuse to comply with interim measures directions can bring a fixed penalty of up to 5% of worldwide turnover, daily penalties of up to 5% of daily worldwide turnover, or both. No such penalty has been imposed in this case, and the CMA states plainly that no assumption should be made at this stage about whether competition law has been broken.",
          "Meta disputes the intervention. A spokesperson told reporters there is \"no reason for the CMA to intervene in the WhatsApp Business API,\" arguing that many AI options are available through app stores, operating systems, devices, websites and industry partnerships, and that the CMA's logic \"incorrectly assumes the WhatsApp Business API is a key distribution channel for these chatbots.\" Meta also says its policy applies to all AI assistants and that Muse itself does not use the WhatsApp Business API to serve customers. That is the company's position, attributed here as such; the investigation will test it against the CMA's concern."
        ]
      }
    ],
    "checked": [
      {
        "claim": "CMA imposed interim measures on Meta, 14 Dec 2026, case 51816",
        "finding": "CONFIRMED — CMA case page, press release and signed directions, 17:30 GMT 14 Dec 2026 (primary)."
      },
      {
        "claim": "Investigation opened 9 Dec 2026 under Chapter II, Competition Act 1998",
        "finding": "CONFIRMED — CMA case page and 9 Dec launch release (primary)."
      },
      {
        "claim": "Rivals must be allowed to message UK (+44) users on terms/fees no less favourable than other WhatsApp Business Platform businesses had on 8 Dec 2026",
        "finding": "CONFIRMED — Directions paragraph 2 (primary)."
      },
      {
        "claim": "Amend terms within five working days; do not enforce AI-provider restriction meanwhile",
        "finding": "CONFIRMED — Directions paragraphs 3–4 (primary)."
      },
      {
        "claim": "Restoration notices allowed; no circumvention or retaliation; compliance report within 15 working days",
        "finding": "CONFIRMED — Directions paragraphs 5–7 (primary)."
      },
      {
        "claim": "Up to 5% of worldwide turnover at risk",
        "finding": "CONFIRMED as penalty ceiling for non-compliance without reasonable excuse, plus daily penalties. No penalty imposed — CMA press release notes to editors."
      },
      {
        "claim": "Muse launched in the UK 23 Nov 2026 with prominent WhatsApp access while rivals faced removal",
        "finding": "CONFIRMED as CMA's stated basis for concern — 9 Dec launch release (primary). Whether that amounts to abuse is under investigation."
      },
      {
        "claim": "Meta says there is no reason for the CMA to intervene; many AI options exist outside WhatsApp",
        "finding": "CONFIRMED as Meta's stated position — Reuters and AFP reporting of Meta spokesperson, 14–15 Dec 2026."
      },
      {
        "claim": "Order can run up to three years unless varied or withdrawn",
        "finding": "CONFIRMED — Directions paragraph 10 (primary)."
      },
      {
        "claim": "Meta has been found to have broken competition law",
        "finding": "NOT TRUE — Interim measures only; CMA says they do not prejudge the investigation outcome."
      }
    ],
    "notConfirmed": "There is no finding that Meta holds a dominant position or has abused one, and no penalty has been imposed. The CMA has not published a final decision date. Whether Meta amends its terms by adding the UK to the excluded countries, how fully rival services are restored in practice, and whether the WhatsApp Business API is a key distribution channel — the point Meta disputes — all remain to be established.",
    "analysis": [
      "This is a freeze, not a verdict. The CMA moved five days after opening its investigation because, on its account, rival agents faced imminent removal at the moment the market is forming; the order restores the pre-investigation status quo for UK numbers while evidence is gathered. Reading it as a ruling that Meta broke the law would overstate the document: the directions and both CMA releases say the opposite.",
      "The scope is narrow and precise. It covers messages from third-party general-purpose AI assistants and agents to UK (+44) numbers through the WhatsApp Business Platform, priced against the 8 December baseline. It does not guarantee rivals every WhatsApp feature, and it does not decide Meta's wider policy outside the UK. Meta's counter-argument — that users can reach AI assistants through app stores, devices and websites — goes to whether WhatsApp access matters enough to protect, which is exactly what the investigation must now assess."
    ],
    "whyItMatters": "WhatsApp is where hundreds of millions of people already message, so whether rival AI agents can live inside it — or only Meta's Muse — shapes who gets distribution in the agent market. The UK order keeps that door open for UK users during the probe, with a 5%-of-global-turnover ceiling behind it. For AI builders, it is a live test of whether platform owners may reserve their messaging surface for their own agent; for users, it decides whose AI they can choose inside the app they already use.",
    "whatChangesVerdict": "Watch three things. First, Meta's terms amendment within five working days and its written compliance report within 15 working days. Second, whether rival agents actually restore UK service and on what fees. Third, the investigation itself: a finding on dominance and abuse, or a closure with no infringement, would replace this interim verdict. Until then the accurate label stands: confirmed interim order, no law-breaking finding.",
    "faqs": [
      {
        "q": "Did the UK find that Meta broke the law?",
        "a": "No. The CMA imposed interim measures on 14 December 2026 while it investigates. It says the measures do not prejudge the outcome and no assumption should be made about whether competition law has been broken."
      },
      {
        "q": "What must Meta do now?",
        "a": "Let third-party general-purpose AI assistants and agents message users with UK (+44) numbers on terms, including fees, no less favourable than other WhatsApp Business Platform businesses had on 8 December 2026; amend its terms within five working days; not enforce the AI-provider restriction against UK messages meanwhile; allow restoration notices; and report compliance in writing within 15 working days."
      },
      {
        "q": "Is Meta facing a 5% fine?",
        "a": "Not imposed. Five percent of worldwide turnover is the statutory ceiling for a fixed penalty if Meta fails without reasonable excuse to comply with the interim directions, with daily penalties of up to 5% of daily worldwide turnover also possible."
      },
      {
        "q": "Why did the CMA act so fast?",
        "a": "It opened the investigation on 9 December 2026 and imposed measures five days later, saying Meta's imminent threat to remove rival agents risked shutting them out of WhatsApp at a critical moment, weeks after Muse launched in the UK on 23 November 2026 with prominent placement."
      },
      {
        "q": "What does Meta say?",
        "a": "Meta says there is no reason for the CMA to intervene in the WhatsApp Business API, that many AI options are available via app stores, operating systems, devices, websites and partnerships, and that the CMA wrongly assumes the Business API is a key distribution channel for chatbots."
      },
      {
        "q": "How long does the order last?",
        "a": "Until it is replaced, varied, superseded or withdrawn — or three years from 14 December 2026 if none of that happens first."
      }
    ],
    "sources": [
      {
        "publisher": "UK Competition and Markets Authority (CMA)",
        "title": "Suspected abuse of a dominant position by Meta in relation to its treatment of third-party AI assistants and agents on its WhatsApp platform in the UK",
        "url": "https://www.gov.uk/cma-cases/suspected-abuse-of-a-dominant-position-by-meta-in-relation-to-its-treatment-of-third-party-ai-assistants-and-agents-on-its-whatsapp-platform-in-the-uk",
        "publishedAt": "2026-12-14",
        "accessedAt": "2026-12-19",
        "type": "primary",
        "supports": "Case 51816 timeline; interim measures imposed 14 Dec; investigation opened 9 Dec; no prejudgment"
      },
      {
        "publisher": "UK Competition and Markets Authority (CMA)",
        "title": "Interim Directions made under Section 35 of the Competition Act 1998 — Case No. 51816",
        "url": "https://assets.publishing.service.gov.uk/media/6b202bde78006c37f8f0c960/directions_made_under_section_35_of_the_CA98.pdf",
        "publishedAt": "2026-12-14",
        "accessedAt": "2026-12-19",
        "type": "primary",
        "supports": "+44 scope; 8 Dec terms baseline; five/15-working-day duties; restoration; anti-retaliation; three-year duration; 17:30 GMT"
      },
      {
        "publisher": "UK Competition and Markets Authority (CMA)",
        "title": "CMA orders Meta to allow rival AI agents access to WhatsApp",
        "url": "https://www.gov.uk/government/news/cma-orders-meta-to-allow-rival-ai-agents-access-to-whatsapp",
        "publishedAt": "2026-12-14",
        "accessedAt": "2026-12-19",
        "type": "regulator",
        "supports": "Interim measures announcement; Cardell quote; 5% penalty ceiling; no assumption of law-breaking"
      },
      {
        "publisher": "UK Competition and Markets Authority (CMA)",
        "title": "CMA launches investigation into Meta preventing rival AI agents being used via WhatsApp",
        "url": "https://www.gov.uk/government/news/cma-launches-investigation-into-meta-preventing-rival-ai-agents-being-used-via-whatsapp",
        "publishedAt": "2026-12-09",
        "accessedAt": "2026-12-19",
        "type": "regulator",
        "supports": "Muse UK launch 23 Nov 2026 prominent on WhatsApp; dominance/abuse concern; Chapter II investigation"
      },
      {
        "publisher": "Reuters via Euronext",
        "title": "British competition watchdog orders Meta to allow rival AI agents to operate on WhatsApp",
        "url": "https://live.euronext.com/en/financial-news/british-competition-watchdog-orders-meta-allow-rival-ai-agents-operate-whatsapp",
        "publishedAt": "2026-12-15",
        "accessedAt": "2026-12-19",
        "type": "reporting",
        "supports": "Meta response: no reason to intervene; many AI options outside WhatsApp; penalty ceiling"
      },
      {
        "publisher": "TechCrunch",
        "title": "UK's CMA orders WhatsApp to allow other AI agents after it blocked Instinct",
        "url": "https://techcrunch.com/2026/12/15/uks-cma-orders-whatsapp-to-allow-other-ai-agents-after-it-blocked-instinct/",
        "publishedAt": "2026-12-15",
        "accessedAt": "2026-12-19",
        "type": "reporting",
        "supports": "Instinct cutoff after 14 Dec; Meta spokesperson quote; Muse vs Business API distinction"
      },
      {
        "publisher": "AFP via The Edge Malaysia",
        "title": "UK orders Meta to let rival AI agents on WhatsApp",
        "url": "https://ceomorningbrief.theedgemalaysia.com/article/2026/1269/World/27/829928",
        "publishedAt": "2026-12-15",
        "accessedAt": "2026-12-19",
        "type": "reporting",
        "supports": "Independent wire report of order; Meta contacted by AFP: no reason to intervene; up to 5% of global revenue"
      }
    ],
    "shortUrl": "https://www.youtube.com/shorts/ne30BMf8ECw",
    "facebookUrl": "https://www.facebook.com/reel/1046510641839831"
  },
  {
    "slug": "kaiser-nurses-strike-ai-december-21",
    "title": "25,000 Kaiser nurses strike over AI — Dec 21",
    "headline": "25,000 Kaiser Nurses to Strike Over AI on December 21 — Union Demands Written Limits, Kaiser Calls It Unnecessary",
    "description": "California nurses representing 25,000 RNs and nurse practitioners confirmed a 48-hour Kaiser strike from 21 Dec over AI protections. Kaiser disputes the union's unsafe-AI claim and says hospitals stay open.",
    "verdict": "CONFIRMED",
    "verdictLabel": "CONFIRMED strike — 'unsafe AI' is the union's allegation, Kaiser disputes it",
    "date": "2026-12-19",
    "updated": "2026-12-19",
    "category": "jobs",
    "categoryLabel": "AI Jobs",
    "image": "/assets/landscape/kaiser-nurses-strike.jpg",
    "cover": "/assets/kaiser-nurses-strike-cover.jpg",
    "imageAlt": "Cover art: 25,000 nurses strike over AI, December 21, 22 facilities, 48 hours",
    "lede": "About 25,000 registered nurses and nurse practitioners represented by the California Nurses Association will strike at 22 Kaiser Permanente facilities in California for 48 hours from 7 a.m. on 21 December 2026, their union confirmed on 18 December. The dispute is over written contract limits on artificial intelligence. The union calls Kaiser's AI use unsafe — that is its allegation. Kaiser disputes it, calls the strike unnecessary, and says its hospitals and medical offices will remain open.",
    "keyFacts": [
      "Strike: 7 a.m. Monday 21 December to 7 a.m. Wednesday 23 December 2026 — 48 hours, covering the 21 and 22 December strike days.",
      "Who: about 25,000 registered nurses and nurse practitioners represented by CNA/NNU at 22 Kaiser Permanente facilities in Northern and Central California and Los Angeles. That is the represented workforce; neither side has said how many will actually walk out.",
      "Union demands: written protections on AI, protection of nurse and patient data, limits on nurses' liability when AI harms patients, and — added in the 18 December confirmation — the ability to opt out of AI a nurse believes is unsafe.",
      "Kaiser's position: AI does not deliver nursing care or replace clinical judgment, those principles are already in the contract, its proposal adds explicit AI protections, and the strike is unnecessary and irresponsible during the holidays and peak respiratory virus season.",
      "Kaiser says hospitals and medical offices will remain open under contingency plans. A late deal could still call the strike off."
    ],
    "bodySections": [
      {
        "heading": "What happened?",
        "paragraphs": [
          "The California Nurses Association/National Nurses United (CNA/NNU) gave Kaiser Permanente formal notice on 11 December 2026 of a two-day strike, then confirmed on 18 December that it is going ahead: 7 a.m. on Monday 21 December to 7 a.m. on Wednesday 23 December, at 22 listed facilities from Antioch, Fremont and Fresno to Oakland, Sacramento, San Francisco, San Jose and Los Angeles. Becker's Hospital Review and the Victorville Daily Press independently carried the notice, dates and facility count.",
          "The union says nurses have been through dozens of negotiation sessions since July 2026 with little to no movement on its AI proposal. Its core demand is contract language that protects nurses and patient data, limits worker liability when AI harms patients, and — in the 18 December release — gives nurses the ability to opt out of using AI they believe to be unsafe. CNA president Michelle Gutierrez Vo, a Kaiser Fremont nurse, put it bluntly: 'We believe our patients should not be treated like guinea pigs and we want written protections against unsafe A.I. for ourselves and our patients.'"
        ]
      },
      {
        "heading": "Allegation versus Kaiser's answer",
        "paragraphs": [
          "Read the labels carefully. That the strike notice was given, confirmed, and covers these dates and facilities is confirmed by both sides' own statements. That Kaiser's AI is 'unsafe', 'unproven, untested, and unregulated' is the union's allegation — its releases name no specific AI product, and no regulator or court finding is cited. The union's claims that Kaiser spends hundreds of millions of dollars on AI products and made $35 billion in profits are likewise union claims, not figures we have verified.",
          "Kaiser answers in its own published statements of 14 and 15 December. It says it embraces responsible AI, that 'AI does not deliver nursing care or replace clinical judgment', and that those principles are already embedded in its contract with CNA — quoting contract language that new technologies shall not replace registered nurses, interfere with their clinical judgment, or require them to practise in a way that jeopardises their licence. Kaiser says its current proposal adds further protections and makes them explicitly apply to AI, that the two sides had reached 12 tentative agreements by 14 December, and that calling a strike during the holidays and peak respiratory virus season is 'irresponsible' and 'unnecessary'. Neither side has published the exact AI wording it is proposing, so the precise gap between the two positions cannot be checked from public documents."
        ]
      },
      {
        "heading": "What patients should expect",
        "paragraphs": [
          "Kaiser says it has robust contingency plans, that hospitals and medical offices will remain open, and that members can access care through kp.org and its mobile app around the clock. The union says it gave 10 days' advance notice precisely so alternative patient-care plans could be made. A settlement before 21 December could still call the strike off — Workers Rights News reported on 16 December that no deal had been announced and bargaining was continuing."
        ]
      }
    ],
    "checked": [
      {
        "claim": "Strike notice given 11 Dec, confirmed going ahead 18 Dec, 7 a.m. 21 Dec–7 a.m. 23 Dec 2026",
        "finding": "CONFIRMED — CNA/NNU releases of 11 and 18 Dec (primary); Kaiser statements respond to the same notice and dates."
      },
      {
        "claim": "About 25,000 RNs and nurse practitioners at 22 facilities in Northern/Central California and Los Angeles",
        "finding": "CONFIRMED as the represented workforce — CNA/NNU; carried independently by Becker's and Victorville Daily Press. Actual walkout numbers are not stated by either side."
      },
      {
        "claim": "Dozens of bargaining sessions since July 2026, little movement on AI",
        "finding": "CONFIRMED that sessions have run since July (both sides); 'little to no movement' is the union's characterisation."
      },
      {
        "claim": "Demands: data protection, liability limits, written AI safeguards, opt-out from AI believed unsafe",
        "finding": "CONFIRMED as the union's stated demands — CNA/NNU 11 Dec, opt-out added 18 Dec."
      },
      {
        "claim": "Patients 'should not be treated like guinea pigs' — Michelle Gutierrez Vo",
        "finding": "CONFIRMED quote — CNA/NNU releases."
      },
      {
        "claim": "Kaiser's AI is unsafe, unproven and unregulated",
        "finding": "ALLEGATION — the union's claim. No specific AI product is named and no regulator/court finding is cited; Kaiser disputes it."
      },
      {
        "claim": "Kaiser: AI does not deliver nursing care or replace clinical judgment; protections already in contract; proposal adds AI protections",
        "finding": "CONFIRMED as Kaiser's stated position — Kaiser statements 14–15 Dec, including quoted contract language."
      },
      {
        "claim": "12 tentative agreements by 14 Dec; strike 'unnecessary'/'irresponsible' in holidays and peak respiratory season",
        "finding": "CONFIRMED as Kaiser's stated position — Kaiser 14–15 Dec; Workers Rights News reported no settlement as of 16 Dec."
      },
      {
        "claim": "Hospitals and medical offices stay open under contingency plans",
        "finding": "CONFIRMED as Kaiser's stated plan — Kaiser 14 Dec statement."
      },
      {
        "claim": "Kaiser spends hundreds of millions on AI; $35B profits",
        "finding": "UNVERIFIED union claims — stated in CNA/NNU releases, not independently confirmed here."
      }
    ],
    "notConfirmed": "Whether Kaiser's AI tools are actually unsafe is not established: the union names no specific product and cites no regulator or court finding, and Kaiser disputes the claim. Neither side has published its exact proposed AI contract wording, how many of the 25,000 represented nurses will actually walk out, or whether a late deal will call the strike off. The union's spending and profit figures are its own claims.",
    "analysis": [
      "This is a confirmed strike over an unproven allegation, and both halves matter. The walkout itself — notice, dates, facilities, demands — is documented by the union and answered by Kaiser in its own statements. The reason given for it, unsafe AI at the bedside, is contested: nurses want data, liability and opt-out protections written into their contract, while Kaiser says clinical judgment is already protected and its offer goes further. What neither side has published is the actual contract language, which is where this dispute will really be settled."
    ],
    "whyItMatters": "Hospitals everywhere are putting AI into charting, triage and monitoring, and this is one of the largest workforces yet to make AI terms a strike issue. The questions are the ones every clinician now faces: whose data trains the tool, who is liable when it errs, and can a nurse refuse a tool she believes is unsafe? Whatever Kaiser and CNA finally sign will be read by health systems and unions well beyond California.",
    "whatChangesVerdict": "Three things. First, whether a deal before 7 a.m. on 21 December calls the strike off, or it runs the full 48 hours. Second, the final contract text — published AI language on data, liability and opt-outs would show who actually won the point. Third, any named AI product, regulator finding or documented patient harm, which would move 'unsafe AI' from allegation toward evidence. Until then the label stands: confirmed strike, disputed allegation.",
    "faqs": [
      {
        "q": "When is the Kaiser nurses strike?",
        "a": "From 7 a.m. on Monday 21 December to 7 a.m. on Wednesday 23 December 2026 — 48 hours covering the 21 and 22 December strike days — at 22 Kaiser Permanente facilities in Northern and Central California and Los Angeles, per the CNA/NNU confirmation of 18 December."
      },
      {
        "q": "Why are the nurses striking?",
        "a": "Their union says Kaiser has not agreed written contract protections on AI: protecting nurse and patient data, limiting nurses' liability when AI harms patients, and letting nurses opt out of AI they believe is unsafe. Kaiser disputes that its AI is unsafe and says protections already exist and its proposal adds more."
      },
      {
        "q": "Will Kaiser hospitals close?",
        "a": "Kaiser says no: hospitals and medical offices will remain open under contingency plans, with care available through kp.org and its mobile app. The union says it gave 10 days' notice so alternative care plans could be made."
      },
      {
        "q": "Is it proven that Kaiser's AI is unsafe?",
        "a": "No. 'Unsafe AI' is the union's allegation. Its releases name no specific AI product and cite no regulator or court finding, and Kaiser says AI does not deliver nursing care or replace clinical judgment. The strike is confirmed; the allegation is disputed."
      },
      {
        "q": "Could the strike still be called off?",
        "a": "Yes. Bargaining was continuing and no settlement had been announced as of the 18 December union confirmation; a late deal before 21 December could cancel or shorten the walkout."
      }
    ],
    "sources": [
      {
        "publisher": "California Nurses Association / National Nurses United",
        "title": "25,000 Kaiser Permanente nurses to strike Dec. 21 and Dec. 22 over unsafe A.I.",
        "url": "https://www.nationalnursesunited.org/press/kaiser-permanente-nurses-to-strike-dec-21-and-dec-22-over-unsafe-ai",
        "publishedAt": "2026-12-18",
        "accessedAt": "2026-12-19",
        "type": "primary",
        "supports": "Strike confirmation; 25,000 RNs/NPs, 22 facilities, dates; data, liability and opt-out demands; Gutierrez Vo quote"
      },
      {
        "publisher": "California Nurses Association / National Nurses United",
        "title": "Kaiser Permanente nurses give notice they plan to hold two-day strike over unsafe A.I.",
        "url": "https://www.nationalnursesunited.org/press/kaiser-permanente-nurses-give-notice-they-plan-to-hold-two-day-strike-over-unsafe-ai",
        "publishedAt": "2026-12-11",
        "accessedAt": "2026-12-19",
        "type": "primary",
        "supports": "Original 10-day strike notice; dozens of sessions since July 2026; facility list"
      },
      {
        "publisher": "Kaiser Permanente",
        "title": "Kaiser Permanente Statement on CNA Strike Notice in Northern California",
        "url": "https://about.kaiserpermanente.org/who-we-are/labor-relations/cna-bargaining/cna-bargaining-northern-california/kaiser-permanente-statement-on-cna-strike-notice-in-northern-cal",
        "publishedAt": "2026-12-14",
        "accessedAt": "2026-12-19",
        "type": "company",
        "supports": "Kaiser's answer: AI does not replace clinical judgment; strike unnecessary/irresponsible; hospitals stay open"
      },
      {
        "publisher": "Kaiser Permanente",
        "title": "Before you strike, know the facts about AI at Kaiser Permanente",
        "url": "https://about.kaiserpermanente.org/who-we-are/labor-relations/cna-bargaining/cna-bargaining-northern-california/bargaining-update-before-you-strike-know-the-facts-about-ai-at-kp",
        "publishedAt": "2026-12-15",
        "accessedAt": "2026-12-19",
        "type": "company",
        "supports": "Quoted existing contract protections; proposal adds explicit AI protections; 12 tentative agreements"
      },
      {
        "publisher": "Becker's Hospital Review",
        "title": "25,000 Kaiser nurses plan strike over AI",
        "url": "https://www.beckershospitalreview.com/hr/25000-kaiser-nurses-plan-strike-over-ai/",
        "publishedAt": "2026-12-14",
        "accessedAt": "2026-12-19",
        "type": "reporting",
        "supports": "Independent report of notice, dates, demands and Kaiser's response"
      },
      {
        "publisher": "Victorville Daily Press",
        "title": "Kaiser nurses protest AI, plan a two-day strike days before Christmas",
        "url": "https://www.vvdailypress.com/story/news/2026/12/15/25000-california-kaiser-nurses-plan-strike-ai-risks-nurse-patient-safety/93240894007/",
        "publishedAt": "2026-12-15",
        "accessedAt": "2026-12-19",
        "type": "reporting",
        "supports": "Independent report of 25,000 nurses, 22 facilities and strike window"
      },
      {
        "publisher": "Workers Rights News",
        "title": "25,000 Kaiser Permanente nurses in California set a two-day strike over AI starting Dec. 21",
        "url": "https://www.workersrights.news/kaiser-nurses-48-hour-ai-strike-dec-21/",
        "publishedAt": "2026-12-16",
        "accessedAt": "2026-12-19",
        "type": "reporting",
        "supports": "No settlement announced as of 16 Dec; 12th tentative agreement; bargaining continuing"
      }
    ],
    "facebookUrl": "https://www.facebook.com/reel/1234451782241764"
  },
  {
    "slug": "ai-bill-of-rights-framework",
    "title": "AI Bill of Rights: 10 demands, not law yet",
    "headline": "House Democrats Unveil a 10-Point AI Bill of Rights — Government Review Before Frontier Models Launch",
    "description": "House Democrats released a 10-point AI Bill of Rights framework on 16 Dec 2026: pre-launch government review, data-center vetoes, token fees. It is not law.",
    "verdict": "CONFIRMED",
    "verdictLabel": "CONFIRMED framework released — NOT law",
    "date": "2026-12-19",
    "updated": "2026-12-19",
    "category": "regulation",
    "categoryLabel": "AI Regulation",
    "image": "/assets/landscape/ai-bill-of-rights.jpg",
    "cover": "/assets/ai-bill-of-rights-cover.jpg",
    "imageAlt": "Cover art: AI Bill of Rights, 10 demands, framework not law",
    "lede": "House Democrats released a 10-point \"AI Bill of Rights\" framework on 16 December 2026, demanding mandatory government review before frontier AI models are deployed and an end to private-sector self-policing. It is a statement of principles, not bill text and not law. A House vote is promised as a nonbinding resolution early in the 120th Congress, which starts 3 January 2027.",
    "keyFacts": [
      "Released 16 December 2026 by Speaker-designate Hakeem Jeffries and the House Democratic Commission on AI and the Innovation Economy.",
      "Commission co-chairs: Ted Lieu, Josh Gottheimer and Valerie Foushee; ex officio members Zoe Lofgren and Frank Pallone.",
      "10 rights covering safety and shutdown powers, civil rights, data centers, jobs, children, privacy and deepfakes, education, sharing AI wealth, medical breakthroughs and smarter government.",
      "Mandatory time-bound government review before frontier models are deployed; no private-sector self-policing. No agency, timeline or threshold is named.",
      "Local communities would get an absolute right to reject or condition data centers; operators would cover energy and water costs, get no tax breaks, and non-disclosure agreements would be banned.",
      "Token fees on AI systems would fund lower payroll taxes, shore up Social Security and university compute. No rate is specified.",
      "Legal status: framework only. A nonbinding House resolution vote is promised early in the 120th Congress; legislation is to follow from 3 January 2027."
    ],
    "bodySections": [
      {
        "heading": "What happened?",
        "paragraphs": [
          "On 16 December 2026, Speaker-designate Hakeem Jeffries and the House Democratic Commission on AI and the Innovation Economy released an \"AI Bill of Rights\" — a 10-point framework setting out what House Democrats say Americans should be guaranteed as AI spreads. The framework document itself, published by the House Democratic Leader's office, and Jeffries' release are the primary sources; Nextgov/FCW, IAPP, Gizmodo, Forbes Middle East and the Times of India reported the release on 16–17 December 2026.",
          "The commission behind it is co-chaired by Ted Lieu, Josh Gottheimer and Valerie Foushee, with Zoe Lofgren and Frank Pallone as ex officio members. The 10 rights span safety and model shutdown powers, civil rights with a human final word, data-center protection for local communities, jobs and worker protections, child safety, privacy and deepfakes, education, sharing AI wealth, medical breakthroughs, and smarter government."
        ]
      },
      {
        "heading": "The hardest-edged demands",
        "paragraphs": [
          "Three proposals would change how AI companies operate if they ever became law. First, frontier models would face mandatory, time-bound government review before deployment — the framework explicitly rejects private-sector self-policing. It does not name the reviewing agency, the length of the review, or the threshold that makes a model \"frontier.\" Developers would also have to keep the ability to control, slow, pause or shut down dangerous models.",
          "Second, people would get notice when AI is used in decisions about jobs, housing, credit, education or healthcare, plus the right to request a human decision-maker. Third, local communities would hold an absolute right to reject or condition data centers, operators would cover energy and water costs, tax breaks would end, and non-disclosure agreements around projects would be banned.",
          "The framework also proposes banning character AI companions for minors, and charging token fees on AI systems to fund lower payroll taxes, shore up Social Security and pay for university compute. No fee rate is specified anywhere in the text we checked."
        ]
      },
      {
        "heading": "What it is not: law",
        "paragraphs": [
          "This is the line that matters most. The AI Bill of Rights is a framework — a statement of principles. It is not bill text, no bills accompanied the outline, and nothing in it binds any AI company today. Jeffries has promised a House vote as a nonbinding resolution early in the 120th Congress, which begins 3 January 2027, with legislation to follow from 3 January. A resolution states a position; it does not create enforceable rights.",
          "House Democrats characterise Republicans as having \"abdicated\" on AI. That is a party claim, attributed here as such, not a verified fact — and the primary sources we read contain no Republican response. Reporting that the commission held more than 100 meetings, including with Dario Amodei, Sam Altman and Mark Zuckerberg, rests on CNBC reporting via an anonymous lawmaker; we label it reported, not confirmed."
        ]
      }
    ],
    "checked": [
      {
        "claim": "10-point AI Bill of Rights framework released 16 Dec 2026 by Jeffries / House Democratic Commission on AI and the Innovation Economy",
        "finding": "CONFIRMED — Framework PDF and Jeffries release, 16 Dec 2026 (primary)."
      },
      {
        "claim": "Co-chairs Lieu, Gottheimer, Foushee; ex officio Lofgren, Pallone",
        "finding": "CONFIRMED — Primary sources."
      },
      {
        "claim": "Mandatory time-bound government review before frontier models deploy; no self-policing",
        "finding": "CONFIRMED as proposal in the framework text. No agency, timeline or threshold named."
      },
      {
        "claim": "Developers must keep ability to control, slow, pause or shut down dangerous models",
        "finding": "CONFIRMED as proposal — Framework text."
      },
      {
        "claim": "Notice plus right to request a human decision-maker for jobs, housing, credit, education, healthcare",
        "finding": "CONFIRMED as proposal — Framework text."
      },
      {
        "claim": "Communities can reject/condition data centers; operators cover energy/water; no tax breaks; ban NDAs",
        "finding": "CONFIRMED as proposal — Framework text."
      },
      {
        "claim": "Ban character AI companions for minors",
        "finding": "CONFIRMED as proposal — Framework text."
      },
      {
        "claim": "Token fees to fund lower payroll taxes, Social Security, university compute",
        "finding": "CONFIRMED as proposal — Framework text. No rate specified."
      },
      {
        "claim": "House vote as nonbinding resolution early in 120th Congress; legislation from 3 Jan 2027",
        "finding": "CONFIRMED as stated intent — Jeffries release."
      },
      {
        "claim": "It is law / bill text",
        "finding": "NOT TRUE — Framework of principles only; no bills accompanied the outline; resolution is nonbinding."
      }
    ],
    "notConfirmed": "Nothing here is law. The framework names no reviewing agency, review timeline or frontier-model threshold, and no token-fee rate. The claim that Republicans \"abdicated\" is a Democratic characterisation, and the 100+ meetings claim rests on anonymous-lawmaker reporting. No Republican response appears in the primary sources read.",
    "analysis": [
      "House Democrats released a 10-point AI Bill of Rights framework on 16 December 2026: mandatory government review before frontier models launch, a community veto over data centers, a human-overrule right on AI decisions, a ban on character AI companions for minors, and token fees funding Social Security. The release is confirmed by the framework document itself. Its legal force is zero today: it is principles, not bill text, with a nonbinding resolution vote promised early in the 120th Congress and legislation to follow from 3 January 2027."
    ],
    "whyItMatters": "This framework spells out what House Democrats want AI law to look like: pre-deployment government review instead of self-policing, local vetoes over the data centers AI runs on, and a tax-like token fee tying AI usage to Social Security. None of it binds anyone today. But frameworks like this set the terms of the legislative fight that starts when the 120th Congress convenes — and every AI company planning a frontier launch or a data-center build now knows the opening demand.",
    "whatChangesVerdict": "Watch January 2027. First, whether the promised nonbinding resolution actually reaches a House vote early in the 120th Congress. Second, whether bill text follows from 3 January — and whether it names the reviewing agency, the review clock, the frontier threshold and a token-fee rate, the four specifics this framework omits. Until bill text exists, describe this correctly: a confirmed framework, not law.",
    "faqs": [
      {
        "q": "Is the AI Bill of Rights law?",
        "a": "No. Released 16 December 2026, it is a 10-point framework of principles from House Democrats — not bill text, and no bills accompanied it. A nonbinding House resolution vote is promised early in the 120th Congress, with legislation to follow from 3 January 2027."
      },
      {
        "q": "What are the 10 rights?",
        "a": "Safety and shutdown powers, civil rights with a human final word, data-center protection, jobs and worker protections, child safety, privacy and deepfake protection, education, sharing AI wealth, medical breakthroughs, and smarter government."
      },
      {
        "q": "Would the government review AI models before launch?",
        "a": "That is the proposal: mandatory time-bound government review before frontier models are deployed, with no private-sector self-policing. The framework does not name the agency, the timeline, or what counts as a frontier model."
      },
      {
        "q": "Could towns really veto data centers?",
        "a": "Under the proposal, local communities would have an absolute right to reject or condition data centers, operators would cover energy and water costs, tax breaks would end, and NDAs would be banned. It is a proposal, not current law."
      },
      {
        "q": "What is the token fee?",
        "a": "A proposed fee on AI systems whose revenue would fund lower payroll taxes, shore up Social Security and pay for university compute. The framework specifies no rate."
      }
    ],
    "sources": [
      {
        "publisher": "House Democratic Leader",
        "title": "AI Bill of Rights: A Framework for the Future (framework PDF)",
        "url": "https://democraticleader.house.gov/sites/evo-subsites/democraticleader.house.gov/files/evo-media-document/ai-bill-of-rights-a-framework-for-the-future.pdf",
        "publishedAt": "2026-12-16",
        "accessedAt": "2026-12-19",
        "type": "primary",
        "supports": "The 10 rights; pre-deployment review; data-center, human-overrule, minors and token-fee proposals"
      },
      {
        "publisher": "Hakeem Jeffries (House)",
        "title": "Speaker-designate Jeffries, House Democratic Commission on AI and the Innovation Economy release AI Bill of Rights",
        "url": "https://jeffries.house.gov/2026/12/16/speaker-designate-jeffries-house-democratic-commission-on-ai-and-the-innovation-economy-release-ai-bill-of-rights/",
        "publishedAt": "2026-12-16",
        "accessedAt": "2026-12-19",
        "type": "primary",
        "supports": "Release; commission co-chairs; resolution vote and legislation from 3 Jan 2027"
      },
      {
        "publisher": "Nextgov/FCW",
        "title": "House Democrats release AI Bill of Rights ahead of next Congress",
        "url": "https://www.nextgov.com/artificial-intelligence/2026/12/house-democrats-release-ai-bill-rights-ahead-next-congress/417841/",
        "publishedAt": "2026-12-16",
        "accessedAt": "2026-12-19",
        "type": "reporting",
        "supports": "Release timing and framework contents"
      },
      {
        "publisher": "IAPP",
        "title": "US House Democrats unveil AI Bill of Rights for 120th Congress",
        "url": "https://iapp.org/news/a/us-house-democrats-unveil-ai-bill-of-rights-for-120th-congress",
        "publishedAt": "2026-12-17",
        "accessedAt": "2026-12-19",
        "type": "reporting",
        "supports": "Framework aimed at 120th Congress; privacy provisions"
      },
      {
        "publisher": "Gizmodo",
        "title": "House Democrats' AI Bill of Rights (Jeffries)",
        "url": "https://gizmodo.com/house-democrats-ai-bill-of-rights-jeffries-2000853786",
        "publishedAt": "2026-12-17",
        "accessedAt": "2026-12-19",
        "type": "reporting",
        "supports": "Independent report of the release and proposals"
      },
      {
        "publisher": "Forbes Middle East",
        "title": "Democrats release AI Bill of Rights opposing Trump's acceleration agenda",
        "url": "https://www.forbesmiddleeast.com/innovation/artificial-intelligence-machine-learning/democrats-release-ai-bill-of-rights-opposing-trumps-acceleration-agenda",
        "publishedAt": "2026-12-17",
        "accessedAt": "2026-12-19",
        "type": "reporting",
        "supports": "Political framing of the framework"
      },
      {
        "publisher": "Times of India",
        "title": "'People over machines': US Democrats propose 10-point AI Bill of Rights to secure jobs",
        "url": "https://timesofindia.indiatimes.com/world/us/people-over-machines-us-democrats-propose-10-point-ai-bill-of-rights-to-secure-jobs/articleshow/136806675.cms",
        "publishedAt": "2026-12-17",
        "accessedAt": "2026-12-19",
        "type": "reporting",
        "supports": "Jobs and worker-protection angle"
      }
    ],
    "facebookUrl": "https://www.facebook.com/reel/1157946593680277"
  },
  {
    "slug": "nvidia-chips-china-smuggling-lutnick",
    "publishedAt": "2026-12-18T16:12:00+05:00", "updatedAt": "2026-12-18T16:12:00+05:00",
    "title": "$1.2B Banned Nvidia Chips to China? Lutnick Grilled",
    "headline": "$1.2 Billion in Banned Nvidia Chips Allegedly Reached China — and Senators Want to Know Who Let It Happen",
    "description": "A June 2026 State Department cable alleges $1.2B in banned Nvidia chips reached China via Taiwan. Lutnick called it fake news. What is verified?",
    "verdict": "DEVELOPING",
    "verdictLabel": "REPORTED – DEVELOPING",
    "date": "2026-12-18",
    "updated": "2026-12-18",
    "category": "regulation",
    "categoryLabel": "AI Regulation",
    "image": "/assets/landscape/nvidia-chips.jpg",
    "cover": "/assets/nvidia-chips-china-cover.jpg",
    "imageAlt": "Cover art: $1.2B in banned Nvidia chips, reported and developing",
    "shortUrl": "https://youtube.com/shorts/frkZ0dYbiYo",
    "facebookUrl": "https://www.facebook.com/reel/1845799230062565/",
    "lede": "A June 2026 US State Department cable alleges an industrial-scale network moved at least $1.2 billion in restricted Nvidia chips to mainland China through Taiwan. Commerce Secretary Howard Lutnick told senators on 17 December 2026 that the reporting was \"fake news.\" No court has proven the $1.2 billion figure.",
    "keyFacts": [
      "Alleged amount: at least $1.2 billion in restricted chips and hardware over 18 months before June 2026.",
      "Alleged route: networks based in and around Taiwan, using shell companies and fraudulent documents.",
      "Chips named: Nvidia Blackwell Ultra, which has never been approved for export to China.",
      "Enforcement claim: the State Department narrowed a suspect list to 12 companies; sources familiar with the matter allege Commerce took no action on any of them.",
      "Official response: Howard Lutnick testified for more than three hours on 17 December 2026 and called the reporting \"fake news.\"",
      "Legal status: no court has proven the $1.2 billion figure."
    ],
    "bodySections": [
      {
        "heading": "What happened?",
        "paragraphs": [
          "CBS News reported on 16 December 2026 that a six-page US State Department cable, written by officials in Taiwan in June 2026, warned of a \"systemic, industrial-scale diversion network\" for advanced semiconductors. The cable itself is not public; its contents are known through CBS reporting, relayed by Reuters, Taiwan News and Anadolu Agency on 16–17 December 2026.",
          "According to that reporting, at least $1.2 billion in restricted chips and other hardware reached mainland China through networks in and around Taiwan during the 18 months before the cable. The shipments allegedly included Nvidia Blackwell Ultra chips. Blackwell-class hardware has never been approved for export to China under US export controls, which is why its alleged presence in the pipeline matters: this is not a grey-area licence dispute, it is an alleged diversion of hardware that was banned outright.",
          "The cable reportedly describes shell companies, layered intermediaries and fraudulent documents claiming the chips were destined for data centres that did not exist. That method — paperwork for fictional end users — is the standard anatomy of export-control evasion, and it is why enforcement usually depends on entity-listing the intermediaries rather than inspecting every shipment."
        ]
      },
      {
        "heading": "The enforcement allegation: 12 companies, no action",
        "paragraphs": [
          "The most politically explosive claim is not the smuggling itself but the alleged inaction. Reporting based on the cable and sources familiar with the matter says State Department officials whittled a longer suspect list down to 12 companies, and that the Commerce Department — which runs export controls through its Bureau of Industry and Security — took no action on any of the 12.",
          "That claim is an allegation from unnamed sources, not a documented finding. It is also the claim Lutnick's department most directly disputes. Readers should hold two separate questions apart: whether chips were diverted at scale, and whether Commerce knowingly sat on a suspect list. The first is alleged by a diplomatic cable; the second is alleged by sources familiar with internal deliberations. Neither has been tested in court."
        ]
      },
      {
        "heading": "What Lutnick told the Senate",
        "paragraphs": [
          "On 17 December 2026, Commerce Secretary Howard Lutnick testified for more than three hours before the Senate Banking Committee. Reuters, Al Jazeera, USA Today and CNN reported the hearing independently. Lutnick called the reporting \"fake news\" and told senators to \"stop quoting fake news.\" He said, \"I have never stopped any investigation,\" and blamed entity-list decisions on the trade team led by Treasury Secretary Scott Bessent and US Trade Representative Jamieson Greer.",
          "That defence splits responsibility: Commerce enforces export controls, but Lutnick argues listing decisions were held up elsewhere in the administration during trade negotiations with China. Senators from both parties pressed him on how advanced Nvidia technology reached China despite the bans. The hearing produced a dispute about accountability, not a resolution of the underlying facts."
        ]
      },
      {
        "heading": "Taiwan's response",
        "paragraphs": [
          "Taiwan's Executive Yuan said on 17 December 2026 that export-control communication channels with the United States exist and that Taiwan will assist prosecutors, according to Reuters reporting relayed by Lianhe Zaobao. That is a commitment to cooperate, not an admission that the alleged network operated as described."
        ]
      }
    ],
    "checked": [
      {
        "claim": "A June 2026 State Department cable warned of industrial-scale chip diversion via Taiwan",
        "finding": "CONFIRMED as reported — CBS News cable report, 16 Dec 2026, via Reuters / Taiwan News / Anadolu."
      },
      {
        "claim": "At least $1.2B in restricted chips/hardware reached mainland China in 18 months",
        "finding": "ALLEGED – DEVELOPING — Cable via CBS; no court finding."
      },
      {
        "claim": "Shipments included Nvidia Blackwell Ultra, never approved for China",
        "finding": "ALLEGED; export status CONFIRMED — Cable via CBS; export-control rules."
      },
      {
        "claim": "Shell companies and fraudulent documents for nonexistent data centres were used",
        "finding": "ALLEGED — Cable via CBS."
      },
      {
        "claim": "Commerce took no action on 12 suspected companies",
        "finding": "ALLEGED — Sources familiar, via CBS reporting."
      },
      {
        "claim": "Lutnick called the reporting \"fake news\" and blamed the trade team on 17 Dec 2026",
        "finding": "CONFIRMED — Reuters, Al Jazeera, USA Today, CNN hearing reports."
      },
      {
        "claim": "Taiwan will assist prosecutors and has US export-control channels",
        "finding": "CONFIRMED as stated — Taiwan Executive Yuan, 17 Dec 2026, via Reuters."
      }
    ],
    "notConfirmed": "The smuggling claim is an official allegation, not a court finding. The claim that Commerce took no action on 12 suspected companies is an allegation from unnamed sources, not a documented finding, and Lutnick disputes the reporting.",
    "analysis": [
      "US diplomats warned in June 2026 that networks in and around Taiwan smuggled at least $1.2 billion in restricted chips and hardware, including Nvidia Blackwell Ultra, to mainland China over 18 months. The cable also alleges the Commerce Department took no action on 12 suspected companies. Commerce Secretary Howard Lutnick disputed the reporting under oath on 17 December 2026. The smuggling claim is an official allegation, not a court finding."
    ],
    "whyItMatters": "Export controls are the central US tool for slowing China's access to frontier AI compute. If $1.2 billion in banned hardware — including Blackwell Ultra — moved through a single regional network in 18 months, the controls are leaking at a scale that changes the policy calculation. If the figure is wrong or the enforcement claim is unfair, a cabinet secretary is being accused of negligence on the basis of an unpublished cable. Either way, the gap between the cable and the testimony is the story, and it will only close with documents: the cable itself, entity-list records, or indictments that name the alleged intermediaries.",
    "whatChangesVerdict": "Watch for three things. First, whether any of the 12 suspected companies are named, entity-listed or charged. Second, whether the June 2026 cable is released or leaked in full, allowing the $1.2 billion estimate to be checked. Third, whether Congress follows the hearing with document requests on the entity-list delay Lutnick attributed to the trade team. Until then, the correct label is the one on our cover: reported, developing, unproven.",
    "faqs": [
      {
        "q": "Did $1.2 billion in Nvidia chips really reach China?",
        "a": "That is alleged, not proven. A June 2026 US State Department cable, reported by CBS News on 16 December 2026, estimated at least $1.2 billion in restricted chips and hardware reached mainland China through Taiwan-linked networks over 18 months. No court has verified the figure, and Commerce Secretary Howard Lutnick disputes the reporting."
      },
      {
        "q": "What is Blackwell Ultra and why is it banned in China?",
        "a": "Blackwell Ultra is Nvidia's high-end AI accelerator line. US export controls have never approved Blackwell-class chips for export to China, because they are the hardware used to train and run frontier AI models. The cable alleges Blackwell Ultra units were among the diverted shipments."
      },
      {
        "q": "What did Howard Lutnick say to the Senate?",
        "a": "Testifying before the Senate Banking Committee on 17 December 2026 for more than three hours, Lutnick called the reporting \"fake news,\" said \"I have never stopped any investigation,\" and blamed entity-list delays on the trade team of Scott Bessent and Jamieson Greer."
      },
      {
        "q": "Were any companies punished over the alleged smuggling?",
        "a": "The reporting alleges the Commerce Department took no action on a list of 12 suspected companies. That inaction claim comes from sources familiar with the matter and is disputed. No company has been publicly named from that list in the reporting we verified."
      },
      {
        "q": "Is this story confirmed or developing?",
        "a": "Developing. The hearing and Lutnick's statements are confirmed by multiple independent reports. The $1.2 billion smuggling figure and the no-action claim rest on an unpublished cable and unnamed sources, so The Verified AI Brief labels them allegations until documents or court findings appear."
      }
    ],
    "sources": [
      {
        "publisher": "Anadolu Agency",
        "title": "US cable warned of 'industrial-scale' Nvidia chip diversion to China in June: Report",
        "url": "https://www.aa.com.tr/en/americas/us-cable-warned-of-industrial-scale-nvidia-chip-diversion-to-china-in-june-report/4162401",
        "publishedAt": "2026-12-17",
        "accessedAt": "2026-12-18",
        "type": "reporting",
        "supports": "June cable; at least $1.2B; Blackwell Ultra; shell companies"
      },
      {
        "publisher": "Taiwan News",
        "title": "US officials warned 6 months ago of Taiwan-based Nvidia chip smuggling to China",
        "url": "https://www.taiwannews.com.tw/news/6489844",
        "publishedAt": "2026-12-17",
        "accessedAt": "2026-12-18",
        "type": "reporting",
        "supports": "$1.2B over 18 months; 12 companies; no action alleged"
      },
      {
        "publisher": "Reuters via Taiwan News",
        "title": "Commerce Secretary Lutnick, facing bipartisan anger, deflects blame for Nvidia scandal",
        "url": "https://www.taiwannews.com.tw/news/6490183",
        "publishedAt": "2026-12-17",
        "accessedAt": "2026-12-18",
        "type": "reporting",
        "supports": "Three-hour Senate Banking hearing; blame on Bessent and Greer"
      },
      {
        "publisher": "Al Jazeera",
        "title": "'You're hurting your country': Lutnick grilled over Nvidia scandal",
        "url": "https://www.aljazeera.com/amp/news/2026/12/17/youre-hurting-your-country-lutnick-grilled-over-nvidia-scandal",
        "publishedAt": "2026-12-17",
        "accessedAt": "2026-12-18",
        "type": "reporting",
        "supports": "Lutnick called cable reporting fake news under oath"
      },
      {
        "publisher": "CNA (Reuters)",
        "title": "Nvidia shares jump as Lutnick defends China chip controls",
        "url": "https://www.channelnewsasia.com/business/nvidia-shares-jump-lutnick-defends-china-chip-controls-6723681",
        "publishedAt": "2026-12-17",
        "accessedAt": "2026-12-18",
        "type": "reporting",
        "supports": "Entity-list delay dispute; trade-team blame"
      },
      {
        "publisher": "Reuters",
        "title": "Nvidia shares jump as Lutnick defends China chip controls",
        "url": "https://www.reuters.com/world/china/nvidia-shares-jump-as-lutnick-defends-china-chip-controls-2026-12-17/",
        "publishedAt": "2026-12-17",
        "accessedAt": "2026-12-18",
        "type": "reporting",
        "supports": "Hearing defence of export controls"
      },
      {
        "publisher": "TechCrunch",
        "title": "Lutnick stands by embattled Nvidia CEO Jensen Huang",
        "url": "https://techcrunch.com/2026/12/17/lutnick-stands-by-embattled-nvidia-ceo-jensen-huang/",
        "publishedAt": "2026-12-17",
        "accessedAt": "2026-12-18",
        "type": "reporting",
        "supports": "Three hours of questioning; fake-news refrain"
      }
    ]
  },
  {
    "slug": "google-1b-ftc-settlement-gemini-children",
    "publishedAt": "2026-12-18T16:12:00+05:00", "updatedAt": "2026-12-18T16:12:00+05:00",
    "title": "Google $1B FTC Settlement Over Gemini for Under-13s",
    "headline": "Google Agrees Record $1 Billion FTC Settlement Over Gemini for Children Under 13",
    "description": "Google agreed a record $1B FTC settlement over Gemini for under-13s. What the FTC alleged, what Google disputes, and what parents get.",
    "verdict": "CONFIRMED",
    "verdictLabel": "VERIFIED settlement — allegations disputed, judge approval pending",
    "date": "2026-12-18",
    "updated": "2026-12-18",
    "category": "safety",
    "categoryLabel": "AI Safety",
    "image": "/assets/landscape/google-1b.jpg",
    "cover": "/assets/google-1b-kids-cover.jpg",
    "imageAlt": "Cover art: Google $1B settlement over Gemini and under-13s",
    "facebookUrl": "https://www.facebook.com/reel/1177284488356981/",
    "lede": "The US Federal Trade Commission says Google turned its Gemini AI on by default for children under 13 without parents' consent. Google has agreed to pay $1 billion — the largest children's-privacy penalty ever — while disputing the FTC's characterisation and admitting nothing. A judge must still approve the deal.",
    "keyFacts": [
      "Penalty: $1 billion, the largest ever obtained for a COPPA Rule violation.",
      "Previous record: TikTok's $400 million settlement in August 2026.",
      "Allegation: Gemini and Gemini-powered Search were turned on by default for under-13s, allegedly from May 2025, without adequate notice or parental consent.",
      "Google's position: disputes the FTC's characterisation, says it relied on cherry-picked quotes, admitted nothing.",
      "Remedy: AI-free Search option for schools and Family Link parents; delete children's Gemini personal information without consent; COPPA compliance programme.",
      "Status: FTC commissioners voted 2–0; a US district judge must approve the proposed order."
    ],
    "bodySections": [
      {
        "heading": "What happened?",
        "paragraphs": [
          "On 16 December 2026, the Federal Trade Commission announced that Google will pay a record $1 billion to settle charges that it turned its Gemini chatbot and Gemini-powered Search features on by default for children under 13 without clearly notifying parents or obtaining their consent. The FTC filed its complaint and a proposed stipulated order in the US District Court for the Northern District of California the same day. Reuters first reported the settlement; the FTC press release and Google's own blog post are the primary sources.",
          "The legal hook is the Children's Online Privacy Protection Rule — COPPA. COPPA requires services directed at children, or with actual knowledge they collect personal information from under-13s, to notify parents and obtain consent before collecting that data, including before material changes. The FTC alleges Google violated both COPPA and the FTC Act: the second charge is deception — telling parents they controlled their children's Gemini access while, the FTC says, they could not switch the Search AI feature off."
        ]
      },
      {
        "heading": "What the FTC alleges",
        "paragraphs": [
          "According to the FTC complaint, in May 2025 Google enabled the teen version of Gemini — built for ages 13 to 17 — for children under 13, with no additional safeguards, despite internal warnings to delay until a version tailored for younger children existed. The complaint further alleges internal testing showed the teen version could surface information about vaping and sexual encounters. That testing detail is an allegation in a complaint Google disputes; we report it labelled as such, not as established fact.",
          "The FTC's core claim is about defaults and consent, not about whether AI belongs in classrooms. Parents and schools, the agency says, were not adequately told Gemini was on, were not asked for consent, and in Search had no way to turn the AI feature off. Defaults are where platform power lives: a feature switched on for millions of children reaches them long before any parent reads a settings page."
        ]
      },
      {
        "heading": "What Google says",
        "paragraphs": [
          "Google did not admit the allegations. Spokesman José Castañeda said the FTC relied on cherry-picked quotes, and that Gemini was turned off by default on parentally supervised under-13 accounts in October 2025, as reported by CNA. In a 16 December 2026 blog post, Chris Phillips, Google's VP and General Manager of Education, announced the product changes: K-12 school administrators globally will be able to choose a Search version without AI Overviews, AI Mode or Lens, parents get the same choice through Family Link, and Gemini will be off by default for schools. Google framed these as controls rolling out \"in the coming months,\" not as concessions extracted by the FTC — though they match what the proposed order requires."
        ]
      },
      {
        "heading": "What the proposed order requires",
        "paragraphs": [
          "Beyond the $1 billion penalty, the proposed stipulated order would require Google to:"
        ],
        "bullets": [
          "Provide a version of Search with no AI chatbot modes for users under 13, at no higher price and with no retaliation for choosing it.",
          "Give parents on/off controls over conversational AI for their children.",
          "Delete personal information collected from children through Gemini, unless parents consent to retention or deletion is managed by schools.",
          "Stop misrepresenting how far its conversational AI is made for children or the scope of parental controls.",
          "Run a COPPA compliance programme for its conversational AI products."
        ],
        "after": [
          "The commission vote authorising the filing was 2–0. Stipulated orders have the force of law only when approved and signed by the district judge, so every obligation above is proposed until the court acts."
        ]
      }
    ],
    "checked": [
      {
        "claim": "Google agreed to pay $1B, largest COPPA penalty ever",
        "finding": "CONFIRMED — FTC press release, 16 Dec 2026."
      },
      {
        "claim": "Prior COPPA record was TikTok's $400M (Aug 2026)",
        "finding": "CONFIRMED — CNA / The Register, 16–17 Dec 2026."
      },
      {
        "claim": "Gemini turned on by default for under-13s without adequate notice/consent",
        "finding": "FTC ALLEGATION — FTC complaint, 16 Dec 2026."
      },
      {
        "claim": "Teen version pushed to under-13s in May 2025 with no extra safeguards",
        "finding": "FTC ALLEGATION — FTC complaint via The Register."
      },
      {
        "claim": "Internal testing allowed vaping/sexual-encounter info",
        "finding": "FTC ALLEGATION — FTC complaint; disputed by Google."
      },
      {
        "claim": "Proposed order: AI-free Search, parental controls, data deletion, compliance programme",
        "finding": "CONFIRMED as proposed — FTC press release / proposed order."
      },
      {
        "claim": "Google disputes characterisation, admitted nothing; Gemini off by default on supervised accounts since Oct 2025",
        "finding": "CONFIRMED as stated — Google via CNA, 16 Dec 2026."
      },
      {
        "claim": "Judge approval still required; commission vote 2–0",
        "finding": "CONFIRMED — FTC press release."
      }
    ],
    "notConfirmed": "Google disputes the FTC's characterisation and admitted nothing. A judge must still approve the deal: the proposed order has the force of law only when approved and signed by the district judge.",
    "analysis": [
      "On 16 December 2026 the FTC announced Google will pay a record $1 billion to settle charges it enabled Gemini for under-13s by default without adequately notifying parents or obtaining consent, in violation of the COPPA Rule. The proposed order forces an AI-free Search option for schools and parents and deletion of children's Gemini data without consent. Google disputes the FTC's characterisation, admitted no wrongdoing, and the settlement needs a federal judge's approval to have force of law."
    ],
    "whyItMatters": "This is the first billion-dollar penalty built on an AI default. The precedent is not \"AI in schools is banned\" — it is \"AI switched on for children without parental consent is a COPPA violation with a record price tag.\" Every company shipping a chatbot into classrooms now knows the regulator's theory: notice, consent, and a real off-switch, or liability. Parents gain something concrete too — an AI-free Search option and deletion rights — but only once the judge signs and Google ships the controls.",
    "whatChangesVerdict": "Three dates matter. The district judge's decision on the proposed order. Google's rollout of the AI-free Search controls to school administrators and Family Link parents, promised in the coming months. And the $1 billion payment itself, which follows court approval. Until the order is signed, describe this correctly: a record settlement agreed, allegations disputed, approval pending.",
    "faqs": [
      {
        "q": "Why is Google paying $1 billion?",
        "a": "Google agreed to pay $1 billion to settle FTC charges that it turned Gemini on by default for children under 13 without adequately notifying parents or obtaining consent, violating the COPPA children's-privacy rule. It is the largest COPPA penalty ever. Google disputes the FTC's characterisation and admitted no wrongdoing."
      },
      {
        "q": "Did Google admit it broke the law?",
        "a": "No. Google did not admit the allegations. Its spokesman said the FTC relied on cherry-picked quotes, and Google says Gemini was turned off by default on parentally supervised under-13 accounts in October 2025."
      },
      {
        "q": "What changes for parents and schools?",
        "a": "Under the proposed order, schools and Family Link parents get a Search version with no AI Overviews, AI Mode or Lens, plus on/off controls for conversational AI. Google must delete children's Gemini personal information unless parents consent to keeping it or schools manage deletion. Google says controls roll out in the coming months."
      },
      {
        "q": "Is the settlement final?",
        "a": "Not yet. FTC commissioners voted 2–0 to file the complaint and proposed stipulated order on 16 December 2026. The order has the force of law only when a US district judge in the Northern District of California approves and signs it."
      },
      {
        "q": "How does $1 billion compare with previous children's-privacy penalties?",
        "a": "It is 2.5 times the previous COPPA record: TikTok's $400 million settlement in August 2026. The FTC calls the Google penalty the largest amount ever obtained for a COPPA Rule violation."
      }
    ],
    "sources": [
      {
        "publisher": "Federal Trade Commission",
        "title": "FTC Will Require Google to Pay Record $1 Billion to Settle Charges it Violated Children's Privacy Law by Turning its Gemini Service on by Default for Children",
        "url": "https://www.ftc.gov/news-events/news/press-releases/2026/12/ftc-will-require-google-pay-record-1-billion-settle-charges-it-violated-childrens-privacy-law",
        "publishedAt": "2026-12-16",
        "accessedAt": "2026-12-18",
        "type": "regulator",
        "supports": "$1B record COPPA penalty; proposed order; 2–0 vote; judge approval required"
      },
      {
        "publisher": "Google",
        "title": "Providing schools and parents controls for AI products",
        "url": "https://blog.google/products-and-platforms/products/education/ai-products-controls/",
        "publishedAt": "2026-12-16",
        "accessedAt": "2026-12-18",
        "type": "company",
        "supports": "AI-free Search choice for schools and Family Link parents; Gemini off by default for schools"
      },
      {
        "publisher": "CNA (Reuters)",
        "title": "Google to pay $1 billion, let schools opt out of AI mode in FTC settlement",
        "url": "https://www.channelnewsasia.com/business/google-pay-1-billion-let-schools-opt-out-ai-mode-in-ftc-settlement-6720971",
        "publishedAt": "2026-12-16",
        "accessedAt": "2026-12-18",
        "type": "reporting",
        "supports": "Settlement first reported; Google blog controls; dispute"
      },
      {
        "publisher": "The Register",
        "title": "Google coughs up $1B payout after switching Gemini on for kids",
        "url": "https://www.theregister.com/legal/2026/12/17/google-coughs-up-1b-payout-after-switching-gemini-on-for-kids/5317278",
        "publishedAt": "2026-12-17",
        "accessedAt": "2026-12-18",
        "type": "reporting",
        "supports": "May 2025 teen version allegation; $400M TikTok prior record; court approval"
      },
      {
        "publisher": "The Hacker News",
        "title": "Google Agrees to Record $1 Billion FTC Settlement Over Gemini's Child Privacy Violations",
        "url": "https://thehackernews.com/2026/12/google-agrees-to-record-1-billion-ftc.html",
        "publishedAt": "2026-12-17",
        "accessedAt": "2026-12-18",
        "type": "reporting",
        "supports": "COPPA/FTC Act charges; deletion requirement"
      },
      {
        "publisher": "Daily Pioneer",
        "title": "Google pays $1bn in FTC settlement over AI in schools",
        "url": "https://dailypioneer.com/technology/google-to-pay-1-billion-let-schools-turn-off-ai-in-search-in-ftc-deal",
        "publishedAt": "2026-12-17",
        "accessedAt": "2026-12-18",
        "type": "reporting",
        "supports": "2–0 vote; AI-free Search; no higher price or retaliation"
      }
    ]
  },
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
    shortUrl: "https://youtube.com/shorts/IlwpeOPvOHg", facebookUrl: "https://www.facebook.com/reel/1939118127463918/",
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
    shortUrl: "https://youtube.com/shorts/ATGrScl8nBw", facebookUrl: "https://www.facebook.com/reel/1955827252531075/",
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
// Real credited photos (Wikimedia Commons / White House) + reel covers, Omar-approved 2026-12-19.
const photoMap: Record<string, { cover: string; photos: ArticlePhoto[] }> = {
  "meta-whatsapp-rival-ai-cma-order": { cover: "/assets/meta-whatsapp-cma-cover.jpg", photos: [{ src: "/assets/photos/meta-whatsapp-cma.jpg", alt: "Entrance sign to Meta Platforms headquarters in Menlo Park, California", caption: "The entrance to Meta Platforms headquarters in Menlo Park, California. Meta owns WhatsApp.", credit: "Photo: LPS.1, CC0, via Wikimedia Commons" }] },
  "kaiser-nurses-strike-ai-december-21": { cover: "/assets/kaiser-nurses-strike-cover.jpg", photos: [{ src: "/assets/photos/kaiser-nurses-strike.jpg", alt: "Kaiser Permanente Modesto Medical Center in California", caption: "Kaiser Permanente Modesto Medical Center, one of the 22 facilities listed in the strike notice (file photo, 2007).", credit: "Photo: LTSIERRA, public domain, via Wikimedia Commons" }] },
  "ai-bill-of-rights-framework": { cover: "/assets/ai-bill-of-rights-cover.jpg", photos: [{ src: "/assets/photos/ai-bill-of-rights.jpg", alt: "The United States Capitol illuminated at dusk", caption: "The United States Capitol in Washington, seat of the House of Representatives.", credit: "Photo: Architect of the Capitol, public domain, via Wikimedia Commons" }] },
  "nvidia-chips-china-smuggling-lutnick": { cover: "/assets/nvidia-chips-china-cover.jpg", photos: [{ src: "/assets/photos/nvidia-chips.jpg", alt: "Commerce Secretary Howard Lutnick official portrait", caption: "Commerce Secretary Howard Lutnick, who disputed the chip-diversion reporting under oath.", credit: "Photo: Daniel Torok / The White House, public domain, via Wikimedia Commons" }] },
  "google-1b-ftc-settlement-gemini-children": { cover: "/assets/google-1b-kids-cover.jpg", photos: [{ src: "/assets/photos/google-1b.jpg", alt: "Googleplex sign at Google headquarters", caption: "The Googleplex in Mountain View, California.", credit: "Photo: Erik Möller, public domain, via Wikimedia Commons" }] },
  "states-sue-ai-giants": { cover: "/assets/states-sue.jpg", photos: [{ src: "/assets/photos/states-sue.jpg", alt: "Rhode Island Attorney General Peter Neronha", caption: "Rhode Island Attorney General Peter Neronha, a lead plaintiff in the states' suit.", credit: "Photo: Kenneth C. Zirkel, CC BY-SA 4.0, via Wikimedia Commons" }] },
  "ai-agent-degree": { cover: "/assets/ai-degree.jpg", photos: [{ src: "/assets/photos/ai-degree.jpg", alt: "Graduates at a university graduation ceremony", caption: "A university graduation ceremony (illustrative photo).", credit: "Photo: Sbmt, CC BY-SA 3.0, via Wikimedia Commons" }] },
  "stubb-trump-ai-rules": { cover: "/assets/stubb-trump.jpg", photos: [{ src: "/assets/photos/stubb-trump.jpg", alt: "Finland President Alexander Stubb arriving at the White House", caption: "Finland's President Alexander Stubb arriving at the White House for a meeting with President Donald Trump.", credit: "Photo: The White House, public domain, via Wikimedia Commons" }] },
  "turin-judge-chatgpt-rulings": { cover: "/assets/turin-judge.jpg", photos: [{ src: "/assets/photos/turin-judge.jpg", alt: "A judge's gavel in a courtroom", caption: "A courtroom gavel (illustrative photo).", credit: "Photo: Joe Gratz, CC0, via Wikimedia Commons" }] },
  "characterai-chats-sale": { cover: "/assets/characterai.jpg", photos: [{ src: "/assets/photos/characterai.jpg", alt: "A person holding a smartphone", caption: "Chat histories at issue were created on phones and computers like this one (illustrative photo).", credit: "Photo: Dennis Cortés, CC0, via Wikimedia Commons" }] },
  "eu-algorithm-firing-draft": { cover: "/assets/eu-algorithm.jpg", photos: [{ src: "/assets/photos/eu-algorithm.jpg", alt: "European Parliament building in Brussels", caption: "The European Parliament in Brussels, which must approve the proposal before it can become law.", credit: "Photo: Steven Lek, CC BY-SA 4.0, via Wikimedia Commons" }] },
  "jensen-huang-one-dollar-salary": { cover: "/assets/huang-dollar.jpg", photos: [{ src: "/assets/photos/huang-dollar.jpg", alt: "Nvidia chief executive Jensen Huang speaking at Stanford", caption: "Nvidia chief executive Jensen Huang speaking at Stanford.", credit: "Photo: Anders Eidesvik, CC BY 4.0, via Wikimedia Commons" }] },
  "korea-ai-exam-ban": { cover: "/assets/korea-ban.jpg", photos: [{ src: "/assets/photos/korea-ban.jpg", alt: "Students taking a computerized exam", caption: "Students taking a computerized exam (illustrative photo).", credit: "Photo: Michael Surran, CC BY-SA 2.0, via Wikimedia Commons" }] },
};
for (const a of articles) { const p = photoMap[a.slug]; if (p) { a.cover = p.cover; a.photos = p.photos; } }
export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
export const formatDate = (iso: string) =>
  new Date(iso + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export const refMin = Math.min(...articles.map((a) => a.sources.length));
export const refMax = Math.max(...articles.map((a) => a.sources.length));
export const refWording = `${refMin}–${refMax} linked references per story, primary source included`;
export const readMins=(a:Article)=>Math.max(1,Math.round(([a.title,a.lede,a.notConfirmed,a.whyItMatters,a.whatChangesVerdict,...a.analysis,...a.checked.flatMap(c=>[c.claim,c.finding]),...(a.keyFacts??[]),...(a.bodySections??[]).flatMap(s=>[s.heading,...s.paragraphs,...(s.bullets??[]),...(s.after??[])]),...(a.faqs??[]).flatMap(f=>[f.q,f.a]),...a.sources.map(s=>s.publisher+" "+s.title+" "+s.supports)].join(" ").split(/\s+/).length)/170));

export interface Correction { date: string; slug: string; was: string; now: string; }
export const corrections: Correction[] = [
  { date: "2026-12-18", slug: "eu-algorithm-firing-draft", was: "Story described a leaked EU draft not officially confirmed.", now: "Updated: Commission formally proposed the Quality Jobs Act on 15 Dec 2026; still a proposal, not law. Linked primary sources added." },
  { date: "2026-12-18", slug: "characterai-chats-sale", was: "42 attorneys general; sale decision pending at publication.", now: "Sources now note coalition grew to 48 AGs on 17 Dec and WSJ reported sale cleared 16 Dec; original verdict date preserved." },
];
// Build-time validation (CLAUDE.md §6): fail on unlinked sources or <5 per article.
for (const a of articles) {
  if (!a.image.startsWith("/assets/landscape/") || !a.imageAlt) throw new Error(`${a.slug}: missing consistent landscape cover art`);
  if (!a.cover || !a.photos?.length || a.photos.some((p) => !p.src || !p.alt || !p.caption || !p.credit)) throw new Error(`${a.slug}: missing reel cover or credited photo`);
  if (a.sources.length < 5 || a.sources.length > 7) throw new Error(`${a.slug}: ${a.sources.length} sources, outside the 5-7 validation band`);
  for (const s of a.sources) if (!s.url || !/^https:\/\//.test(s.url)) throw new Error(`${a.slug}: source without URL (${s.publisher})`);
}

// Full ISO timestamps for schema/meta/sitemap. Exact publish time only where known;
// otherwise the article's real date at start of day PKT (no fabricated precision).
export const publishedISO = (a: Article) => a.publishedAt ?? `${a.date}T00:00:00+05:00`;
export const updatedISO = (a: Article) => a.updatedAt ?? `${a.updated}T00:00:00+05:00`;
