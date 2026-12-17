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
- `POST /api/newsletter` — free newsletter signup: validation, honeypot, rate limit.
  If `NEWSLETTER_PROVIDER_API_KEY` + `NEWSLETTER_AUDIENCE_ID` (Resend) are set, subscribes
  via provider; otherwise waitlist mode (validates, stores nothing). Paid newsletter is
  deliberately NOT enabled: no audience yet. Free list first, paid after ~1,000 subscribers.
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
Vercel project `the-verified-ai-brief`. Production domain switch requires Omar approval of
the exact preview. Auto-deploy on push requires installing the Vercel GitHub App
(Vercel → Project → Settings → Git → Connect → select this repo) — Omar-only step.
