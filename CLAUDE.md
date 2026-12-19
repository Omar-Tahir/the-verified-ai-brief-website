# CLAUDE.md — The Verified AI Brief: Build to 10/10

Spec supplied by owner Omar Tahir 2026-12-18. This file wins over instincts; inspect codebase before migrating, do not rewrite working systems for fashion.

## 1. Product
Free daily email briefing + YouTube Shorts giving claim-by-claim verdicts on sensational AI stories (lawsuits, bans/regulation, jobs, cheating) for busy professionals and founders. Promise: "AI news without the hype. Verified before it's published." Taglines: "Not first. Verified." / "The verdict, before the noise." Cadence: three verified stories a day.
Verdicts (never invent labels): Confirmed (primary source proves it); Reported/Developing (credible reporting, facts moving); Alleged (claimed, not proven); Disputed (credible sources conflict). Every story: what happened, what's proven, what isn't, linked receipts.
One-sentence test: first-time visitor understands in 5 seconds, no scroll: what, who for, what they get, how to subscribe free.
Faceless institutional brand: trust from process/track record — linked primary sources, public corrections log, transparent methodology, consistent cadence, verdicts that age well. NO founder photos/bios/personality sections. Byline: "The Verified AI Brief Editorial". Deliberate owner decision, do not relitigate.
Honesty: never fake proof (counts/testimonials/logos/views/ratings); never publish unlinked source list; never state allegation as fact anywhere (headline/card/ticker/meta/social — verdict label travels with claim); no clickbait verdict doesn't support; corrections public, never silently edit substance, append dated note.

## 2. Baseline 2026-12-18 re-review
Tier $4,000–$6,500, target 10/10 $10k look/feel. Scores: first impression 8.0, visual 7.5, typography 7.0, copy 7.5, trust 6.0, UX/conversion 7.5, polish 7.0, mobile unverified.
Do not regress: product hero (audience eyebrow, H1, email capture, sample verdict card); sticky header Subscribe free + subscribe blocks footer/categories/About/HowWeVerify/sidebars; Editor's Picks no view counts; sample issue; search honest empty; RSS; legal footer; navy/gold/off-white/red, verdict colors; byline/read time/updated; 7 sources listed.
Gaps priority: sources not clickable (biggest); Gmail + numeric Facebook URL; no corrections entries/subscriber proof (only when real); thin archive 8; repeated numeral card art; legal entity/jurisdiction/processor unnamed; ticker clickbait/no pause, watch links inconsistent; inner heroes half-empty, single sans, heavy all-caps; mobile 390px unverified.

## 3. Working rules
Inspect package.json/config/routing/data/components/styling first, match conventions. Small verifiable changes, one concern per commit, QA evidence. No new deps without written reason/bundle cost. No placeholder production content. Content is data, never hard-coded JSX. Accessibility/performance are features. Missing facts (legal entity, jurisdiction, email processor, subscriber count): stop and ask owner, never invent; ship structure marked pending owner input.

## 4. Design system
Reference: Economist restraint, Bloomberg density, Morning Brew clarity, Axios scannability. Not SaaS/tabloid/crypto gradients.
Palette: deep navy, gold accent/rules, off-white bg, ink text, red sparing live/watch. Verdict colors semantic fixed, colorblind-safe, label text always. No new accents/gradients except subtle navy hero depth, no glassmorphism/neon/shadow soup; depth from rules/spacing/type.
Typography: two-voice — editorial serif headlines/verdicts + geometric sans UI/body. Self-host, swap, subset Latin, preload critical. Modular scale, hero H1 largest, article body 18–20px lh≥1.6 measure 65–75ch. All-caps only eyebrows/badges/small labels letterspaced; nav/headings sentence/title case. Tabular numbers.
Layout: one container, whitespace, hairline gold/ink rules not boxes-in-boxes. Inner heroes balanced (verdict card/stat/methodology/art), dead space is defect. Cards identical anatomy (art, badge, category, headline, one-line proven, date, reference count, Watch if Short), badge never overlaps art, no orphan rows. Motion restrained; ticker pausable.
Imagery: true landscape, no letterbox/baked headline/sensational faces/AI people; alt, width/height, AVIF/WebP, lazy below fold.

## 5. Pages
Header sticky: logo/wordmark, nav Latest/Lawsuits/Regulation-Bans/Jobs/Cheating/HowWeVerify/About/Search, Subscribe free always, Watch daily secondary; mobile hamburger, Subscribe outside menu, targets ≥44px, active state, visible focus.
Homepage order: ticker→header→product hero→proof strip→Latest→Editor's Picks→How verification works→sample teaser→corrections promise→newsletter band→footer. Hero: audience eyebrow, H1, outcome sentence, capture + Get free verdicts, reassurance microcopy, sample verdict card real verdict+label+ref count. Proof strip real numbers only. Latest newest, no hero duplication, complete grid. Picks curated verdict+refs, never views. Every section path to subscribe/read.
Article (highest standard): category+verdict, allegation-safe headline, standfirst; desk byline, published, updated, read time; verdict box claim/verdict/reasoning; What we know / What we don't know always both; claim checks tied to sources; Sources every source clickable primary document; corrections/updates dated; subscribe + related same/adjacent category. Sidebar/inline form full placeholder, validation, success confirms next. Watch link every story with Short; two-Shorts-daily claim matches reality or reword.
Categories: balanced hero definition + subscribe; <3 stories not stub — seed or new-section methodology+subscribe carries page, never lone card empty space.
How We Verify: trust centerpiece — definitions, source hierarchy, workflow visual diagram, worked example, corrections summary, CTA, not text wall.
About/Masthead: manifesto, what/who/cadence/methodology/contact, institutional, no founder; masthead roles/desks.
Sample: complete real past issue as subscribers receive, linked sources, CTA top+bottom.
Corrections: policy+log (date/article/wrong/now); until first real, explain mechanism + working flag-error path.
Search: instant, clear, honest empty, verdict/category filters, standard cards, keyboard.
Privacy/Terms/Contact: effective date, named legal entity/jurisdiction/every processor, cookies, retention, rights, contact (owner facts, plain-English structure). Contact form response expectation, privacy note, domain email, no Gmail/numeric social anywhere.
Footer: subscribe, Sections, Company, Follow vanity URLs, Legal (Privacy/Terms/Corrections), RSS, copyright current year, domain email.

## 6. Sources P0 blocks 10/10
Structured record: Source{publisher,title,url REQUIRED,publishedAt?,accessedAt,type:primary|court|regulator|company|reporting|data,supports}. Build/CMS validation fails source without URL or fewer than claimed. Prefer primary: filings, regulator, company, datasets, transcripts; reporting labelled.
Rendering: numbered list real <a rel=noopener new tab> publisher/title/date visible links; in-body checks link inline to source (one pattern); reference counts computed from data; homepage 5–7 claim true every story enforced or reworded.
Backfill all 8 with real URLs before visual ships; unlinkable flag owner, never fabricate.

## 7. Trust faceless
Linked sources; corrections log + flag path; methodology diagram/example; consistency cadence/dates/updated; earned numbers only, proof component built populated when real owner-approved; domain email editor@theverifiedaibrief.com + vanity social replace Gmail/numeric at launch, config-driven swap.

## 8. Art
Bespoke editorial illustration system navy/gold restrained conceptual (scales/shields/documents/timelines/maps) per-story variation, same family never identical. No baked headline, sensational faces, generic AI people. Consistent aspect per slot, art-directed crops, no letterbox/blank boxes, placeholder bg reserve space. OG per article verdict/headline/brand allegation-safe.

## 9. Ticker/motion
Verdict labels + allegation-safe, no catastrophe energy without context. Pause button + hover/focus, reduced-motion static fallback, no focus trap. Scroll animation subtle once, reduced-motion off, content never blank waiting.

## 10. Accessibility WCAG 2.2 AA
Landmarks, one H1, heading order, skip link. Contrast body ≥4.5 large ≥3, check gold-navy/grey-white. Visible focus, keyboard nav/search/forms/ticker. Alt meaningful, decorative marked. Form labels, inline errors announced, success confirmed. Verdict never color alone.

## 11. Performance/SEO
Mobile LCP<2.0 CLS<0.05 INP<200ms; Lighthouse mobile ≥95 perf/100 a11y/100 SEO home+article. AVIF/WebP srcset lazy, hero preload, fonts self-host subset swap, minimal JS article. Unique title/meta, canonical real domain launch, OG/Twitter per article, NewsArticle schema author desk/dates/verdict, sitemap, RSS valid. Privacy analytics named in Privacy. Email double opt-in, confirmation, welcome cadence, unsubscribe every send, designed success/error.

## 12. Work order
Phase1 Credibility: source model/validation/backfill/counts/claim; corrections+flag; legal structure owner facts; config identity domain email/vanity; watch consistency; ticker pause/allegation-safe.
Phase2 Design: two-voice type, all-caps reduction, balanced heroes; bespoke art + OG; HowWeVerify diagram/example, About/masthead; category non-stub/archive.
Phase3 Proof/growth: proof component real facts only; sample/welcome/subscribe states; search filters, related logic, RSS/SEO schema.
Phase4 Launch: domain cutover canonicals/redirects/sitemap/Search Console/SPF-DKIM-DMARC/social; QA real devices/perf; monitoring uptime/broken source links weekly/form delivery.
Do not start Phase2 while Phase1 open.

## 13. QA done
Desktop 1440/1920 + mobile 390 screenshots home/article/category/HowWeVerify/About/Sample/Corrections/Search/Contact/Privacy. Mobile no overflow, targets ≥44, sticky Subscribe, ticker pause, thumb forms. Source links clicked primary, counts match, claim true. Subscribe validation/error/success delivered test address. Keyboard pass. Contrast/alt/headings/focus. Lighthouse budgets, no CLS. No placeholder/invented/Gmail/numeric/allegation-as-fact. Reduced motion static.

## 14. 10/10
Skeptical professional understands offer 5s, opens verdict, clicks primary sources, sees methodology/corrections kept public, subscribes because product proved itself. Design/copy/evidence say verified before published; any contradiction not 10/10.
