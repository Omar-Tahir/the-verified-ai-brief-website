# The Verified AI Brief — website

Static site for https://theverifiedaibrief.com — AI news, verified before it's published.
Plain HTML/CSS/JS, no build step, no backend, no database, no forms, no secrets.
Deployed on Vercel; pushes to `main` auto-deploy to production once the Git
connection is enabled in the Vercel project.

## Structure
- `index.html` — homepage, latest verdicts, search + category filters
- `articles/` — one verdict page per story (NewsArticle schema, sources, related)
- `about.html`, `contact.html`, `privacy.html`, `how-we-verify.html`
- `sitemap.xml`, `robots.txt`, `llms.txt` — search + AI answer-engine discovery
- `vercel.json` — security headers + asset caching

## Security & bot protection
What protects this site, honestly:

1. **Minimal attack surface.** Fully static files. No login, no database, no
   forms, no API, no user data, no secrets in this repo. There is nothing to
   inject into, steal, or deface through the site itself — the realistic
   risks are traffic floods and account compromise, addressed below.
2. **Vercel edge network.** Pages are served as cached static files from
   Vercel's global CDN with automatic HTTPS (HSTS) and platform-level DDoS
   mitigation. A bot flood hits the edge cache, not an origin server we run,
   so there is no single machine to knock over and no per-request compute
   bill for static hits.
3. **Security headers** (`vercel.json`): strict Content-Security-Policy
   (self + Google Fonts only; no embeds, no framing), `nosniff`,
   Referrer-Policy, Permissions-Policy (camera/mic/location/payment off),
   `X-Frame-Options: DENY`, Cross-Origin-Opener-Policy.
4. **If a bot attack actually happens:** enable **Attack Challenge Mode**
   in the Vercel dashboard (Project → Settings → Security) — it challenges
   suspicious traffic at the edge. Vercel Firewall rules can also rate-limit
   or block paths/IPs. These are dashboard switches; no code change needed.
   Rate limiting is not configured in code because static cached pages do
   not need it — adding it would only slow real readers.
5. **Accounts are the real perimeter.** Keep 2FA on GitHub, Vercel and the
   Spaceship registrar account; domain transfer lock stays on. Whoever
   controls those accounts controls the site — that matters more than any
   header.
6. **Good bots welcome.** `robots.txt` explicitly allows Google, Bing and
   AI answer engines (GPTBot, ClaudeBot, PerplexityBot) — being cited by
   ChatGPT/Claude is a goal, not a threat. Abusive scrapers get the edge
   treatment in point 4.

No paid security features are enabled.
