# Full SEO Audit Report — Aamira Infraventure (`aamirainfraventure.com`)

**Audit Date:** 2026-12-26  
**Audit Method:** **Live Python Execution** — `claude-seo` Python scripts (`transport_check.py`, `sitemap_discovery.py`, `fetch_page.py`, `parse_html.py`, `render_page.py`, `page_checks.py`, `preload_check.py`, `content_quality.py`, `seo_updates.py`, `capture_screenshot.py`), plus a custom 56-URL Python crawler (`live-crawl.json`) and Pillow binary image validator (`assets-audit.json`).  
**Business Type:** Pan-India B2B Construction, Turnkey Design & Build EPC & Civil Infrastructure Contractor (HQ: Gurugram, Haryana; Service Area: Pan-India).  
**Limitations:** PageSpeed Insights public API returned HTTP 429 (anonymous rate limit exceeded); no GSC/GA4/CrUX/Moz/Bing API credentials are configured locally; `agentic_check.py` hit an HTTP/3 client error (`UnavailableTraffic`) so `robots.txt`, `llms.txt`, `llms-full.txt`, and 404 probes were verified directly via `curl.exe`.

---

## Executive Summary

**Overall SEO Health Score: `71 / 100`** (Weighted across 7 `seo-audit` categories)

| Category | Weight | Score | Weighted Contribution | Status |
|---|---:|---:|---:|---|
| Technical SEO | 22% | 70 / 100 | 15.40 | HTTP→HTTPS redirect missing |
| Content Quality | 23% | 82 / 100 | 18.86 | Strong (`content_quality.py`: 90) |
| On-Page SEO | 20% | 62 / 100 | 12.40 | Meta bloat & long titles |
| Schema / Structured Data | 10% | 76 / 100 | 7.60 | 0 errors; remove duplicates |
| Performance (CWV) | 10% | 56 / 100 | 5.60 | Slow/heavy `/our-services/*` HTML |
| AI Search Readiness | 10% | 90 / 100 | 9.00 | Live `llms.txt` & AI bots OK |
| Images | 5% | 42 / 100 | 2.10 | **Corrupt `.jpg` found by Pillow** |
| **Total** | **100%** | — | **71 / 100** | **Good — clear high-ROI fixes** |

### Top 5 Issues (Python-Verified)
1. **[Critical] Corrupt image file (`public/images/services/construction-consultancy.jpg`)** — Pillow raised `UnidentifiedImageError`; it is a **3.4 KB HTML document** (`<!DOCTYPE html>\n`, hex `3c21444f43545950452068746d6c3e0a`) saved with a `.jpg` extension.
2. **[High] `http://aamirainfraventure.com/` returns `200 OK` (no HTTPS redirect)** — Confirmed by both `transport_check.py` and `curl.exe`. Breaks HSTS preload eligibility (`meets_preload_requirements: false`).
3. **[High] Keyword & `article:tag` stuffing across all 56/56 live pages** — Hardcoded `og:type="article"` on **56/56 pages**; average **29.2 `<meta keywords>`** and **29.0 `article:tag`** tags per page (**max 108 on `/`**); **56/56 pages** exceed 60 direct `<head>` children (**168 on `/`**).
4. **[High] Overlong `<title>` (28/56 pages) & `<meta description>` (26/56 pages)** — `/` title is 116 chars / desc 298 chars; `/locations` is 107 / 210; `/turnkey-civil-infrastructure-india` is 98 / 181; `/our-services` is 95 / 194.
5. **[High] Heavy HTML payloads & slow TTFB on `/our-services/*`** — Avg live HTML **216.8 KB**, avg response **1,165 ms**. Slowest: `/our-services/renovation-and-expansion` (**508.6 KB, 6,208 ms**), `/our-services/residential-high-streets` (**388.0 KB, 3,385 ms**), `/our-services/hospitals-healthcare-construction` (**474.0 KB, 2,812 ms**). `preload_check.py` scored **50/100**.

### Top 5 Quick Wins
1. Replace `public/images/services/construction-consultancy.jpg` with a real photo and fix extension mismatches on `design-and-build.jpg` (actually AVIF) and `manish-rai.jpg` (actually WebP).
2. Turn on **Always Use HTTPS** in Cloudflare (`http://` → `301 https://`) and add a DNS record + `301` redirect for `www.aamirainfraventure.com`.
3. Change `openGraph.type` to default to `"website"` and remove bulk `<meta keywords>` / `article:tag` arrays in `src/data/seo.ts` & `src/data/seo-tags.ts`.
4. Add `fetchPriority="high"` to the first hero image and add `<script type="speculationrules">` for prefetch/prerender.
5. Trim titles to ≤ 60 chars and descriptions to ≤ 158 chars on the 28 flagged pages, and set `poweredByHeader: false` in `next.config.ts`.

---

## Live Python Findings by Tool

### `transport_check.py` & `sitemap_discovery.py`
- **TLS:** `TLSv1.3`, `TLS_AES_256_GCM_SHA384` (256-bit), issuer Google Trust Services (`WE1`), valid through `2027-02-16` (**51 days left**).
- **Security Headers:** HSTS (`max-age=63072000; includeSubDomains; preload`), `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`. Missing: `Content-Security-Policy` (`Low`).
- **Redirects:**
  - `[High]` `http://aamirainfraventure.com/` → **does NOT redirect** (returns `HTTP 200 OK`).
  - `[Info]` `www.aamirainfraventure.com` → **DNS resolution failed**.
- **Sitemap:** `robots.txt` declares `https://aamirainfraventure.com/sitemap.xml` → `200 OK`, valid `urlset` (**56 URLs**).
- **404 Probe:** `/this-page-should-not-exist-404-probe` → real `404 Not Found` (leaks `x-powered-by: Next.js`).

### Full 56-URL Live Python Crawl (`live-crawl.json`)
| Metric | Value |
|---|---|
| Total sitemap URLs | `56` |
| HTTP `200 OK` | `56 / 56` |
| Canonical mismatches | `0` |
| Pages with `h1_count != 1` | `0` |
| JSON-LD parse errors | `0` |
| Missing / empty `alt` attributes | `0 / 0` |
| Pages with `og:type="article"` | **`56 / 56`** |
| Pages with `<head>` > 60 children | **`56 / 56`** (max `168` on `/`) |
| Pages with `<title>` > 60 chars | **`28 / 56`** (max `116` on `/`) |
| Pages with `<meta description>` > 160 chars | **`26 / 56`** (max `298` on `/`) |
| Avg / Max `<meta keywords>` | `29.2` / **`108`** |
| Avg `article:tag` meta tags | `29.0` (max **`108`**) |
| Avg / Max HTML size | `216.8 KB` / **`508.6 KB`** |
| Avg / Max live response time | `1,165 ms` / **`6,208 ms`** |
| Avg words per page | `2,656` (only `/terms-of-service` < 400: `353` words) |

**Top 5 Keyword-Stuffed Pages:**
1. `/` — `108` keywords, `108` `article:tag`
2. `/locations/gurugram` — `80` keywords, `80` `article:tag`
3. `/locations/delhi` — `80` keywords, `80` `article:tag`
4. `/locations/haryana` — `73` keywords, `72` `article:tag`
5. `/locations/delhi-ncr` — `72` keywords, `72` `article:tag`

**Top 5 Slowest / Heaviest Live Pages:**
1. `/our-services/renovation-and-expansion` — `6,208 ms`, `508.6 KB` (`HIT`)
2. `/our-services/residential-high-streets` — `3,385 ms`, `388.0 KB` (`HIT`)
3. `/our-services/hospitals-healthcare-construction` — `2,812 ms`, `474.0 KB` (`HIT`)
4. `/our-services/hotels-hospitality-construction` — `2,309 ms`, `378.0 KB` (`HIT`)
5. `/our-services/malls-retail-construction` — `2,008 ms`, `359.8 KB` (`HIT`)

### `page_checks.py`, `preload_check.py`, `content_quality.py` (Homepage)
- **`page_checks.py` (45 checks run):** `0 Critical`, `0 High`, `3 Medium` (`title-too-long` 116 chars, `meta-description-too-long` 298 chars, `images-missing-dimensions` 21/23), `1 Low` (`wide-dom-node`: `<head>` has 168 direct children).
- **`preload_check.py`:** Score **`50 / 100`** — 5 preload hints, 0 speculation rules, `fetchpriority_high: 0`, bfcache clean.
- **`content_quality.py`:** `overall_quality: 90`, `filler_score: 0`, `ai_pattern_score: 0`, `information_density: 1.0`, `repetition_score: 65`, `flags: ["repetitive"]`.

### Pillow Binary Image Audit (`assets-audit.json`)
- **Total raster files:** `51` (`7.53 MB` — `.jpg`: 6.71 MB, `.png`: 0.82 MB, `.webp`/`.avif` extension: **0**).
- **Non-raster large files:** `Aamira-Infraventure-Company-Profile.pdf` (3.65 MB), `gd-hotel-construction-progress.mp4` (1.81 MB).
- **`[Critical]` Corrupt file:** `public/images/services/construction-consultancy.jpg` — `3.4 KB` HTML file (`<!DOCTYPE html>`).
- **`[Medium]` Extension/Format Mismatches:**
  - `public/images/services/design-and-build.jpg` — actual format **`AVIF`** (`1200×1500`, 139.1 KB)
  - `public/images/leadership/manish-rai.jpg` — actual format **`WEBP`** (`1086×922`, 51.8 KB)
- **Oversized (> 300 KB):** `malls.jpg` (416.0 KB), `gd-hotel-construction-03.jpg` (323.7 KB), `grand-dreams-site.png` (319.5 KB), `renovation-and-expansion.jpg` (302.7 KB).

### Playwright Screenshots (`capture_screenshot.py`)
- Desktop (`1440×900`): [aamirainfraventure_com_desktop.png](file:///D:/aamirainfraventure/aamirainfraventure.com-audit/screenshots/desktop.png/aamirainfraventure_com_desktop.png)
- Mobile: [aamirainfraventure_com_mobile.png](file:///D:/aamirainfraventure/aamirainfraventure.com-audit/screenshots/mobile.png/aamirainfraventure_com_mobile.png)
- Both render cleanly above the fold with legible contrast, crisp navigation, and a useful sticky mobile CTA bar (`Call`, `WhatsApp`, `Get quote`).

### Google Updates Context (`seo_updates.py --since 2025-01`)
- Ledger last verified `2026-11-10` (**stale: 46 days old** — verify newer updates at https://status.search.google.com/ before attributing recent ranking shifts).

---

## Artifacts Produced
- [audit-data.json](file:///d:/aamirainfraventure/aamirainfraventure.com-audit/audit-data.json)
- [live-crawl.json](file:///d:/aamirainfraventure/aamirainfraventure.com-audit/live-crawl.json)
- [assets-audit.json](file:///d:/aamirainfraventure/aamirainfraventure.com-audit/assets-audit.json)
- [home-raw.html](file:///d:/aamirainfraventure/aamirainfraventure.com-audit/home-raw.html)
- [home-render.json](file:///d:/aamirainfraventure/aamirainfraventure.com-audit/home-render.json)
