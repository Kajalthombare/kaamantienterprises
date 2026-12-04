# Kaamanti Enterprises — Deployment & Custom Domain Guide

This project runs on **Cloudflare Workers with Static Assets** (`wrangler.jsonc` + `worker/index.ts` + Next.js static export in `out/`).

- Static pages (`out/`) are served directly from Cloudflare's edge with security headers (`public/_headers`) and legacy redirects (`public/_redirects`).
- Enquiries hit `POST /api/enquiry` on `worker/index.ts` for server-side validation, input sanitisation, honeypot + timing spam protection, and IP rate limiting before forwarding.

---

## 1. Environment Variables (Cloudflare Dashboard)

Under **Workers & Pages → `kaamantienterprises` → Settings → Build → Variables and secrets**:

| Variable | Purpose | Value / Example |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL, sitemap, OG & JSON-LD base URL | `https://kaamantienterprises.kaamanti.workers.dev` (update when custom domain is active) |
| `NEXT_PUBLIC_ALLOW_INDEXING` | Set `"false"` on staging/preview builds | `true` (production) / `false` (staging) |
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | Enquiry delivery key for `kaamanti22@gmail.com` | `450c23f9-a694-4a79-80c7-9bd9cceca2ee` |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Optional Google Analytics 4 ID | `G-XXXXXXXXXX` |
| `NEXT_PUBLIC_GSC_VERIFICATION` | Optional Google Search Console verification code | Meta tag content token |
| `NEXT_PUBLIC_BING_VERIFICATION` | Optional Bing Webmaster verification code | Meta tag content token |
| `NODE_VERSION` | Node runtime for build | `20` |

Optional Worker runtime secrets (under **Settings → Variables and secrets → Runtime**):
- `ALLOW_INDEXING`: set `"false"` on preview Workers to add `X-Robots-Tag: noindex, nofollow`.
- `TURNSTILE_SECRET_KEY`: optional Cloudflare Turnstile server-side verification key.
- `ENQUIRY_WEBHOOK_URL`: optional server-side webhook URL to receive validated enquiries directly from the Worker.

---

## 2. Build & Deploy Commands

- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy`

---

## 3. Connecting Your Custom Domain (When Purchased)

1. Add your purchased domain (e.g., `kaamantienterprises.in` or `kaamantienterprises.com`) to Cloudflare DNS and update your registrar's nameservers to Cloudflare.
2. In **Workers & Pages → `kaamantienterprises` → Settings → Domains & Routes → Add → Custom domain**, add both `kaamantienterprises.in` and `www.kaamantienterprises.in` (or your `.com` domain).
3. Update `NEXT_PUBLIC_SITE_URL` in Cloudflare Build Variables to your canonical domain (e.g., `https://kaamantienterprises.in`) and trigger a rebuild so `sitemap.xml`, `robots.txt`, canonical tags, Open Graph URLs, and JSON-LD structured data all point to your new domain automatically.

### Redirecting the Old `workers.dev` URL to Your Custom Domain

Once your custom domain is verified and live:
1. In Cloudflare Dashboard → **Account / Domain Rules → Redirect Rules** (or inside `worker/index.ts`), create a **301 Permanent Redirect** rule matching hostname `kaamantienterprises.kaamanti.workers.dev` → `https://kaamantienterprises.in${uri.path}` (preserving paths).
2. Or disable `workers.dev` under **Settings → Domains & Routes** once traffic is cut over.
3. Submit your updated `https://<your-domain>/sitemap.xml` inside **Google Search Console** and **Bing Webmaster Tools**.
