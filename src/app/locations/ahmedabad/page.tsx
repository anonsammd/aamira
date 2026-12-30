import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  Factory,
  Hospital,
  Hotel,
  MapPin,
  ShieldCheck,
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
import { ArchitecturalFrame } from "@/components/brand/ArchitecturalFrame";
import { FaqSection } from "@/components/sections/FaqSection";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { SharedCTA } from "@/components/sections/SharedCTA";
import { JsonLd } from "@/components/sections/JsonLd";
import { AhmedabadGidcComplianceTool } from "@/components/locations/AhmedabadGidcComplianceTool";

const loc = getLocationBySlug("ahmedabad")!;

export const metadata = buildMetadata({
  title: `${loc.seoTitle} | Aamira`,
  description: loc.seoDescription,
  imageAlt: loc.heroImageAlt,
  path: `/locations/${loc.slug}`,
  keywords: [
    loc.primaryKeyword,
    "Aamira Ahmedabad",
    "Aamira construction company in Ahmedabad",
    "construction company in Ahmedabad",
    "turnkey construction company Ahmedabad",
    "EPC contractor Ahmedabad",
    "PEB warehouse builder Ahmedabad",
    "hospital construction company Ahmedabad",
    "hotel construction company Ahmedabad",
    "commercial construction company Ahmedabad",
    "civil contractor Ahmedabad",
    "factory construction Sanand GIDC",
    "PMC consultant Ahmedabad",
    "building renovation contractor Ahmedabad",
    ...loc.secondaryKeywords,
  ],
  ogImage: loc.heroImage || undefined,
});

const QUADRANTS = [
  {
    code: "01",
    icon: Factory,
    title: "PEB Warehouses & Auto/Pharma Factories",
    detail:
      "Turnkey IS 800 clear-span PEB sheds, M30+ truck aprons, dock leveler pits, and TR34 FM2 superflat flooring across GIDC Sanand, Changodar, Bavla, and Aslali.",
    href: "/our-services/industrial-warehousing",
  },
  {
    code: "02",
    icon: Building2,
    title: "Commercial High Streets & Corporate Offices",
    detail:
      "Grade-A offices, DGU structural glazing, ACP facades, and parking-optimized floor plates along SG Highway, Prahlad Nagar, and Sindhu Bhavan Road.",
    href: "/our-services/commercial-high-streets",
  },
  {
    code: "03",
    icon: Hospital,
    title: "NABH-Ready Hospitals & Medical Centers",
    detail:
      "Seismic Zone-III (I = 1.5) ductile RCC frames with 4.0m–4.5m OT/ICU heights, stretcher-lift cores, and pre-coordinated medical gas risers.",
    href: "/our-services/hospitals-healthcare-construction",
  },
  {
    code: "04",
    icon: Hotel,
    title: "Business Hotels & Banquet Infrastructure",
    detail:
      "Acoustic guestroom blocks, column-free banquet transfer beams, cool-roof thermal insulation, and single-window MEP commissioning.",
    href: "/our-services/hotels-hospitality-construction",
  },
];

export default function AhmedabadLocationPage() {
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

      {/* 1. SWISS-GRID MODERNIST ARCHITECTURAL HERO */}
      <section className="bg-white pt-24 pb-10 text-[#0d1526] sm:pt-32 lg:pt-36">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="border border-[#0d1526]">
            {/* Top Utility Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0d1526] bg-[#f8f7f3] px-5 py-3">
              <Link
                href="/locations"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-[#0d1526] hover:text-[#9a6e04]"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Locations Index
              </Link>
              <div className="flex flex-wrap gap-2">
                {loc.authorities.map((a) => (
                  <span
                    key={a}
                    className="border border-[#0d1526]/25 bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-[#0d1526]"
                  >
                    {a}
                  </span>
                ))}
              </div>
            </div>

            {/* Hero Main Grid */}
            <div className="grid lg:grid-cols-12">
              <div className="flex flex-col justify-between gap-6 border-b border-[#0d1526] p-6 sm:p-10 lg:col-span-7 lg:border-b-0 lg:border-r">
                <div className="space-y-4">
                  <div className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#9a6e04]">
                    {loc.badge}
                  </div>
                  <h1 className="font-display text-3xl font-semibold leading-[1.1] text-[#0d1526] sm:text-5xl">
                    {loc.h1}
                  </h1>
                  <p className="max-w-2xl text-sm leading-relaxed text-slate-700 sm:text-base">
                    {loc.heroSummary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href="#gidc-explorer"
                    className="inline-flex items-center gap-2 bg-[#0d1526] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#e6c86b] transition-colors hover:bg-[#1a2b4a]"
                  >
                    Launch GIDC Explorer <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href="#local-quote"
                    className="inline-flex items-center gap-2 border border-[#0d1526] bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#0d1526] hover:bg-[#f8f7f3]"
                  >
                    Tender / BOQ Desk
                  </a>
                </div>
              </div>

              <div className="relative min-h-[260px] lg:col-span-5">
                <Image
                  src={loc.heroImage}
                  alt={loc.heroImageAlt}
                  fill
                  preload
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 border-t border-[#0d1526] bg-[#0d1526]/90 px-5 py-3 text-white">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-[#e6c86b]">
                    {loc.seismicZone}
                  </div>
                  <div className="text-xs text-slate-200">{loc.regionLabel}</div>
                </div>
              </div>
            </div>

            {/* 2. 4-CELL STARK METRICS STRIP */}
            <div className="grid grid-cols-2 divide-x divide-y divide-[#0d1526]/15 border-t border-[#0d1526] lg:grid-cols-4 lg:divide-y-0">
              {loc.highlights.map((h) => (
                <div key={h.label} className="bg-white p-5">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#9a6e04]">
                    {h.label}
                  </div>
                  <div className="mt-1 font-display text-2xl font-bold text-[#0d1526]">
                    {h.value}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-600">{h.detail}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Executive Summary Row */}
          <div className="mt-6 grid gap-6 border border-[#0d1526]/15 bg-[#f8f7f3] p-6 lg:grid-cols-12">
            <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#9a6e04] lg:col-span-3">
              01 / Executive Summary
            </div>
            <div className="space-y-3 lg:col-span-9">
              <p className="text-base font-medium leading-relaxed text-[#0d1526]">
                {loc.geoAnswerBlock}
              </p>
              <div className="grid gap-4 pt-2 sm:grid-cols-2">
                {loc.editorialParagraphs.map((para) => (
                  <p key={para.slice(0, 32)} className="text-xs leading-relaxed text-slate-700 sm:text-sm">
                    {para}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SHARP 2x2 VERTICAL QUADRANTS */}
      <section className="bg-white py-10 text-[#0d1526] sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#9a6e04]">
                02 / Ahmedabad Capabilities
              </div>
              <h2 className="mt-1 font-display text-2xl font-semibold sm:text-3xl">
                {loc.editorialTitle}
              </h2>
            </div>
            <Link
              href="/locations/gujarat"
              className="font-mono text-xs font-bold uppercase tracking-wider text-[#0d1526] underline decoration-[#d4af37] underline-offset-4 hover:text-[#9a6e04]"
            >
              Gujarat State Hub &rarr;
            </Link>
          </div>

          <div className="grid border border-[#0d1526] md:grid-cols-2">
            {QUADRANTS.map((q, idx) => {
              const Icon = q.icon;
              return (
                <Link
                  key={q.code}
                  href={q.href}
                  className={`group flex flex-col justify-between gap-4 p-6 transition-colors hover:bg-[#0d1526] hover:text-white sm:p-8 ${
                    idx < 2 ? "border-b border-[#0d1526]" : ""
                  } ${idx % 2 === 0 ? "md:border-r md:border-[#0d1526]" : ""}`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-[#9a6e04] group-hover:text-[#e6c86b]">
                        /{q.code}
                      </span>
                      <Icon className="h-5 w-5 text-[#0d1526] group-hover:text-[#e6c86b]" />
                    </div>
                    <h3 className="mt-4 font-display text-xl font-semibold">{q.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 group-hover:text-slate-300 sm:text-sm">
                      {q.detail}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#0d1526] group-hover:text-[#e6c86b]">
                    View EPC Scope <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-2 border border-[#0d1526]/15 bg-[#f8f7f3] px-5 py-3.5">
            <span className="mr-2 font-mono text-[10px] font-bold uppercase tracking-widest text-[#9a6e04]">
              All Ahmedabad Services:
            </span>
            {recommendedServices.map((svc) => (
              <Link
                key={svc.slug}
                href={`/our-services/${svc.slug}`}
                className="border border-[#0d1526]/20 bg-white px-3 py-1 text-xs font-semibold text-[#0d1526] transition-colors hover:border-[#0d1526] hover:bg-[#0d1526] hover:text-[#e6c86b]"
              >
                {svc.shortTitle} in Ahmedabad
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE GIDC & SEISMIC ZONE-III TOOL */}
      <section id="gidc-explorer" className="scroll-mt-24 bg-[#f8f7f3] py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AhmedabadGidcComplianceTool />
        </div>
      </section>

      {/* 5. COMPLIANCE MATRIX + MICRO-MARKETS */}
      <section className="bg-white py-12 text-[#0d1526] sm:py-20">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          <div>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#9a6e04]">
                05 / Engineering Standards &amp; Soil Note
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0d1526]">
                <ShieldCheck className="h-4 w-4 text-[#9a6e04]" /> IS 1893 &bull; IS 875 Part 3
              </div>
            </div>

            <div className="overflow-x-auto border border-[#0d1526]">
              <table className="w-full min-w-[540px] text-left text-xs sm:text-sm">
                <thead className="bg-[#0d1526] text-[#e6c86b]">
                  <tr>
                    <th className="px-5 py-4 font-display">Topic</th>
                    <th className="px-5 py-4 font-display">Ahmedabad / Gujarat Code</th>
                    <th className="px-5 py-4 font-display">Client Benefit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#0d1526]/15">
                  {loc.specsTable.map((row) => (
                    <tr key={row.topic}>
                      <td className="px-5 py-4 font-semibold text-[#0d1526]">{row.topic}</td>
                      <td className="px-5 py-4 text-slate-700">{row.localStandard}</td>
                      <td className="px-5 py-4 text-slate-600">{row.engineeringImpact}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 border-l-2 border-[#9a6e04] bg-[#f8f7f3] px-4 py-3 text-xs text-slate-700">
              {loc.soilAndWaterNote}
            </p>
          </div>

          {/* 6. MICRO-MARKET DIRECTORY */}
          <div className="grid border border-[#0d1526]/20 md:grid-cols-3 md:divide-x md:divide-[#0d1526]/20">
            {loc.corridors.map((c) => (
              <div key={c.name} className="bg-[#f8f7f3] p-6">
                <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#9a6e04]">
                  <MapPin className="h-3.5 w-3.5" /> {c.focus}
                </div>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#0d1526]">
                  {c.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{c.assetTypes}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. HORIZONTAL REFERENCE CASE STUDY ROWS */}
      <section className="border-y border-[#0d1526]/15 bg-[#f8f7f3] py-12 text-[#0d1526] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#9a6e04]">
                06 / Reference Portfolio
              </div>
              <h2 className="mt-1 font-display text-2xl font-semibold sm:text-3xl">
                Pan-India Proof Backing Ahmedabad Mobilization
              </h2>
            </div>
            <Link
              href="/projects"
              className="font-mono text-xs font-bold uppercase text-[#0d1526] underline decoration-[#d4af37] underline-offset-4"
            >
              All Projects &rarr;
            </Link>
          </div>

          <div className="divide-y divide-[#0d1526] border border-[#0d1526] bg-white">
            {featuredProjects.map((p) => (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}`}
                className="group grid items-center gap-4 transition-colors hover:bg-[#fcfaf3] md:grid-cols-12"
              >
                <div className="relative h-44 w-full md:col-span-4 md:h-40">
                  <ArchitecturalFrame
                    src={p.image}
                    alt={p.title}
                    label={p.shortTitle}
                    sublabel={p.location}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="h-full w-full"
                  />
                </div>
                <div className="space-y-1.5 p-5 md:col-span-6">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#9a6e04]">
                    {p.location} &bull; {p.status}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#0d1526] group-hover:text-[#9a6e04]">
                    {p.title}
                  </h3>
                  <p className="line-clamp-2 text-xs text-slate-600">{p.summary}</p>
                </div>
                <div className="px-5 pb-5 md:col-span-2 md:pb-0 md:text-right">
                  <span className="inline-flex items-center gap-1 font-mono text-xs font-bold uppercase text-[#0d1526] group-hover:text-[#9a6e04]">
                    Case Study <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. DEEP TECHNICAL GUIDE */}
      {deepGuide.length > 0 && (
        <section className="bg-white py-12 text-[#0d1526] sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#9a6e04]">
                  07 / Technical Guide
                </div>
                <h2 className="mt-1 font-display text-2xl font-semibold sm:text-3xl">
                  Executing Industrial &amp; Commercial Builds in Ahmedabad
                </h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {loc.contextualLinks.map((lnk) => (
                  <Link
                    key={lnk.href}
                    href={lnk.href}
                    className="inline-flex items-center gap-1 text-xs font-semibold capitalize text-[#0d1526] underline decoration-[#d4af37] underline-offset-4 hover:text-[#9a6e04]"
                  >
                    <Compass className="h-3 w-3 text-[#9a6e04]" /> {lnk.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {deepGuide.map((sec, idx) => (
                <article
                  key={sec.heading}
                  className="border border-[#0d1526]/20 bg-[#f8f7f3] p-6 space-y-3"
                >
                  <div className="font-mono text-xs font-bold text-[#9a6e04]">
                    SECTION 0{idx + 1}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#0d1526]">
                    {sec.heading}
                  </h3>
                  {sec.paragraphs.map((p) => (
                    <p key={p.slice(0, 32)} className="text-xs leading-relaxed text-slate-700 sm:text-sm">
                      {p}
                    </p>
                  ))}
                  {sec.bullets && (
                    <ul className="space-y-2 border-t border-[#0d1526]/10 pt-3">
                      {sec.bullets.map((b) => (
                        <li key={b.slice(0, 20)} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9a6e04]" />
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

      {/* 8B. AHMEDABAD COST MATRIX & ESTATE PLAYBOOK */}
      <section className="border-t border-[#0d1526]/15 bg-white py-12 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-3">
            <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#9a6e04]">
              09 / Construction Cost &amp; Specification Ledger
            </div>
            <h2 className="font-display text-2xl font-semibold text-[#0d1526] sm:text-4xl">
              Ahmedabad Construction Cost Benchmarks for Industrial, Commercial, Hospital &amp; Hotel Builds
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Budget planning with a dependable construction company in Ahmedabad depends on soil strata, seismic Zone III detailing, clear-span steel tonnage, MEP intensity, and facade glazing. Below are indicative turnkey planning ranges used by Aamira&apos;s EPC estimation desk across Sanand, Changodar, Bavla, Vatva, Aslali, and SG Highway before locking a site-specific BOQ.
            </p>
          </div>

          <div className="overflow-x-auto border border-[#0d1526]">
            <table className="w-full min-w-[760px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#0d1526] font-mono text-[11px] uppercase tracking-wider text-[#e6c86b]">
                  <th className="border-b border-white/15 px-4 py-3.5">Asset Category</th>
                  <th className="border-b border-white/15 px-4 py-3.5">Typical Structural System</th>
                  <th className="border-b border-white/15 px-4 py-3.5">Key Gujarat Code / Spec</th>
                  <th className="border-b border-white/15 px-4 py-3.5">Target Schedule</th>
                  <th className="border-b border-white/15 px-4 py-3.5">Core Scope Included</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0d1526]/10 bg-white text-slate-700">
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#0d1526]">PEB Warehouse &amp; Logistics Park</td>
                  <td className="px-4 py-3.5">IS 800 clear-span steel portal, M30 dock apron</td>
                  <td className="px-4 py-3.5">TR34 FM2 laser-screed floor, IS 875 wind load</td>
                  <td className="px-4 py-3.5 font-mono text-xs">5–8 months</td>
                  <td className="px-4 py-3.5">Civil pedestals, PEB erection, insulated roofing, turbo vents, fire hydrant ring</td>
                </tr>
                <tr className="bg-[#f8f7f3]">
                  <td className="px-4 py-3.5 font-semibold text-[#0d1526]">Manufacturing Factory Unit</td>
                  <td className="px-4 py-3.5">RCC office block + PEB crane-bay shed</td>
                  <td className="px-4 py-3.5">GIDC norms, EOT crane girders, GPCB ETP pit</td>
                  <td className="px-4 py-3.5 font-mono text-xs">7–12 months</td>
                  <td className="px-4 py-3.5">Machine foundations, heavy industrial slab, utility trenches, electrical substation room</td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#0d1526]">Commercial High-Street / Corporate Office</td>
                  <td className="px-4 py-3.5">Basement + RCC framed flat-slab / beam-slab</td>
                  <td className="px-4 py-3.5">GDCR setbacks, AMC fire NOC, low-E DGU glass</td>
                  <td className="px-4 py-3.5 font-mono text-xs">12–18 months</td>
                  <td className="px-4 py-3.5">Dewatering, waterproofing, ACP/curtain wall facade, lifts, basement ventilation, STP</td>
                </tr>
                <tr className="bg-[#f8f7f3]">
                  <td className="px-4 py-3.5 font-semibold text-[#0d1526]">Multi-Specialty Hospital</td>
                  <td className="px-4 py-3.5">Zone III ductile RCC, 4.2m OT clear height</td>
                  <td className="px-4 py-3.5">NABH spatial norms, MGPS risers, AERB bunker</td>
                  <td className="px-4 py-3.5 font-mono text-xs">14–22 months</td>
                  <td className="px-4 py-3.5">Modular OT civil prep, HVAC cleanroom shafts, medical gas ducts, biomedical drainage</td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#0d1526]">Business Hotel &amp; Banquet Hall</td>
                  <td className="px-4 py-3.5">RCC guestroom tower + PT transfer ballroom</td>
                  <td className="px-4 py-3.5">STC 52 acoustic partitions, NBC fire stairs</td>
                  <td className="px-4 py-3.5 font-mono text-xs">14–20 months</td>
                  <td className="px-4 py-3.5">Mock-up room, commercial kitchen exhaust, sunken wet-area ponding, VRV &amp; interiors</td>
                </tr>
                <tr className="bg-[#f8f7f3]">
                  <td className="px-4 py-3.5 font-semibold text-[#0d1526]">School / University Campus &amp; Renovation</td>
                  <td className="px-4 py-3.5">Modular RCC academic wing or FRP retrofit</td>
                  <td className="px-4 py-3.5">NBC Group B educational safety, NDT audit</td>
                  <td className="px-4 py-3.5 font-mono text-xs">6–14 months</td>
                  <td className="px-4 py-3.5">Classrooms, labs, hostels, barrier-free ramps, structural jacketing, facade upgrades</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                zone: "Sanand GIDC & Auto Cluster",
                scope: "Factory construction, PEB steel sheds, EOT crane girders, CNC machine foundations, heavy-duty industrial floors, and turnkey EPC contractor coordination for OEM and Tier-1 suppliers.",
              },
              {
                zone: "Changodar & Bavla Corridor",
                scope: "Pharmaceutical plant civil work, cleanroom blockwork, Grade-A logistics warehouse construction, TR34 FM2 superflat flooring, dock levellers, and fire-ring infrastructure.",
              },
              {
                zone: "Aslali & Ring Road Logistics Belt",
                scope: "3PL fulfillment centers, cold-storage envelopes, high-bay racking slabs with armored dowel joints, truck apron M30 concrete, and stormwater harvesting pits.",
              },
              {
                zone: "Vatva, Naroda & Odhav Estates",
                scope: "Live-site factory renovation, structural expansion, steel truss reinforcement, roof-sheet replacement, FRP column jacketing, and ETP/STP civil tank construction.",
              },
              {
                zone: "SG Highway & GIFT City Approach",
                scope: "Commercial construction company packages for corporate headquarters, Grade-A office towers, showrooms, DGU curtain-wall glazing, double-height lobbies, and multi-level basement parking.",
              },
              {
                zone: "Prahlad Nagar, Bopal & Sindhu Bhavan",
                scope: "Commercial high-street retail plazas, multi-specialty hospital construction, boutique business hotels, banquet halls, and institutional school buildings delivered with strict noise and dust controls.",
              },
            ].map((item) => (
              <div key={item.zone} className="border border-[#0d1526]/15 bg-[#f8f7f3] p-5">
                <h3 className="font-display text-lg font-semibold text-[#0d1526]">
                  {item.zone}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  {item.scope}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8C. AHMEDABAD SECTOR ENGINEERING DEEP-DIVE */}
      <section className="border-t border-[#0d1526]/15 bg-[#f4f1ea] py-12 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-3">
            <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#9a6e04]">
              10 / Engineering Deep-Dive — Built for Gujarat Conditions
            </div>
            <h2 className="font-display text-2xl font-semibold text-[#0d1526] sm:text-4xl">
              Why Promoters Hire Aamira as Their Turnkey Construction Company in Ahmedabad
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {[
              {
                title: "1. Single-Window Turnkey Design & Build EPC in Ahmedabad",
                body: "Fragmented contracting between civil masons, PEB fabricators, electrical teams, and plumbing vendors routinely causes cost overruns across Ahmedabad industrial estates. As a unified design and build EPC contractor and construction company in Ahmedabad, Aamira synchronizes geotechnical soil testing, structural RCC/PEB drawings, locked BOQ procurement, mill-certified Fe-550D steel, RMC batching audits, MEP shaft coordination, and final handover under one accountable engineering schedule. Clients get milestone-linked billing, S-curve progress tracking, and predictable Total Cost of Ownership (TCO) from excavation to occupancy.",
              },
              {
                title: "2. Seismic Zone III Detailing & Sabarmati Alluvial Soil Foundations",
                body: "Ahmedabad sits in Seismic Zone III with heightened institutional awareness after the 2001 Gujarat earthquake. Aamira's structural and civil contractors enforce IS 1893 lateral-load framing, IS 13920 ductile beam-column joints, confined reinforcement spacing, and strict lap-length supervision. Across deep alluvial sands near SG Highway and expansive pockets toward Bavla and Dholka, our site engineers verify safe bearing capacity through borehole SPT logs before choosing isolated footings, combined rafts, or bored cast-in-situ piles with crystalline basement waterproofing.",
              },
              {
                title: "3. Peak-Summer Concreting, Heat Control & Envelope Durability",
                body: "With Ahmedabad summer ambient temperatures crossing 44°C to 46°C, poorly controlled concrete pours suffer rapid moisture loss, plastic shrinkage cracks, and reduced 28-day cube strength. Our turnkey construction teams schedule structural slab pours during cool dawn or night windows, mandate chilled mixing water and retarder admixtures where needed, monitor slump at the chute, and run uninterrupted ponding or membrane curing. For commercial buildings, hotels, and hospitals, we specify reflective high-SRI cool roofs, insulated AAC block masonry, and solar-control low-E DGU glazing to slash HVAC operating loads.",
              },
              {
                title: "4. PEB Warehouse, Factory & TR34 FM2 Flooring Contractor Ahmedabad",
                body: "Modern 3PL operators and manufacturing plants in Sanand, Changodar, and Aslali require precision-level floors for narrow-aisle forklifts and automated racking. Aamira operates as a specialized PEB warehouse construction company and TR34 FM2 laser-screed industrial flooring contractor in Ahmedabad—delivering plate-load compacted sub-bases, vapor barriers, steel-armored dowel construction joints, lithium silicate densification, and diamond polishing. Our PEB fabrication packages align anchor-bolt elevation tolerances, EOT crane runway girders, roof skylight strips, turbo ventilators, and fire hydrant rings cleanly inside one build timeline.",
              },
              {
                title: "5. Hospital, Hotel, School & Commercial Builders in Ahmedabad",
                body: "Beyond industrial construction, Aamira serves healthcare trusts, hospitality investors, educational foundations, and retail developers across Ahmedabad and Gujarat. Our hospital construction company scope integrates NABH-ready patient circulation, modular OT floor heights, medical gas pipeline shafts, AERB-shielded radiology concrete bunkers, and biomedical ETP drainage. For hotel and banquet construction, we deliver column-free ballroom transfer girders, acoustic STC 52 guestroom partitions, commercial kitchen exhaust risers, and 72-hour wet-area waterproofing tests. School and commercial high-street builds follow strict academic and leasing opening dates.",
              },
              {
                title: "6. PMC Consultancy, Building Renovation & Structural Retrofitting",
                body: "For landowners and factory promoters who already hold land or an aging structure, Aamira provides independent construction project management consultancy (PMC) and live-site building renovation in Ahmedabad. Our engineers conduct BOQ estimation audits, contractor bid normalization, NDT rebound hammer and UPV concrete testing, core extraction checks, RCC column jacketing, FRP carbon-fiber wrapping, roof waterproofing rehabilitation, and ACP/glass facade modernization—extending structural service life and commercial rental yield without unnecessary demolition or prolonged operational shutdowns.",
              },
            ].map((item) => (
              <article key={item.title} className="border border-[#0d1526]/15 bg-white p-6 sm:p-7">
                <h3 className="font-display text-lg font-semibold text-[#0d1526] sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  {item.body}
                </p>
              </article>
            ))}
          </div>

          <div className="border border-[#0d1526] bg-[#0d1526] p-6 text-white sm:p-8">
            <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#e6c86b]">
              11 / 6-Gate Quality &amp; EHS Handover Protocol — Gujarat Sites
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { gate: "Gate 01", label: "Soil & Statutory Baseline", detail: "SPT borehole logs, GIDC/AUDA/AMC setback verification, and utility clash check." },
                { gate: "Gate 02", label: "Steel & RMC Verification", detail: "Fe-550D mill test certificates, slump tests at pour, and 7-day / 28-day concrete cube lab reports." },
                { gate: "Gate 03", label: "Sub-Base & Waterproofing", detail: "Plate-load compaction for industrial floors and 72-hour ponding tests on basements and wet areas." },
                { gate: "Gate 04", label: "MEP & Fire-Safety Coordination", detail: "Pressure testing of DI/CI hydrants, MGPS risers, electrical megger checks, and Fire NOC readiness." },
                { gate: "Gate 05", label: "Site EHS & PPE Discipline", detail: "Mandatory helmets, harnesses, barricading, hot-work permits, and daily toolbox safety briefings." },
                { gate: "Gate 06", label: "Snag Closure & As-Built Dossier", detail: "Room-by-room snag register, structural stability certificate, O&M manuals, and key handover." },
              ].map((g) => (
                <div key={g.gate} className="border border-white/15 bg-white/[0.04] p-4">
                  <div className="font-mono text-[11px] font-bold text-[#e6c86b]">{g.gate}</div>
                  <div className="mt-1 font-display text-base font-semibold text-white">{g.label}</div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{g.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. FAQS + QUOTE DESK */}
      <FaqSection
        title="Ahmedabad Construction & GIDC EPC FAQs"
        subtitle="Answers for industrial, logistics, commercial, hospital, and hotel promoters across Ahmedabad & Sanand."
        faqs={loc.faqs}
        theme="light"
      />

      <section
        id="local-quote"
        className="scroll-mt-24 border-t border-[#0d1526]/15 bg-[#f8f7f3] py-12 sm:py-20"
      >
        <div className="mx-auto grid max-w-6xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-4 lg:col-span-5">
            <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#9a6e04]">
              08 / Tender &amp; BOQ Desk
            </div>
            <h2 className="font-display text-2xl font-semibold text-[#0d1526] sm:text-4xl">
              Start Your Ahmedabad Project
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              Submit your estate (Sanand, Changodar, Bavla, Aslali, Vatva, or SG Highway), plot area, and project scope for an engineering review.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {siblingLocations.map((s) => (
                <Link
                  key={s.slug}
                  href={`/locations/${s.slug}`}
                  className="border border-[#0d1526]/20 bg-white px-3 py-1.5 text-xs font-semibold text-[#0d1526] hover:border-[#0d1526] hover:bg-[#0d1526] hover:text-[#e6c86b]"
                >
                  {s.name}
                </Link>
              ))}
            </div>
          </div>
          <div className="border border-[#0d1526] bg-white p-5 sm:p-8 lg:col-span-7">
            <QuoteForm formType="Location Page — Ahmedabad" />
          </div>
        </div>
      </section>

      <SharedCTA />
    </>
  );
}
