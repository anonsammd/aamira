# Aamira Infraventure — Competitive Intelligence, Site Forensic Audit & Next.js SEO/GEO/AEO Blueprint

**Date:** December 14, 2026  
**Target Brand:** Aamira Infraventure Private Limited (`https://aamirainfraventure.com/`) — Gurugram / Delhi NCR  
**Benchmarked Competitors:**
1. **L&T Realty & Larsen & Toubro** (`lntrealty.com` / `larsentoubro.com`)
2. **SOBHA Limited** (`sobha.com`)
3. **M3M India** (`m3mindia.com`)
4. **Raheja Developers** (`raheja.com`)
5. **B.L. Kashyap & Sons Ltd.** (`blkashyap.com` — direct Delhi NCR EPC & civil construction peer)
6. **DLF Limited** (`dlf.in` — regional NCR market-leader reference)

**Tools Used:** Obscura Headless Browser (`v0.2.9` stealth crawler), Reverse Engineer Anything (`rea` Playwright Chromium runtime capture), `claude-seo` (`transport_check.py`, `agentic_check.py`), and live search intelligence.

---

## Executive Summary

Your diagnosis of the current WordPress site (`aamirainfraventure.com`) is 100% validated by runtime telemetry and source inspection:

1. **Extreme Performance Bloat:** In Chromium runtime testing (REA `ev_610b9804`), `/our-services/` took **9,330 ms (9.33s)** just to reach `load` (12.52s total) with **113 HTTP requests** (**36 scripts**, **54 stylesheets**; homepage has **37 scripts** and **62 stylesheets**), loading unused **WooCommerce** (`woocommerce.css`, `select2.css`), **Slider Revolution**, and **Elementor** assets. By comparison, **SOBHA** loads in **1,852 ms (1.85s)** with **41 requests**, and **L&T Corporate (Next.js)** loads in **3,595 ms (3.60s)** with **4 stylesheets** and **0 errors**.
2. **Severe Index Bloat & Demo Contamination:** `wp-sitemap.xml` exposes **59 URLs**, of which **45 are untouched theme demo pages, WooCommerce shop/cart pages, and 2019 dummy blog posts** (e.g., `/team-heathrow-partnership-awards-2019/`, `/old-bridtar-zee-bridge-in-new-york-undergoes-demolition/`, `/history/` claiming a 1909 founding!). Even the live homepage contains **Lorem Ipsum** inside the process tabs (`Etiam justo mi...`), and all **7 real `/project/*` pages** contain Lorem Ipsum descriptions.
3. **Zero SEO, Schema, or GEO/AEO Foundation:**
   - Homepage `<title>` is literally `"aamirainfraventure.com"`, **0 `<h1>` tags**, **0 `<h2>` tags**, **no meta description**, and **0 JSON-LD blocks** site-wide.
   - Missing security headers (`HSTS`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) and unrestricted CSP.
   - Dead `#` links for all social icons in header/footer; **zero `/llms.txt`**, **zero Markdown/AI endpoints**, and **zero FAQ/AEO markup**.
4. **Massive Market Opportunity:** While luxury developers (**Sobha, M3M, DLF**) dominate AI search with `llms.txt`, `FAQPage` + `RealEstateListing` schema, and hyperlocal Delhi NCR landing pages, **B.L. Kashyap (`blkashyap.com`)** — Aamira's closest EPC/contracting competitor in Delhi NCR — has **weak SEO** (no meta description, no canonical, no JSON-LD, title `"blkashyap"`, **9 JS `page-error`s**, broken PHP string in favicon). Migrating to **Next.js (App Router SSR/SSG)** with rich structured data, authentic project case studies, and GEO/AEO architecture will allow Aamira Infraventure to leapfrog direct contracting peers quickly.

---

## Part 1: Forensic Audit of Current Website (`aamirainfraventure.com`)

### 1.1 Technical & Runtime Evidence
| Metric | Current WordPress (`aamirainfraventure.com`) | Impact |
|---|---|---|
| **Chromium Load Time** | **9,330 ms** (`/our-services/`, REA `ev_610b9804`) | Fails Core Web Vitals (LCP > 2.5s), high mobile bounce rate |
| **Asset Weight / Requests** | **113 requests** (`/our-services/`): 36 JS, 54 CSS (Home: 37 JS, 62 CSS) | Render-blocking Elementor + Constrau + WooCommerce + RevSlider |
| **TLS & Security Headers** | TLS 1.3 (valid Let's Encrypt), **Missing HSTS, XFO, nosniff, Referrer-Policy, Permissions-Policy**, weak CSP | Medium/Low security audit findings (`transport_check.py`) |
| **Heading Hierarchy (Home)** | **0 `<h1>`**, **0 `<h2>`**, 39 `<h3>` | Broken semantic hierarchy for Googlebot & screen readers |
| **Titles & Meta Desc** | Home title = `"aamirainfraventure.com"`; no `<meta name="description">` | Poor CTR and topical relevance in SERPs |
| **JSON-LD Structured Data** | **0 schemas** on any page | Ineligible for rich snippets, Knowledge Graph, and AI entity linking |
| **URL & Index Hygiene** | **59 URLs** in `wp-sitemap.xml` — only **14 real** (7 pages + 7 projects), **45 junk/demo URLs** | Dilutes domain authority, signals low quality / thin content |
| **AI & Agent Readiness** | `/llms.txt` = 404, `.md` = 404, no `Content-Signal`, no WebMCP | Invisible to AI discovery catalogs; relies on generic raw HTML |
| **Brand Credibility Bugs** | Homepage Lorem Ipsum tabs; `/history/` claims 1909 founding; `/about-us/` counters show `0 +`; social links point to `#`; `/project/smart-apartment/` hosts Warehouse FM2 Flooring | Severely damages trust with landowners, investors, and institutional clients |

### 1.2 Extracted Real Assets Saved in Workspace
Everything worth preserving from WordPress is now safely backed up locally:
- **Structured JSON:** [aamirainfraventure-content.json](file:///d:/aamirainfraventure/research/our-site/aamirainfraventure-content.json)
- **Clean Content Inventory:** [AAMIRA_EXTRACTED_CONTENT.md](file:///d:/aamirainfraventure/research/our-site/AAMIRA_EXTRACTED_CONTENT.md)
- **Downloaded Media (50 files, ~2.37 MB):** [research/our-site/assets/](file:///d:/aamirainfraventure/research/our-site/assets/)

---

## Part 2: Competitor Benchmark Matrix

All metrics below were directly measured via Obscura, REA (`capture_browser_scenario`), and `claude-seo` (`transport_check.py`, `agentic_check.py`) on 2026-12-14.

| Metric | **Aamira (Current)** | **L&T Corporate** | **L&T Realty** | **SOBHA** | **M3M India** | **Raheja** | **B.L. Kashyap** | **DLF** |
|---|---|---|---|---|---|---|---|---|
| **Domain** | `aamirainfraventure.com` | `larsentoubro.com` | `lntrealty.com` | `sobha.com` | `m3mindia.com` | `raheja.com` | `blkashyap.com` | `dlf.in` |
| **Tech Stack** | WordPress + Elementor + WooCommerce | **Next.js** | **HubSpot CMS** + GSAP + Lenis + Swiper | **WordPress + WP Rocket** + Cloudflare | **Laravel** + Cloudflare + CloudFront + Swiper | Custom HTML/jQuery + CloudFront | WordPress 6.5.15 + Cloudflare | Custom + YouTube embeds + Clarity |
| **Chrome Load (`goto_start`)** | **9,330 ms** | **3,595 ms** | **4,947 ms** | **1,852 ms** | **5,912 ms** | **12,233 ms** | **3,105 ms** | — |
| **HTTP Requests / CSS / JS** | 113 / 54 CSS / 36 JS | 116 / 4 CSS / 21 JS | 67 / 5 CSS / 20 JS | **41 / 8 CSS / 19 JS** | 73 / 5 CSS / 12 JS | 196 / 10 CSS / 12 JS | 70 / 16 CSS / 9 JS | 65 / 11 CSS / 25 JS |
| **Runtime JS Errors** | 0 | **0** | 1 (`SplitText` + CSP) | **0** | 1 (`addEventListener`) | 1 (`SeoCodeList`) | **9 errors** + 404 favicon | — |
| **Security Headers** | Missing HSTS/XFO/nosniff | HSTS + CSP + XFO + nosniff | HSTS + CSP + XFO + nosniff | Missing HSTS/CSP/XFO | **All strong (1 finding)** | TLS 1.2, no HSTS/CSP | Missing HSTS/CSP/XFO | **All strong** |
| **Indexed Sitemap URLs** | 59 (45 junk!) | 1,734 | 348 (228 `/blogs`) | 3 sub-sitemaps + blog | 8 sub-sitemaps | 189 (54 `/images`!) | 19 WP sub-sitemaps | 466 + `/offices/` |
| **JSON-LD Schema** | **None** | Inner pages | Inner pages | **Rich (`FAQPage`, `RealEstateListing`, `ApartmentComplex`, `LocalBusiness`)** | **`ItemList`, `BreadcrumbList`, `LocalBusiness`** | Basic (`Organization`, `WebSite`) | **None** | `CollectionPage`, `Organization`, `BreadcrumbList` |
| **`/llms.txt`** | 404 | 404 | 404 | **Yes (23.4 KB, 300 lines)** | **Yes (6.5 KB, 155 lines)** | 404 | 404 | Listed in `robots.txt` (`Allow: /llms.txt`) |
| **AI Bots in `robots.txt`** | Generic `*` only | Generic `*` | Generic `*` | **14 AI bots explicitly allowed** | Generic `*` | Legacy search bots | `ChatGPT-User` + `*` | **13 AI bots explicitly allowed + `/*.md`!** |

---

## Part 3: Deep-Dive Competitor Breakdown (Pages, SEO Tricks, GEO/AEO & Social Media)

### 1. SOBHA Limited (`sobha.com`) — **Best-in-Class SEO + GEO + AEO Playbook**
- **Speed & Architecture:** Fastest site tested (**1.85s**, only **41 requests**) using Cloudflare CDN + aggressive WP Rocket caching/minification + clean `<link rel="preload">`.
- **Programmatic SEO Tricks:**
  - Dedicated **City Hub Pages** (`/city/flats-in-delhi-ncr/`, `/city/gurugram/`, `/city/greater-noida/`).
  - **Configuration + Micro-Market Landing Pages:** e.g. `/3-bhk-flats-in-gurgaon-for-sale/`, `/flats-in-dwarka-expressway-gurgaon-for-sale/`, `/apartments-on-golf-course-extension-road-gurgaon/`.
  - **Dedicated B2B Contracting & Manufacturing Pages:** `/contracting/` and `/manufacturing/` (highlighting 635,000+ sq ft backward integration and corporate clients like Infosys, Biocon, ITC — **directly relevant to Aamira's EPC/construction positioning!**).
- **AEO & Schema Mastery:** On project & city pages (`/delhi-ncr/sobha-altus-sector-106-gurgaon/`), Sobha pairs **question-phrased H2s** (*"WHAT IS THE STARTING PRICE OF SOBHA ALTUS?"*, *"WHERE IS SOBHA ALTUS LOCATED?"*) with **`FAQPage` + `ApartmentComplex` + `Product` + `RealEstateListing` + `LocalBusiness` + `BreadcrumbList`** JSON-LD.
- **GEO Readiness:** 23.4 KB structured `/llms.txt` + explicit `Allow: /` for 14 AI crawlers (`GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `Claude-SearchBot`, `Claude-User`, `Google-Extended`, `PerplexityBot`, etc.).
- **Social Media Strategy:**
  - LinkedIn (`company/sobhaltd`, **105,000+ followers**): Backward integration case studies, ESG/CSR, corporate contracting wins.
  - YouTube (`@Sobha`), Instagram (`@sobhaltd`), Facebook (`sobhaltd`), X (`@Sobhaltd`): High-production engineering/quality films ("1,456 quality checks"), drone township walkthroughs, HBS case study credibility.

### 2. L&T Realty & Larsen & Toubro (`lntrealty.com` / `larsentoubro.com`) — **Next.js & Content Funnel Benchmark**
- **Tech & UX:**
  - `larsentoubro.com` runs on **Next.js** (3.60s load, only 4 CSS files, 0 JS/console errors, 1,734 indexed pages across `/pressreleases/`, `/news/`, `/leadership/`, `/story/`, `/innovation/`).
  - `lntrealty.com` uses HubSpot + **GSAP + Lenis smooth scroll + Swiper** for high-end editorial luxury motion (note: their custom JS has a `SplitText is not defined` bug and a strict CSP accidentally blocks their GTM script — an easy trap to avoid in Next.js!).
- **SEO & Content Tricks:** Out of 348 URLs on `lntrealty.com`, **228 (65%) are `/blogs/...` educational articles** (*"How to Invest in Real Estate in India"*, *"How Many Residential Properties Can You Own"*), paired with `/buyers-guide` and `/leadership/<name>` E-E-A-T bio pages!
- **Social Media Strategy:**
  - LinkedIn (`company/l-t-realty`, `company/larsen-&-toubro-limited`), Instagram (`@lntrealty.official`), YouTube (`@lntrealtyofficial`, `/LarsenToubroGroup`), Facebook: Focuses on engineering precision, transit-oriented NCR developments (*Green Reserve Noida*, *Aravista Gurugram*), and VR/walkthrough films.

### 3. M3M India (`m3mindia.com`) — **NCR Hyperlocal & Commercial Funnel**
- **SEO & IA Tricks:**
  - Clean segmented XML sitemaps (`sitemap-core`, `sitemap-locations`, `sitemap-residential`, `sitemap-retail`, `sitemap-office`).
  - Micro-market + BHK pages (`/residential-projects/gurugram/3bhk`, `/projects-in-dwarka-expressway`, `/commercial-projects/gurugram`) with **1,333+ words** of unique corridor copy and `ItemList` + `LocalBusiness` JSON-LD.
  - **Segmented Verticals:** Separate discovery hubs for Residential, Retail High-Street, Office, Serviced Apartments, and Leasing — directly mirrors Aamira's Malls / Commercial High Streets / Residential High Streets services!
  - **WhatsApp-First Lead Capture:** Sticky direct `wa.me/919311995812` + project inquiry forms.
- **GEO Readiness:** Published `/llms.txt` (6.5 KB) with explicit Entity Signals and AI-Guidelines.
- **Social Media Strategy:** Instagram (`@M3MIndiaPvtLtd`), LinkedIn (`company/m3m-india-limited`), YouTube (`M3MIndiaLtd`), Facebook (`M3MIndiaLtd`), X (`@M3MIndiaPvtLtd`) — aggressive launch PR, luxury brand partnerships (Jacob & Co.), construction progress tours, and leadership interviews.

### 4. B.L. Kashyap & Sons (`blkashyap.com`) — **Closest EPC / Construction Peer (Direct Win Target)**
- **Positioning:** Pure civil construction & EPC giant headquartered in Jasola, New Delhi (`125+ Million Sq.ft`, `1200 Employees`). Portfolio structured by **sector verticals** (Industrial/Manufacturing Plants, IT Parks/Offices, Residential, Hospitality like Taj/Oberoi, Healthcare like AIIMS/Fortis, Schools like Pathways, Malls like Select Citywalk, Infrastructure like DMRC/IGI Airport).
- **SEO Weaknesses Aamira Can Exploit Immediately:**
  - Homepage `<title>` is `"blkashyap"`, **no meta description**, **no canonical tag**, **no JSON-LD**, **31 images missing `alt`**, `/projects/` and `/expertise/` URLs return **404**, **9 runtime JS errors**, and broken PHP code in favicon URL!
- **Social Media:** LinkedIn (`b-l-kashyap-&-sons-limited`), Instagram (`@blkconstructions`), Facebook (`BLKConstructions`), X (`@BLKConstructs`) — HSE safety milestones, site engineering photos, and structural feats.

### 5. Raheja Developers (`raheja.com`) — **Legacy Architecture (Slow & Unoptimized)**
- **Observations:** Slowest site (**12.23s**, **196 requests**), **163/164 images missing `alt` text**, legacy `.html` URLs, keyword-stuffed meta description, TLS 1.2 without HSTS, and 54 `/images/` files leaked into `sitemap.xml`.
- **What to Borrow:** Clear categorization by asset status (*New Launch / Ready-to-Move / Under Construction*) and segment (*Luxury / Commercial / SCO Plots*) + dedicated leadership desk pages.
- **Social Media:** YouTube (`RahejaDevelopersLtd`), Instagram (`@rahejadevelopers_official`), LinkedIn (`raheja-developers`).

### 6. DLF Limited (`dlf.in`) — **AI Agent & Enterprise Benchmark**
- **Key Takeaway:** Explicitly supports **Markdown endpoints (`/offices/*.md`, `/offices/*/*.md`)** and `/llms.txt` inside `robots.txt` alongside `Allow` rules for every major AI search & training crawler, strong security headers, and a clean interactive inquiry widget (*"Can we help you? -> What are you looking for?"*).

---

## Part 4: Next.js Migration, SEO, GEO & AEO Blueprint for Aamira Infraventure

Because Aamira Infraventure operates across **both B2B EPC/Civil Contracting** (hospitals, industrial pre-fab buildings, DI pipelines, FM2 warehouse flooring, hotels, schools) **and Real Estate/Commercial High-Street Development**, the new Next.js website must bridge **B.L. Kashyap's institutional engineering trust** with **Sobha/M3M/L&T's modern UI, speed, and Delhi NCR SEO/GEO/AEO architecture**.

### 4.1 Recommended Next.js Architecture & Performance Targets
- **Framework:** Next.js 15/16 (App Router) with **Static Site Generation (SSG) + Incremental Static Regeneration (ISR)** so 100% of pages return **complete server-rendered HTML** (crucial for Googlebot, OAI-SearchBot, PerplexityBot, Claude-SearchBot).
- **Target Metrics:**
  - Load / LCP `< 1.5s`, CLS `<= 0.05`, INP `< 100ms` (beating even Sobha's 1.85s!)
  - Zero console/page errors; Next.js `<Image>` (AVIF/WebP) with mandatory descriptive `alt` tags
  - Strict security headers in `next.config.*` (`Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, `Permissions-Policy`, clean CSP allowing GA4/GTM)
  - Smooth, restrained luxury UI motion (GSAP / Framer Motion respecting `prefers-reduced-motion`, zero layout shift)

### 4.2 Recommended Sitemap & Page Structure
1. **`/` (Home)** — Architectural Hero (1 clear `<h1>`), Credibility Strip (`14+ Years Leadership Experience`, `Multi-Sector Execution`, `Delhi NCR & Pan-India`), 3 Execution Pillars, Featured Projects Showcase (with real metrics), Core Sectors Grid (9 verticals), Partnership CTA, Leadership Quote (`Mr. Manish Rai`), Quick RFQ / Quote Form + Sticky WhatsApp CTA.
2. **`/about-us`** — Vision, Mission, Values, Sustainability, Corporate Profile (CIN, Gurugram HQ).
3. **`/leadership`** — Dedicated E-E-A-T authority page for **Mr. Manish Rai (Founder & Director)** with `Person` schema + LinkedIn link (`sameAs`).
4. **`/services`** *(hub)* + **9 Dedicated SEO Service Pages** (replacing the broken Lorem Ipsum pages!):
   - `/services/design-and-build`
   - `/services/construction-consultancy`
   - `/services/renovation-and-expansion`
   - `/services/hospital-healthcare-construction`
   - `/services/hotel-hospitality-construction`
   - `/services/mall-retail-construction`
   - `/services/commercial-high-street-development`
   - `/services/residential-high-street-development`
   - `/services/school-university-construction`
   *(Each page with process steps, technical specs, relevant projects, and 4-6 AEO FAQs with `FAQPage` schema!)*
5. **`/projects`** *(filterable portfolio hub)* + **7+ Dedicated Case Study Pages (`/projects/[slug]`)**:
   - Filterable by Sector (*Healthcare, Hospitality, Industrial & Warehousing, Water & Utilities, Commercial/Retail, Institutional*) and Status.
   - Replace all Lorem Ipsum with structured case-study specs: Client, Location, Scope of Work, Built-up Area / Pipeline Length, Structural Highlights, Timeline, Photo Gallery.
6. **`/delhi-ncr`** *(Hyperlocal Hub — Phase 2 Expansion)* — Dedicated pages targeting high-intent NCR searches (e.g., *"Civil Construction & Turnkey Builder in Gurugram"*, *"Commercial & Industrial Construction Contractor in Delhi NCR & Noida"*).
7. **`/partnership`** — Dedicated conversion flows for **Landowners & Joint Ventures / Investors** and **Architects, Consultants & Institutional Clients**.
8. **`/insights`** *(Clean Blog / Knowledge Hub)* — Replace 2019 dummy posts with authoritative Delhi NCR construction, FM2 flooring, hospital EPC, and turnkey development guides (mirroring L&T Realty's blog engine).
9. **`/contact-us`** — Interactive multi-step / smart Project RFQ form (Project Type, Location, Timeline, Estimated Scale), interactive Gurugram Palm Court map, click-to-call, email, and WhatsApp.

### 4.3 SEO, GEO & AEO Implementation Checklist
- **Rich JSON-LD Schema (`<script type="application/ld+json">` in SSR HTML):**
  - Global: `Organization` + `LocalBusiness` / `GeneralContractor` (Gurugram coordinates, phone, hours, `founder: Person` Manish Rai, `sameAs` social profiles) + `WebSite`.
  - Per Page: `BreadcrumbList`, `Service` (on each of the 9 service pages), `CreativeWork` / `Project` case study markup, and **`FAQPage`** on Home, Services, and Partnership pages.
- **GEO (AI Overviews / ChatGPT Search / Perplexity / Claude) Optimization:**
  - Front-load **40–60 word direct, quotable summary blocks** at the top of each service & company section (e.g., *"Aamira Infraventure Pvt. Ltd. is a Gurugram-based civil construction, turnkey design-build, and infrastructure development company led by Founder & Director Manish Rai..."*).
  - Use clean HTML tables for project specs, service comparisons, and technical capabilities (FM2 flooring tolerances, pre-fab execution timelines).
  - Publish **`/llms.txt`** (following Sobha & M3M's structure) + clean **`/robots.txt`** explicitly welcoming `Googlebot`, `OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`, `Applebot` + **`/sitemap.xml`** + **IndexNow** key for instant Bing/Copilot indexing.
  - Optional Agentic Bonus (matching DLF): expose clean Markdown routes (e.g. `/llms.txt` + `.md` or `Accept: text/markdown` support) so AI agents read Aamira's capabilities with zero noise.
- **Social Media & Off-Page Authority Action Plan:**
  - Create/verify official branded profiles and link them cleanly (replacing `#` placeholders): **LinkedIn Company Page** (highest ROI for B2B EPC/landowners), **YouTube** (site progress & walkthrough videos — strongest correlation `~0.74` with AI citations), **Instagram** (project reels & site milestones), and **Google Business Profile** for *703 Palm Court, Mehrauli Road, Gurugram*.
- **301 Redirect Map (Mandatory for Migration):**
  - `/our-services/` -> `/services` (or keep `/our-services` canonical)
  - `/project/smart-apartment/` -> `/projects/warehouse-fm2-flooring-polish-work`
  - All 6 other `/project/<slug>/` -> `/projects/<slug>`
  - `/services/`, `/services-v2/`..`v5/` -> `/services`
  - `/home-page-2/`..`6/`, `/landing/` -> `/`
  - `/about-us-v2/` -> `/about-us`
  - `/contact-us-2/`, `/contact-us-3/` -> `/contact-us`
  - `/design-build/`, `/bridge-construction/`, `/renovation-and-expansion/`, `/oil-gas-energy/`, `/construction-consultant/`, `/social-infrastructure/` -> mapped to `/services/*` or `/services`
  - `/shop*`, `/cart*`, `/checkout*`, `/my-account*`, `/sample-page/`, `/history/`, `/hello-world/`, 2019 demo blog posts -> `410 Gone` or `301` to `/`.

---

## Next Steps (Waiting on Your Input)

1. **Share your new/official Logo** (SVG/PNG + any preferred brand colors/fonts — note the current site used `#fed501` gold/yellow accent with dark charcoal, Rajdhani + Lato).
2. **Confirm 3 quick details** before we scaffold the Next.js codebase:
   - Exact spelling on two projects: *"OBERIO Group"* -> **Oberoi Group**, *"HAYAAT Hotel"* -> **Hyatt**, *"Milion Hope Hospital"* -> **Million Hope Hospital**?
   - Real specs/metrics for the 7 existing projects (locations for DI Pipe Line, Warehouse FM2 Flooring, Hyatt Concept Design; approximate sq. ft., year, or key highlights) + any additional Delhi NCR projects you want featured.
   - Real social media URLs (LinkedIn, Instagram, YouTube, Facebook) and WhatsApp business number if different from `+91 75038-15376`.
