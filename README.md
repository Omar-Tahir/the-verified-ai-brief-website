# The Verified AI Brief — Website

Next.js (App Router) + TypeScript + Tailwind editorial site. AI news, verified before it's published.

## Run
```bash
npm install
npm run dev     # local
npm run build   # production build
npm run lint && npm run typecheck
```

## Content
Stories live in `lib/articles.ts` (typed schema = future CMS schema: slug, title, verdict
CONFIRMED|DEVELOPING, date, category, image, lede, checked[], notConfirmed, sources[], links).
Article pages, sitemap, RSS and search generate from this single source. Facts/verdicts must
not change without re-verification.

## Backend (current, honest state)
- `POST /api/newsletter` — free newsletter via Resend Global Contacts (segment
  "The Verified AI Brief"): validation, honeypot, rate limit, welcome email from
  editor@theverifiedaibrief.com with editor@ reply-to (Zoho Mail mailbox). Requires
  `NEWSLETTER_PROVIDER_API_KEY` in Vercel env; without it returns honest 503.
  Paid newsletter deliberately NOT enabled until ~1,000 subscribers.
- `POST /api/chat` — "Ask the verdicts": strict scope gate, answers only from published
  articles with verdict label + source citations, refuses irrelevant questions before
  any LLM call. Optional `GEMINI_API_KEY` for phrasing retrieved context only;
  deterministic grounded fallback without it.
- `POST /api/contact` — contact/corrections: validation, honeypot, rate limit; forwards to
  `CONTACT_WEBHOOK_URL` if set.
- No fake CMS. To enable Payload + Neon (Omar must authorize/create accounts, free tiers):
  1. Create Neon project, copy `DATABASE_URL`. 2. `npx create-payload-app` in a CMS workspace
  or add `@payloadcms/next` + `@payloadcms/db-postgres`, set `PAYLOAD_SECRET`.
  3. Model collections from `lib/articles.ts` types. 4. Swap data layer to Payload REST/GraphQL.
  5. Enable admin 2FA. Until then content ships via git — every change reviewed in a commit.

## Security / bots
Static-first pages on Vercel edge (CDN cache + platform DDoS mitigation), strict CSP/HSTS/
nosniff/frame-DENY/referrer/permissions headers in `next.config.ts`, API rate limiting +
honeypots + validation, no secrets in repo (`.env.example` only), no user accounts/passwords.
Bot flood: enable Vercel Attack Challenge Mode (Project → Settings → Security). Good bots
(Google/Bing/GPTBot/ClaudeBot/PerplexityBot) allowed in robots for SEO/GEO citations.
Real perimeter = accounts: 2FA on GitHub/Vercel/Spaceship, domain transfer lock on.

## SEO / GEO
Metadata + canonical + OG/Twitter per page, NewsArticle/Organization/Breadcrumb JSON-LD,
sitemap.xml, robots.txt, RSS, llms.txt, direct-answer verdict blocks, claim tables,
primary-source links, semantic HTML, next/image + font optimization.

## Deploy
Production: Vercel project `the-verified-ai-brief`, domains theverifiedaibrief.com + www,
branch `main`. Preview: project `the-verified-ai-brief-preview`.
Required env (Production, both projects): `NEWSLETTER_PROVIDER_API_KEY`, `GEMINI_API_KEY`
(values only in Vercel, never in repo/chat). Auto-deploy on push requires installing the
Vercel GitHub App (Vercel → Project → Settings → Git → Connect → select this repo).
