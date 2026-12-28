# Prioritized SEO Action Plan — Aamira Infraventure

Based on the live Python audit (`71 / 100`, 56 URLs crawled, 2026-12-26).

## Phase 1: Critical Fixes (Week 1)
- [ ] **[Critical]** Replace corrupt `public/images/services/construction-consultancy.jpg` (currently a 3.4 KB `<!DOCTYPE html>` file) with a valid JPEG/WebP photograph.
- [ ] **[High]** Enable **Always Use HTTPS** in Cloudflare so `http://aamirainfraventure.com/` returns a single-hop `301` redirect to `https://aamirainfraventure.com/` (currently returns `200 OK` and breaks HSTS preload).
- [ ] **[Info]** Add a proxied DNS record for `www.aamirainfraventure.com` and a `301` redirect rule to `https://aamirainfraventure.com`.
- [ ] **[Medium]** Fix MIME/extension mismatches: rename `design-and-build.jpg` (actually AVIF) and `manish-rai.jpg` (actually WebP) or re-encode to true JPEG/WebP and update references.

## Phase 2: High-Impact Improvements (Weeks 2–3)
- [ ] **[High]** Change `openGraph.type` in `src/data/seo.ts` to `input.type ?? "website"` and emit `article:*` tags only on `/insights/[slug]` (currently `og:type="article"` on all 56/56 pages).
- [ ] **[High]** Remove bulk `<meta keywords>` and `article:tag` arrays in `src/data/seo-tags.ts` / `src/data/seo.ts` (currently up to 108 per page; all 56/56 pages have > 60 `<head>` children).
- [ ] **[High]** Shorten `<title>` to ≤ 60 chars on all 28 flagged pages and `<meta description>` to ≤ 158 chars on all 26 flagged pages (start with `/`, `/locations`, `/our-services`, `/turnkey-civil-infrastructure-india`).
- [ ] **[High]** Add `fetchPriority="high"` to the first hero `<Image>` and evaluate `<script type="speculationrules">` for prefetch/prerender (`preload_check.py`: 50/100).
- [ ] **[Medium]** Keep a single static `<h1>` in `HomeHero.tsx` outside the slide conditional.
- [ ] **[Medium]** Remove duplicate `Organization`/`WebSite` declarations in `aioseoGraphJsonLd()` on the homepage and trim `WebPage.keywords`.

## Phase 3: Content & Performance Optimization (Month 2)
- [ ] **[High]** Investigate 359–508.6 KB HTML payloads and 2–6s live TTFB on `/our-services/*` (`renovation-and-expansion`: 6,208 ms, 508.6 KB).
- [ ] **[Medium]** Batch-convert the 4 largest raster images (`malls.jpg` 416 KB, `gd-hotel-construction-03.jpg` 324 KB, `grand-dreams-site.png` 320 KB, `renovation-and-expansion.jpg` 303 KB) to WebP/AVIF via `sharp`.
- [ ] **[Medium]** Change `DelayedQuoteModal` from a 4s timer to scroll-depth / exit-intent trigger.
- [ ] **[Low]** Set `poweredByHeader: false` in `next.config.ts` and deploy a Report-Only `Content-Security-Policy` header.
- [ ] **[Low]** Align `RS Healthcare UG+6 Hospital` vs `Million Hope Hospital` naming across hero, projects, and `llms.txt`.

## Phase 4: Monitoring & Iteration (Ongoing)
- [ ] Configure Google API credentials (`google_auth.py`) to collect live CrUX, GSC, GA4, and un-throttled PageSpeed Insights metrics.
- [ ] Re-run `crawl_aamira.py`, `transport_check.py`, and `audit_assets.py` after each major deployment.
