import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  Droplets,
  ShieldCheck,
  Sparkles,
  Sun,
} from "lucide-react";
import { LOCATIONS, getLocationBySlug } from "@/data/locations";
import { SERVICES } from "@/data/services";
import { getProjectsBySlugs } from "@/lib/content";
import {
  buildMetadata,
  breadcrumbJsonLd,
  faqJsonLd,
  locationBusinessJsonLd,
} from "@/data/seo";
import { BlueprintRule } from "@/components/motion/MotionPrimitives";
import { ArchitecturalFrame } from "@/components/brand/ArchitecturalFrame";
import { FaqSection } from "@/components/sections/FaqSection";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { SharedCTA } from "@/components/sections/SharedCTA";
import { JsonLd } from "@/components/sections/JsonLd";
import { NoidaSectorAdvisor } from "@/components/locations/NoidaSectorAdvisor";

const loc = getLocationBySlug("noida")!;

export const metadata = buildMetadata({
  title: `${loc.seoTitle} | Aamira`,
  description: loc.seoDescription,
  imageAlt: loc.heroImageAlt,
  path: `/locations/${loc.slug}`,
  keywords: [
    loc.primaryKeyword,
    "Aamira Noida",
    "Aamira construction company in Noida",
    "construction company in Noida",
    "turnkey construction company Noida",
    "commercial construction company Noida",
    "office building construction Noida",
    "hospital construction company Noida",
    "hotel construction company Noida",
    "school construction company Noida",
    "PEB warehouse builder Noida",
    "factory construction Sector 80 Noida",
    "civil contractor Noida",
    "EPC contractor Noida",
    "building renovation contractor Noida",
    "PMC consultant Noida",
    ...loc.secondaryKeywords,
  ],
  ogImage: loc.heroImage || undefined,
});

const NOIDA_ENGINEERING_PLAYBOOKS = [
  {
    code: "01",
    icon: Droplets,
    title: "Yamuna-Belt Basement Dewatering & Shoring",
    body: "Deep 2- and 3-basement IT offices, commercial high streets, and hotels along the Noida Expressway encounter high alluvial groundwater tables. Our civil contractors in Noida deploy geotechnical boreholes, contiguous or secant pile shoring, engineered well-point dewatering, and integral crystalline waterproofing so basements stay dry through peak monsoons.",
    bullets: [
      "SPT & water-table profiling prior to raft excavation",
      "Hydrophilic & PVC waterstops across every construction joint",
      "Third-party slump & 7/28-day cube strength validation",
    ],
  },
  {
    code: "02",
    icon: Sparkles,
    title: "CAQM / GRAP Dust Control & Urban EHS",
    body: "Working inside active Noida sectors—Sector 18, Sector 62, Sector 63, and Sector 142—demands disciplined autumn-winter compliance. As a turnkey construction company in Noida, Aamira keeps active sites operating safely with perimeter green shade nets, anti-smog mist cannons, covered aggregate bays, wheel-wash ramps, and authorized C&D waste manifests.",
    bullets: [
      "Zero unplanned stoppage risk during GRAP Stages I–IV",
      "Dust-sealed partitions for live office & facade renovations",
      "Dedicated site EHS marshal & mandatory PPE governance",
    ],
  },
  {
    code: "03",
    icon: Sun,
    title: "Solar-Control DGU Facades & Low-TCO MEP",
    body: "Office building construction and commercial construction in Noida must balance architectural presence with peak-summer electricity costs. We integrate solar-control DGU structural glazing, thermally broken mullions, ACP cladding, high-efficiency VRF/chiller risers, and UP Fire Service sprinkler loops into a single design-and-build EPC schedule.",
    bullets: [
      "Reduced HVAC tonnage on Expressway glass-facade towers",
      "Coordinated stretcher lifts & medical gas shafts for hospitals",
      "TR34 FM2 laser-screed superflat floors for Phase II / Sec 80 units",
    ],
  },
];

export default function NoidaLocationPage() {
  const featuredProjects = getProjectsBySlugs(loc.featuredProjectSlugs);
  const recommendedServices = SERVICES.filter((s) =>
    loc.recommendedServiceSlugs.includes(s.slug)
  );
  const siblingLocations = LOCATIONS.filter((l) => l.slug !== loc.slug).slice(0, 8);
  const deepGuide = loc.deepGuide ?? [];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Locations", path: "/locations" },
            { name: loc.name, path: `/locations/${loc.slug}` },
          ]),
          locationBusinessJsonLd({
            slug: loc.slug,
            name: loc.name,
            regionLabel: loc.regionLabel,
            description: loc.geoAnswerBlock,
            areaServed: loc.areaServed,
            services: recommendedServices.map((s) => s.title),
          }),
          faqJsonLd(loc.faqs),
        ]}
      />

      {/* 1. LIGHT ARCHITECTURAL EDITORIAL HERO */}
      <section className="bg-blueprint-light relative overflow-hidden pt-24 pb-12 text-[#0b2249] sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0b2249]/12 pb-4">
            <Link
              href="/locations"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#163870] hover:text-[#9a6e04]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> All Service Locations
            </Link>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0b2249]/15 bg-white px-3.5 py-1 text-[11px] font-bold text-[#9a6e04]">
              <Building2 className="h-3.5 w-3.5" /> {loc.badge}
            </div>
          </div>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
                Gautam Buddh Nagar &bull; DND &amp; FNG Corridor
              </p>
              <h1 className="font-display text-3xl font-semibold leading-[1.12] text-[#0b2249] sm:text-5xl lg:text-[3.35rem]">
                {loc.h1}
              </h1>
              <BlueprintRule />
              <p className="max-w-2xl text-sm leading-relaxed text-slate-700 sm:text-lg">
                {loc.heroSummary}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="#sector-advisor"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0b2249] px-6 py-3 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#163870]"
                >
                  Open Sector Advisor <ArrowRight className="h-3.5 w-3.5 text-[#e6c86b]" />
                </a>
                <a
                  href="#local-quote"
                  className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold text-[#061124]"
                >
                  Request Noida Estimate
                </a>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                {loc.authorities.map((auth) => (
                  <span
                    key={auth}
                    className="rounded-md border border-[#0b2249]/15 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0b2249]"
                  >
                    {auth}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#0b2249]/15 bg-white p-2 shadow-[0_24px_60px_-24px_rgba(11,34,73,0.28)]">
                <div className="relative h-full w-full overflow-hidden rounded-2xl">
                  <Image
                    src={loc.heroImage}
                    alt={loc.heroImageAlt}
                    fill
                    preload
                    fetchPriority="high"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {loc.highlights.slice(0, 2).map((h) => (
                  <div
                    key={h.label}
                    className="rounded-2xl border border-[#0b2249]/12 bg-white px-4 py-3"
                  >
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#9a6e04]">
                      {h.label}
                    </div>
                    <div className="mt-0.5 font-display text-lg font-bold text-[#0b2249]">
                      {h.value}
                    </div>
                    <div className="text-[11px] text-slate-600">{h.detail}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE NOIDA SECTOR & AUTHORITY ADVISOR */}
      <section id="sector-advisor" className="scroll-mt-24 border-y border-[#0b2249]/10 bg-white py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <NoidaSectorAdvisor />
        </div>
      </section>

      {/* 3. MAGAZINE EXECUTIVE BRIEF + METRICS */}
      <section className="bg-[#f4f6fa] py-12 text-[#0f172a] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-8">
              <div className="rounded-2xl border-l-4 border-[#0b2249] bg-white p-6 shadow-sm">
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#9a6e04]">
                  Executive Summary &bull; {loc.regionLabel}
                </p>
                <p className="mt-2 text-base font-medium leading-relaxed text-[#0b2249]">
                  {loc.geoAnswerBlock}
                </p>
              </div>
              <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-3xl">
                {loc.editorialTitle}
              </h2>
              {loc.editorialParagraphs.map((para) => (
                <p
                  key={para.slice(0, 32)}
                  className="text-sm leading-relaxed text-slate-700 sm:text-base"
                >
                  {para}
                </p>
              ))}
            </div>

            <aside className="space-y-5 lg:col-span-4">
              <div className="grid grid-cols-2 gap-3">
                {loc.highlights.map((h) => (
                  <div
                    key={h.label}
                    className="rounded-2xl border border-[#0b2249]/12 bg-white p-4 shadow-sm"
                  >
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#9a6e04]">
                      {h.label}
                    </div>
                    <div className="mt-1 font-display text-xl font-bold text-[#0b2249]">
                      {h.value}
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-600">{h.detail}</div>
                  </div>
                ))}
              </div>
              <div className="rounded-2xl border border-[#d4af37]/35 bg-[#0b2249] p-5 text-white">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#e6c86b]">
                  <Compass className="h-4 w-4" /> Noida Core Capabilities
                </div>
                <ul className="mt-3 space-y-2.5">
                  {recommendedServices.map((svc) => (
                    <li key={svc.slug}>
                      <Link
                        href={`/our-services/${svc.slug}`}
                        className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-semibold hover:border-[#d4af37] hover:text-[#e6c86b]"
                      >
                        <span>{svc.shortTitle} in Noida</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#d4af37]" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
          <div className="mt-10 rounded-3xl border border-[#0b2249]/12 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#9a6e04]">
                Active Noida Micro-Markets &amp; Sectors
              </span>
              <span className="text-xs font-semibold text-[#163870]">
                Direct DND &amp; FNG Corridor Mobilization
              </span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {loc.corridors.map((c) => (
                <div
                  key={c.name}
                  className="rounded-2xl border border-[#0b2249]/10 bg-[#f8f9fc] p-4"
                >
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#9a6e04]">
                    {c.focus}
                  </div>
                  <h3 className="mt-1 font-display text-sm font-semibold text-[#0b2249]">
                    {c.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{c.assetTypes}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. VERTICAL ENGINEERING PLAYBOOK */}
      <section className="bg-white py-12 text-[#0f172a] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-3xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#9a6e04]">
              Noida Field Engineering Standards
            </span>
            <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-4xl">
              Three Engineering Disciplines Every Noida Project Needs
            </h2>
          </div>

          <div className="divide-y divide-[#0b2249]/12 rounded-3xl border border-[#0b2249]/12 bg-[#fcfcfd]">
            {NOIDA_ENGINEERING_PLAYBOOKS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.code}
                  className="grid gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
                >
                  <div className="flex items-start gap-4 lg:col-span-5">
                    <span className="font-display text-3xl font-bold text-[#d4af37]">
                      {item.code}
                    </span>
                    <div>
                      <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#163870]">
                        <Icon className="h-3.5 w-3.5 text-[#9a6e04]" /> Technical Protocol
                      </div>
                      <h3 className="mt-1 font-display text-xl font-semibold text-[#0b2249]">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                  <div className="space-y-3 lg:col-span-7">
                    <p className="text-sm leading-relaxed text-slate-700">{item.body}</p>
                    <ul className="grid gap-2 sm:grid-cols-3">
                      {item.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2 rounded-xl border border-[#0b2249]/10 bg-white p-3 text-xs text-slate-700"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9a6e04]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. REAL NCR PROOF + CORRIDOR LINKS */}
      <section className="border-y border-[#e2dfd7] bg-[#f8f7f3] py-12 text-[#0f172a] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#9a6e04]">
                Adjacent Delhi NCR Track Record
              </span>
              <h2 className="mt-1 font-display text-2xl font-semibold text-[#0b2249] sm:text-4xl">
                Executed Proof Behind Our Noida Mobilization
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0b2249] hover:text-[#9a6e04]"
            >
              View Full Portfolio <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {featuredProjects.map((p) => (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}`}
                className="group overflow-hidden rounded-3xl border border-[#0b2249]/12 bg-white shadow-sm transition-all hover:-translate-y-1 hover:border-[#d4af37] hover:shadow-xl"
              >
                <div className="relative h-52 w-full">
                  <ArchitecturalFrame
                    src={p.image}
                    alt={p.title}
                    label={p.shortTitle}
                    sublabel={p.location}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="h-full w-full"
                  />
                </div>
                <div className="space-y-2 p-6">
                  <div className="text-[11px] font-semibold text-[#9a6e04]">
                    {p.location} &bull; {p.status}
                  </div>
                  <h3 className="font-display text-lg font-semibold leading-snug text-[#0b2249] group-hover:text-[#9a6e04]">
                    {p.title}
                  </h3>
                  <p className="line-clamp-2 text-xs leading-relaxed text-slate-600">
                    {p.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. DARK NAVY CONTRAST TECHNICAL COMPLIANCE LEDGER */}
      <section className="bg-blueprint-dark py-12 text-white sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#e6c86b]">
                {loc.seismicZone}
              </span>
              <h2 className="mt-1 font-display text-2xl font-semibold sm:text-3xl">
                NOIDA Authority &amp; Engineering Compliance Ledger
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/30 bg-white/5 px-4 py-1.5 text-xs text-slate-200">
              <ShieldCheck className="h-4 w-4 text-[#e6c86b]" /> Geotechnical Verified
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#d4af37]/30 bg-[#0b2249]/60">
            <table className="w-full min-w-[560px] text-left text-xs sm:text-sm">
              <thead className="border-b border-white/15 bg-[#061124] text-[#e6c86b]">
                <tr>
                  <th className="px-5 py-4 font-display">Focus Area</th>
                  <th className="px-5 py-4 font-display">Regional Standard / Code</th>
                  <th className="px-5 py-4 font-display">Client Asset Benefit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {loc.specsTable.map((row) => (
                  <tr key={row.topic} className="hover:bg-white/[0.03]">
                    <td className="px-5 py-4 font-semibold text-white">{row.topic}</td>
                    <td className="px-5 py-4 text-slate-200">{row.localStandard}</td>
                    <td className="px-5 py-4 text-slate-300">{row.engineeringImpact}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-6 rounded-xl border border-white/10 bg-white/[0.04] p-4 text-xs leading-relaxed text-slate-300">
            <strong className="text-[#e6c86b]">Geotechnical Context:</strong>{" "}
            {loc.soilAndWaterNote}
          </p>
        </div>
      </section>

      {/* 7. DEEP GUIDE WITH STICKY LEFT TABLE OF CONTENTS */}
      {deepGuide.length > 0 && (
        <section className="bg-white py-12 text-[#0f172a] sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <aside className="lg:col-span-4">
              <div className="space-y-5 lg:sticky lg:top-28">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#9a6e04]">
                    In-Depth Buyer Guide
                  </span>
                  <h2 className="mt-1 font-display text-2xl font-semibold text-[#0b2249]">
                    Planning Construction Projects in Noida
                  </h2>
                </div>
                <nav className="space-y-2 rounded-2xl border border-[#0b2249]/12 bg-[#f4f6fa] p-4">
                  {deepGuide.map((sec, idx) => (
                    <a
                      key={sec.heading}
                      href={`#noida-guide-${idx + 1}`}
                      className="flex items-start gap-2.5 rounded-lg px-2 py-1.5 text-xs font-semibold text-[#0b2249] hover:bg-white hover:text-[#9a6e04]"
                    >
                      <span className="text-[#9a6e04]">0{idx + 1}</span>
                      <span>{sec.heading}</span>
                    </a>
                  ))}
                </nav>
                <div className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-5">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#0b2249]">
                    Related NCR &amp; Service Links
                  </div>
                  <ul className="mt-3 space-y-2.5">
                    {loc.contextualLinks.map((lnk) => (
                      <li key={lnk.href}>
                        <Link
                          href={lnk.href}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold capitalize text-[#0b2249] underline decoration-[#d4af37]/70 underline-offset-4 hover:text-[#9a6e04]"
                        >
                          {lnk.label}
                          <ArrowRight className="h-3 w-3 shrink-0 text-[#9a6e04]" />
                        </Link>
                        <p className="mt-0.5 text-[11px] text-slate-600">{lnk.context}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>

            <div className="space-y-6 lg:col-span-8">
              {deepGuide.map((sec, idx) => (
                <article
                  key={sec.heading}
                  id={`noida-guide-${idx + 1}`}
                  className="scroll-mt-28 space-y-4 rounded-3xl border border-[#0b2249]/10 bg-[#f8f9fc] p-6 sm:p-8"
                >
                  <div className="text-xs font-bold uppercase tracking-widest text-[#9a6e04]">
                    Chapter 0{idx + 1}
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#0b2249] sm:text-2xl">
                    {sec.heading}
                  </h3>
                  {sec.paragraphs.map((p) => (
                    <p
                      key={p.slice(0, 32)}
                      className="text-sm leading-relaxed text-slate-700 sm:text-base"
                    >
                      {p}
                    </p>
                  ))}
                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="grid gap-2.5 border-t border-[#0b2249]/10 pt-4 sm:grid-cols-2">
                      {sec.bullets.map((b) => (
                        <li
                          key={b.slice(0, 24)}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9a6e04]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7B. NOIDA COST MATRIX, AUTHORITY COMPLIANCE & DEEP-DIVE */}
      <section className="border-t border-[#e2dfd7] bg-[#f4f6fa] py-12 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-[#9a6e04]">
              Noida Authority &amp; Engineering Matrix
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-4xl">
              Sector-Wise Construction Planning Across Noida Expressway, Sector 62/63, Sector 18 &amp; Phase II
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Executing commercial, hospital, hotel, industrial, and school projects in Noida requires strict alignment with Noida Authority building regulations, UP Fire Service NOC standards, Seismic Zone IV ductile RCC detailing, and CAQM/GRAP winter dust controls. Aamira&apos;s Gurugram HQ engineering desk mobilizes directly across all Noida sectors.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#0b2249]/15 bg-white shadow-sm">
            <table className="w-full min-w-[760px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#0b2249] text-xs font-semibold uppercase tracking-wider text-[#e6c86b]">
                  <th className="px-4 py-3.5">Noida Sector / Zone</th>
                  <th className="px-4 py-3.5">Primary Asset Class</th>
                  <th className="px-4 py-3.5">Structural &amp; Facade Spec</th>
                  <th className="px-4 py-3.5">Key Compliance Focus</th>
                  <th className="px-4 py-3.5">Typical Delivery Model</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0b2249]/10 text-slate-700">
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#0b2249]">Noida Expressway (Sec 125–145)</td>
                  <td className="px-4 py-3.5">IT/Corporate Office, Grade-A Commercial</td>
                  <td className="px-4 py-3.5">Post-tensioned slab, low-E DGU curtain wall</td>
                  <td className="px-4 py-3.5">Noida Authority, IGBC, GRAP Stage I–IV</td>
                  <td className="px-4 py-3.5">Turnkey Design &amp; Build EPC</td>
                </tr>
                <tr className="bg-[#f4f6fa]">
                  <td className="px-4 py-3.5 font-semibold text-[#0b2249]">Sector 62, 63 &amp; 18</td>
                  <td className="px-4 py-3.5">Offices, Retail Plazas, Clinics &amp; Fit-Outs</td>
                  <td className="px-4 py-3.5">RCC frame, ACP cladding, basement retrofit</td>
                  <td className="px-4 py-3.5">UP Fire NOC, night-shift live-site dust barriers</td>
                  <td className="px-4 py-3.5">Renovation, Expansion &amp; PMC</td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#0b2249]">Phase II, Sector 80 &amp; 88</td>
                  <td className="px-4 py-3.5">Manufacturing Factories, PEB Warehouses</td>
                  <td className="px-4 py-3.5">IS 800 PEB portal, TR34 FM2 superflat slab</td>
                  <td className="px-4 py-3.5">UPPCB ETP/STP, hydrant ring, crane load test</td>
                  <td className="px-4 py-3.5">Industrial Civil + PEB Turnkey</td>
                </tr>
                <tr className="bg-[#f4f6fa]">
                  <td className="px-4 py-3.5 font-semibold text-[#0b2249]">Sector 75–79 &amp; 150</td>
                  <td className="px-4 py-3.5">Hospitals, Schools, Hotels &amp; Mixed-Use</td>
                  <td className="px-4 py-3.5">Zone IV ductile RCC, STC 52 acoustic walls</td>
                  <td className="px-4 py-3.5">NABH / NBC Group B / Occupancy Cert.</td>
                  <td className="px-4 py-3.5">Full Civil + MEP Commissioning</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {[
              {
                title: "Commercial & Corporate Office Construction Company in Noida",
                body: "Noida Expressway and Sector 62/63 attract corporate campuses, co-working hubs, and high-street retail plazas that demand maximum carpet-to-super-area efficiency and rapid leasing readiness. As a turnkey commercial construction company in Noida, Aamira delivers deep basement dewatering, diaphragm/secant piling support, wide-bay RCC floor plates, solar-control DGU glazing, basement smoke extraction, EV-ready parking ramps, and fire-safety commissioning on locked BOQ schedules.",
              },
              {
                title: "NABH-Ready Hospital & Healthcare Construction in Noida",
                body: "Healthcare groups across Noida and Gautam Buddha Nagar rely on Aamira for clinical accuracy rather than generic building contracting. Drawing on delivered hospital projects across Bihar and North India, our hospital construction company scope integrates 4.2m modular OT floor heights, medical gas pipeline (MGPS) shafts, HEPA-ready HVAC risers, AERB-shielded radiology concrete bunkers, wide stretcher corridors, and biomedical STP/ETP systems ready for NABH inspection.",
              },
              {
                title: "Hotel, Banquet & Institutional School Construction",
                body: "With rising business hospitality and educational demand in Sector 150, Sector 75–79, and the Expressway belt, Aamira executes luxury hotels, column-free banquet halls, K-12 schools, university academic blocks, and student hostels. Our hotel construction teams engineer PT transfer girders for ballrooms, mock-up rooms, acoustic guestroom walls, and commercial kitchen exhausts, while school campuses follow strict academic-session handover deadlines.",
              },
              {
                title: "Factory, PEB Warehouse & TR34 FM2 Flooring in Noida Phase II",
                body: "Manufacturing and logistics promoters in Sector 80, Phase II, and Sector 88 choose Aamira as their industrial construction company and PEB contractor in Noida. We handle plate-load tested sub-bases, clear-span IS 800 steel portals, heavy machine foundations, EOT crane girders, TR34 FM2 laser-screed superflat concrete flooring with armored dowel joints, lithium silicate densification, diamond polishing, and dock aprons under one EPC timeline.",
              },
              {
                title: "GRAP / CAQM Dust Control & Urban Site Safety in Noida",
                body: "Construction across Noida faces strict winter CAQM and GRAP enforcement. Aamira proactively embeds anti-smog guns, green shade-net enclosures, wheel-wash bays, covered RMC chutes, damp debris handling, and digital air-quality checklists inside site operations—protecting both worker EHS safety and your schedule from avoidable stop-work notices.",
              },
              {
                title: "Building Renovation, Retrofitting & Independent PMC in Noida",
                body: "For operational corporate offices, retail complexes, and factories needing structural expansion or modernization without shutting down, Aamira offers live-site building renovation, NDT rebound hammer/UPV audits, RCC column jacketing, FRP carbon-fiber wrapping, facade glass replacement, and independent PMC consultancy covering BOQ verification, RA bill certification, and QA/QC lab oversight.",
              },
            ].map((item) => (
              <article key={item.title} className="rounded-2xl border border-[#0b2249]/12 bg-white p-6 shadow-sm">
                <h3 className="font-display text-lg font-semibold text-[#0b2249] sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                  {item.body}
                </p>
              </article>
            ))}
          </div>

          <div className="rounded-3xl bg-[#0b2249] p-6 text-white sm:p-9">
            <div className="text-xs font-bold uppercase tracking-widest text-[#e6c86b]">
              Pre-Excavation to Occupancy Certificate (OC) — 5-Step Noida Delivery
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {[
                { n: "01", t: "Site & Soil Audit", d: "SPT borelogs, water-table reading, plot setback & utility check." },
                { n: "02", t: "Design & Value Eng.", d: "Zone IV ductile RCC, clash-free MEP shafts & facade optimization." },
                { n: "03", t: "Locked BOQ Sign-Off", d: "Transparent specs, mill-certified steel & S-curve milestones." },
                { n: "04", t: "QA/QC Execution", d: "7/28-day cube tests, GRAP dust compliance & weekly progress logs." },
                { n: "05", t: "NOC & OC Handover", d: "Fire testing, STP trial, snag closure & as-built dossier delivery." },
              ].map((st) => (
                <div key={st.n} className="rounded-2xl border border-white/15 bg-white/[0.05] p-4">
                  <div className="font-mono text-xs font-bold text-[#e6c86b]">{st.n}</div>
                  <div className="mt-1 font-display text-sm font-semibold">{st.t}</div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{st.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQS + QUOTE DESK */}
      <FaqSection
        title="Noida Construction & EPC FAQs"
        subtitle="Direct answers for commercial, hospital, hotel, school, and warehouse promoters across Noida sectors."
        faqs={loc.faqs}
        theme="light"
      />

      <section
        id="local-quote"
        className="scroll-mt-24 border-t border-[#e2dfd7] bg-white py-12 sm:py-20"
      >
        <div className="mx-auto grid max-w-6xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-4 lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-widest text-[#9a6e04]">
              Noida Engineering Desk
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-4xl">
              Start Your Noida Construction Project
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              Share your sector, plot size, and building scope for a structured BOQ and structural review from our Gurugram-based engineering leadership.
            </p>
            <div className="pt-2">
              <div className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0b2249]">
                Other Regional Service Hubs
              </div>
              <div className="flex flex-wrap gap-2">
                {siblingLocations.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/locations/${s.slug}`}
                    className="rounded-full border border-[#e2dfd7] bg-[#f8f7f3] px-3 py-1.5 text-xs font-semibold text-[#0b2249] hover:border-[#d4af37] hover:text-[#9a6e04]"
                  >
                    {s.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <div className="rounded-3xl border border-[#0b2249]/12 bg-[#f4f6fa] p-5 shadow-sm sm:p-8 lg:col-span-7">
            <QuoteForm formType="Location Page — Noida" />
          </div>
        </div>
      </section>

      <SharedCTA />
    </>
  );
}
