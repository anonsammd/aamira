# Aamira Infraventure: master prompt for Antigravity

## 0. Your role and rules

You are a senior Next.js engineer and design lead. Upgrade the existing Aamira Infraventure website (Gurugram construction company). Do not rebuild it from scratch.

- Read `AGENTS.md`, then the relevant guides in `node_modules/next/dist/docs/` before coding. This project uses Next 16.5, React 19, Tailwind 4 and GSAP 3.15.
- Work one phase at a time. After each phase run `npm run lint` and `npm run build`, show me what changed, and wait for my OK.
- Keep all existing URLs, redirects, security headers and SEO data working.
- Never invent projects, clients, reviews, ratings, awards, numbers or certifications. If content is missing, add it to `CONTENT_NEEDED.md`.
- Every animation must work on a phone and respect `prefers-reduced-motion`. Content must stay readable if JavaScript fails.
- Copy the logo files I attach into `public/brand/`.

## 1. Flaws found in the current code

| Priority | Problem | Where |
|---|---|---|
| Critical | Quote form shows success but the lead is never emailed or saved | `src/app/api/quote/route.ts` |
| High | Hero photo is at 50% opacity under a 55–96% navy overlay, so it is barely visible | `HomeHero.tsx`, `.hero-scrim` |
| High | Headline is server-rendered at near-zero opacity and appears only after JavaScript runs | `HomeHero.tsx` |
| High | Hero and service pictures appear to be generated renders, yet alt text presents the hero as Aamira's work | `HomeHero.tsx`, `page.tsx`, service data |
| Medium | H1 changes every 6.5s with no pause control | `HomeHero.tsx` |
| Medium | Two animation libraries (GSAP and Framer Motion). Home page references about 320 KB gzipped of script files | `package.json` |
| Medium | Source photos are 700 KB to 1 MB each | `public/images/services`, `stock` |
| Medium | Sitemap marks most pages as modified on every build | `sitemap.ts` |
| Low | `robots.ts` blocks `/_next/static/media/` | `robots.ts` |
| Low | Project photos are only 640×480, too small for full-screen use | `public/images/projects` |

## 2. Packages

```bash
npm i nodemailer serwist drizzle-orm @neondatabase/serverless
npm i -D drizzle-kit @types/nodemailer @serwist/turbopack esbuild-wasm sharp
npm rm framer-motion   # only after every import is replaced
```

Use only free tools. No email API service, CMS or paid add-on. The only database is Neon free Postgres. No extra validation or CAPTCHA packages.

Use the GSAP already installed (ScrollTrigger, SplitText, Flip). Add no other animation library and no Three.js.

## 3. Phase 1: fix what loses business

**Database (Neon free Postgres, added from the Vercel Marketplace)**

- Use Drizzle ORM. `DATABASE_URL` is server only. Put the schema in `src/db/schema.ts`, the client in `src/db/index.ts`, and commit migrations.
- Create only a `leads` table now: id, the form fields, `email_sent` boolean, `status` default `new`, `created_at`.
- Pick the Singapore region and run the API function in `sin1`, next to the database.
- Do not query the database on public pages yet. They stay static.
- Update the privacy policy to say inquiries are stored.

**Quote form (keep the backend to one route file)**

Flow: form, then Turnstile token, then `POST /api/quote`, then save the lead, then SMTP email from the company mailbox.

- Use `nodemailer` in `src/app/api/quote/route.ts` with `export const runtime = "nodejs"`.
- Env vars (server only unless marked public), also listed in `.env.example`:

```
SMTP_HOST=
SMTP_PORT=465
SMTP_USER=          # full professional email address
SMTP_PASS=          # mailbox or app password
LEAD_TO_EMAIL=
NEXT_PUBLIC_TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=
```

- Port 465 uses `secure: true`; port 587 uses `secure: false` with STARTTLS required. Do not use port 25.
- `from` is `SMTP_USER`, `replyTo` is the visitor's validated email, `to` is `LEAD_TO_EMAIL`.
- **Cloudflare Turnstile:** load its script only on pages with the form, and only when the form is near view. Verify the token on the server at `https://challenges.cloudflare.com/turnstile/v0/siteverify` before sending. Reject missing, failed or reused tokens. Reset the widget after every submit.
- Validate on the server with plain TypeScript: required fields, types, maximum lengths, no line breaks in name or email. Send plain text email so no HTML escaping is needed.
- Add one hidden honeypot field.
- Save the lead first, then send the email and update `email_sent`. Return success if the lead was saved, even if email fails (log the email error). If saving fails but email succeeds, also return success. If both fail, keep the typed data and show WhatsApp and phone buttons. Never log or return the password.
- Add `challenges.cloudflare.com` to any Content Security Policy if one is added later.

**Hero** (`HomeHero.tsx`, `globals.css`)
- Keep the same photo. Remove `opacity-50`, the grid overlay on top of it, and the large right-hand glass card (move its facts to the stats strip).
- Desktop overlay: `linear-gradient(90deg, rgba(6,17,36,.80) 0%, rgba(6,17,36,.50) 40%, rgba(6,17,36,.05) 72%)`.
- Mobile overlay: bottom to top, dark only behind the text. Check text contrast on both.
- Replace the carousel with one static headline. H1: "Turnkey construction company in Gurgaon and Delhi NCR". Supporting line: "Building today, shaping tomorrow."
- Two buttons: "Request a quote" and "See our projects".
- The H1 and image must be visible in the server HTML. No opacity-0 start on either.
- Make the hero a Server Component. Check the current Next docs for the image preload prop.

**Honest images:** label renders "Illustrative image" and remove alt text claiming they are Aamira projects.

## 4. Phase 2: design and motion

**Look:** navy `#0B2249`, gold `#D4AF37`, deep navy `#061124`, limestone `#F8F7F3`. Cinzel for headings, Plus Jakarta Sans for text. Remove JetBrains Mono and most small all-caps labels. The signature element is the logo's gold swoosh, reused as the loader, page transition and section divider. Keep everything else calm.

**Logo intro** (`components/motion/LogoIntro.tsx`)
- Use an inline SVG. If I have not supplied a vector logo, trace `monogram.png` into separate groups (gold A, swoosh, three navy towers, four windows) and show me a preview for approval.
- Sequence: windows light up, towers rise, A slides in, swoosh sweeps and wipes the screen open.
- CSS only, maximum 1.2 seconds, once per session, tap to skip, off for reduced motion.
- The page loads underneath. It must never wait for assets or show a fake percentage.

**Home page order and motion**
1. Hero: visible instantly, gentle image scale only.
2. Stats strip.
3. **Stacked panels:** four key services (hospitals, hotels, malls, design and build) as full-width panels using CSS `position: sticky`; the panel underneath scales down slightly. All nine services stay linked below.
4. **Sideways journey:** the existing five process steps, pinned and scrolled horizontally with ScrollTrigger on desktop. A vertical timeline on mobile.
5. **Giant type:** "Building today, shaping tomorrow" at viewport width, words sliding in from opposite sides with the gold swoosh crossing them.
6. Projects, founder, service corridors, FAQ, quote form.

**Page transitions:** a short gold swoosh wipe (under 400ms) on internal navigation only, never on first load. Prefer the View Transitions support documented for this Next version, with a plain instant change as fallback.

**Smooth scroll:** load Lenis dynamically on desktop pointer devices only. Keep native scrolling on touch.

**Usability:** on mobile, a bottom bar with Call, WhatsApp and Get quote. Make sure it does not cover the floating buttons or the form. Keyboard access and focus trapping for the mobile menu.

## 5. Phase 3: speed

Targets on mobile: LCP under 2.0s, CLS under 0.05, INP under 200ms, Lighthouse performance 90+. Report real numbers before and after. Do not claim a score you did not measure.

- Server Components by default; `"use client"` only on small interactive pieces.
- Lazy load the stacked, sideways and giant-type scripts near the viewport. Reserve their height to avoid layout shift.
- Write a `sharp` script to compress source photos to about 250 KB or less.
- Give every `next/image` a correct `sizes`.
- Animate `transform` and `opacity`. Clean up every GSAP instance with `useGSAP` and `matchMedia`.

## 6. Phase 4: PWA

- `src/app/manifest.ts`: name, short name "Aamira", standalone, theme and background `#061124`.
- Generate 192 and 512 icons plus maskable versions with safe padding, and an Apple touch icon, from the monogram.
- Set up `@serwist/turbopack` following the current Serwist Turbopack docs.
- Add a branded `/offline` page with phone and WhatsApp links.
- Never cache `/api/*`. Pages use network-first so updates show. Do not precache large photos.
- Add a small dismissible install prompt after the visitor scrolls, never on first paint.

## 7. Phase 5: SEO

- One H1 per page, unique title, description and canonical.
- Give each of the nine service pages original, useful content: scope, process, approvals, timelines, FAQs, related projects.
- Project pages become case studies (problem, work done, size, duration, real photos). List missing facts in `CONTENT_NEEDED.md`.
- Keep Organization/GeneralContractor, Service and Breadcrumb JSON-LD and validate it. Do not expect FAQ rich results, and never add fake rating markup.
- Sitemap `lastModified` must be a real content date.
- Remove the `/_next/static/media/` block.
- Link services, projects, insights and the Delhi NCR page to each other in body text.

## 8. Phase 6: deploy

- Add `.vercelignore` with `research/` (keep it out of a public repository too).
- Keep `next.config.ts` redirects and headers. Add env vars in Vercel for Preview and Production.
- Deploy on Vercel Hobby with Neon Free for now. Hobby is for non-commercial use only, so move to Pro (or another host) before the company uses this as its live site.
- Before moving the domain, check every old WordPress URL returns 200 or a permanent redirect.

## 9. Later phase: blog, projects and admin panel (do not build until I ask)

- Now: read insights and projects only through functions in `src/lib/content/`, so the source can change from TS files to the database without touching pages.
- Later: add `posts` and `projects` tables and import the current TS data, keeping the same slugs.
- `/admin` for leads, posts and projects, with a free auth library (Better Auth or Auth.js), no public sign-up, and a session and role check in every server action and route, not only in middleware.
- Store uploaded images in Vercel Blob within its free limits.
- Revalidate the affected pages and sitemap after publishing.
- `/admin` is `noindex` and never cached by the service worker.

## 10. Done means

- A test lead is saved in Neon and arrives in the inbox from the deployed site, and Reply goes to the visitor.
- A request without a valid Turnstile token is rejected.
- The hero photo is clearly visible on a phone and a laptop.
- Tested at 360, 390, 768 and 1440 px with no sideways page scroll.
- Works with reduced motion and with JavaScript disabled.
- Installs as an app and shows the offline page without network.
- Lint and build pass, with a before/after speed table.
