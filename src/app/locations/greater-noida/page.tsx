import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  Factory,
  HardHat,
  Layers,
  MapPin,
  ShieldCheck,
  Truck,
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
import { GreaterNoidaPebConfigurator } from "@/components/locations/GreaterNoidaPebConfigurator";

const loc = getLocationBySlug("greater-noida")!;

export const metadata = buildMetadata({
  title: loc.seoTitle,
  description: loc.seoDescription,
  imageAlt: loc.heroImageAlt,
  path: `/locations/${loc.slug}`,
  keywords: [loc.primaryKeyword, ...loc.secondaryKeywords],
  ogImage: loc.heroImage || undefined,
});

const INDUSTRIAL_PHASES = [
  {
    step: "PHASE 01",
    title: "Geotechnical Sub-Base & Plate-Load Prep",
    detail:
      "Flat Yamuna–Hindon alluvial plains around Ecotech, Surajpur, Kasna, and YEIDA demand verified CBR/plate-load compaction before pouring heavy truck aprons and FM2 slabs.",
  },
  {
    step: "PHASE 02",
    title: "Foundations, Anchor Bolts & Clear-Span PEB",
    detail:
      "Precision laser-aligned anchor bolts, IS 800 portal frames, insulated Galvalume roofs, ridge vents, and crane gantry brackets erected on tight industrial milestones.",
  },
  {
    step: "PHASE 03",
    title: "TR34 FM2 Laser-Screed & Silicate Polish",
    detail:
      "Steel-armored dowel joints, high-bay VNA forklift tolerances, lithium/sodium silicate densification, and multi-stage diamond polishing matching our LM Steel Ghaziabad quality.",
  },
  {
    step: "PHASE 04",
    title: "Dock Yards, Fire Ring & Commissioning",
    detail:
      "Recessed hydraulic dock levelers, M30+ container turning aprons, STP/rainwater harvesting, and UP Fire Service hydrant ring handover under one accountable EPC contract.",
  },
];

export default function GreaterNoidaLocationPage() {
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

      {/* 1. INDUSTRIAL STEEL COMMAND HERO */}
      <section className="relative overflow-hidden bg-[#071220] pt-24 pb-12 text-white sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
        <Image
          src={loc.heroImage}
          alt={loc.heroImageAlt}
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover opacity-22"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#071220] via-[#071220]/90 to-[#0d2038]/85" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <Link
              href="/locations"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-[#e6c86b] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Locations Index
            </Link>
            <div className="flex flex-wrap gap-2">
              {loc.authorities.map((a) => (
                <span
                  key={a}
                  className="rounded border border-[#d4af37]/30 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-[#f3dc8f]"
                >
                  {a}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 grid items-end gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#d4af37]">
                <Factory className="h-4 w-4" /> {loc.badge}
              </div>
              <h1 className="font-display text-3xl font-semibold leading-tight sm:text-5xl lg:text-[3.3rem]">
                {loc.h1}
              </h1>
              <p className="max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-lg">
                {loc.heroSummary}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="#peb-configurator"
                  className="btn-gold inline-flex items-center gap-2 rounded-lg px-6 py-3 text-xs font-bold text-[#061124]"
                >
                  Launch PEB Configurator <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="#local-quote"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/[0.04] px-6 py-3 text-xs font-bold text-white hover:border-[#d4af37]"
                >
                  Request Industrial BOQ
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:col-span-4">
              {loc.highlights.map((h) => (
                <div
                  key={h.label}
                  className="rounded-xl border border-white/15 bg-[#0b182c]/85 p-4 backdrop-blur-sm"
                >
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#d4af37]">
                    {h.label}
                  </div>
                  <div className="mt-1 font-display text-xl font-bold text-white">{h.value}</div>
                  <div className="mt-0.5 text-[11px] text-slate-300">{h.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE PEB & FM2 SLAB CONFIGURATOR */}
      <section
        id="peb-configurator"
        className="scroll-mt-24 border-y border-[#d4af37]/25 bg-[#0a1628] py-12 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GreaterNoidaPebConfigurator />
        </div>
      </section>

      {/* 3. HORIZONTAL INDUSTRIAL EXECUTION TIMELINE */}
      <section className="bg-[#f8f7f3] py-12 text-[#0f172a] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#9a6e04]">
                {"// Industrial Delivery Sequence"}
              </span>
              <h2 className="mt-1 font-display text-2xl font-semibold text-[#0b2249] sm:text-4xl">
                Ecotech, Kasna &amp; Jewar Airport Execution Workflow
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-lg border border-[#0b2249]/15 bg-white px-4 py-2 text-xs font-semibold text-[#0b2249]">
              <Truck className="h-4 w-4 text-[#9a6e04]" /> 7–14 Day Site Mobilization
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIAL_PHASES.map((phase) => (
              <div
                key={phase.step}
                className="flex flex-col justify-between rounded-2xl border border-[#0b2249]/12 bg-white p-6 shadow-sm"
              >
                <div>
                  <span className="inline-block rounded bg-[#071220] px-2.5 py-1 font-mono text-[10px] font-bold text-[#e6c86b]">
                    {phase.step}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-[#0b2249]">
                    {phase.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{phase.detail}</p>
                </div>
                <div className="mt-4 h-1 w-12 rounded-full bg-[#d4af37]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CORRIDOR MATRIX + EXECUTIVE ANSWER */}
      <section className="border-y border-[#e2dfd7] bg-white py-12 text-[#0f172a] sm:py-20">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-6">
            <div className="rounded-2xl border-l-4 border-[#d4af37] bg-[#071220] p-6 text-white">
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#e6c86b]">
                Executive Summary &bull; {loc.regionLabel}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-200 sm:text-base">
                {loc.geoAnswerBlock}
              </p>
            </div>
            <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-3xl">
              {loc.editorialTitle}
            </h2>
            {loc.editorialParagraphs.map((para) => (
              <p key={para.slice(0, 32)} className="text-sm leading-relaxed text-slate-700">
                {para}
              </p>
            ))}
          </div>

          <div className="space-y-4 lg:col-span-6">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#9a6e04]">
              <MapPin className="h-4 w-4" /> Priority Greater Noida Zones
            </div>
            {loc.corridors.map((c) => (
              <div
                key={c.name}
                className="rounded-2xl border border-[#0b2249]/12 bg-[#f8f7f3] p-5 transition-colors hover:border-[#d4af37]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-[#0b2249]">{c.name}</h3>
                  <span className="rounded-full bg-[#0b2249] px-3 py-0.5 text-[10px] font-bold text-[#e6c86b]">
                    {c.focus}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{c.assetTypes}</p>
              </div>
            ))}

            <div className="rounded-2xl border border-[#e2dfd7] bg-white p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0b2249]">
                <ShieldCheck className="h-4 w-4 text-[#9a6e04]" /> Geotechnical &amp; Seismic Note
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {loc.seismicZone} — {loc.soilAndWaterNote}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. TWO-TONE TECHNICAL STANDARDS & SERVICE LINKS */}
      <section className="bg-[#f1f4f8] py-12 text-[#0f172a] sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-8">
            <div className="mb-5 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#9a6e04]">
              <Layers className="h-4 w-4" /> Technical Standards Table
            </div>
            <div className="overflow-x-auto rounded-2xl border border-[#0b2249]/15 bg-white">
              <table className="w-full min-w-[520px] text-left text-xs sm:text-sm">
                <thead className="bg-[#071220] text-[#e6c86b]">
                  <tr>
                    <th className="px-5 py-4 font-display">System</th>
                    <th className="px-5 py-4 font-display">IS / TR34 Standard</th>
                    <th className="px-5 py-4 font-display">Operational Impact</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {loc.specsTable.map((row) => (
                    <tr key={row.topic}>
                      <td className="px-5 py-4 font-semibold text-[#0b2249]">{row.topic}</td>
                      <td className="px-5 py-4 text-slate-700">{row.localStandard}</td>
                      <td className="px-5 py-4 text-slate-600">{row.engineeringImpact}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-4">
            <div className="rounded-2xl border border-[#d4af37]/30 bg-[#071220] p-6 text-white">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#e6c86b]">
                <HardHat className="h-4 w-4" /> Services in Greater Noida
              </div>
              <div className="mt-4 space-y-2">
                {recommendedServices.map((svc) => (
                  <Link
                    key={svc.slug}
                    href={`/our-services/${svc.slug}`}
                    className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-xs font-semibold hover:border-[#d4af37] hover:text-[#e6c86b]"
                  >
                    <span>{svc.shortTitle}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#d4af37]" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#0b2249]/12 bg-white p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0b2249]">
                <Compass className="h-4 w-4 text-[#9a6e04]" /> Related Corridors
              </div>
              <ul className="mt-3 space-y-2.5">
                {loc.contextualLinks.map((lnk) => (
                  <li key={lnk.href}>
                    <Link
                      href={lnk.href}
                      className="text-xs font-semibold capitalize text-[#0b2249] underline decoration-[#d4af37]/70 underline-offset-4 hover:text-[#9a6e04]"
                    >
                      {lnk.label}
                    </Link>
                    <p className="text-[11px] text-slate-500">{lnk.context}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. PROOF PROJECTS */}
      <section className="bg-white py-12 text-[#0f172a] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#9a6e04]">
                {"// Verified Execution"}
              </span>
              <h2 className="mt-1 font-display text-2xl font-semibold text-[#0b2249] sm:text-4xl">
                Industrial, School &amp; Hospital Reference Builds
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0b2249] hover:text-[#9a6e04]"
            >
              All Projects <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {featuredProjects.map((p) => (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}`}
                className="group overflow-hidden rounded-2xl border border-[#0b2249]/12 bg-[#f8f7f3] transition-all hover:-translate-y-1 hover:border-[#d4af37] hover:shadow-lg"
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
                <div className="space-y-2 p-5">
                  <div className="font-mono text-[10px] font-bold uppercase text-[#9a6e04]">
                    {p.location} &bull; {p.status}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#0b2249] group-hover:text-[#9a6e04]">
                    {p.title}
                  </h3>
                  <p className="line-clamp-2 text-xs text-slate-600">{p.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. DEEP GUIDE */}
      {deepGuide.length > 0 && (
        <section className="border-t border-[#e2dfd7] bg-[#f8f7f3] py-12 text-[#0f172a] sm:py-20">
          <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-3xl">
              Greater Noida &amp; YEIDA Project Execution Guide
            </h2>
            <div className="grid gap-6 lg:grid-cols-3">
              {deepGuide.map((sec, idx) => (
                <article
                  key={sec.heading}
                  className="flex flex-col space-y-3 rounded-2xl border border-[#0b2249]/12 bg-white p-6"
                >
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#9a6e04]">
                    BRIEF 0{idx + 1}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-[#0b2249]">
                    {sec.heading}
                  </h3>
                  {sec.paragraphs.map((p) => (
                    <p key={p.slice(0, 32)} className="text-xs leading-relaxed text-slate-700 sm:text-sm">
                      {p}
                    </p>
                  ))}
                  {sec.bullets && (
                    <ul className="space-y-2 border-t border-slate-100 pt-3">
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

      {/* 8. QUOTE FORM + FAQS */}
      <section
        id="local-quote"
        className="scroll-mt-24 bg-[#071220] py-12 text-white sm:py-20"
      >
        <div className="mx-auto grid max-w-6xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="rounded-2xl border border-[#d4af37]/30 bg-white p-5 text-[#0f172a] sm:p-8 lg:col-span-7">
            <QuoteForm formType="Location Page — Greater Noida" />
          </div>
          <div className="space-y-5 lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-[#e6c86b]">
              {"// Greater Noida & Jewar Desk"}
            </p>
            <h2 className="font-display text-2xl font-semibold sm:text-4xl">
              Mobilize Your PEB, Factory or Campus Build
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              Share plot location (Ecotech, Kasna, Surajpur, Knowledge Park, Noida Extension, or Yamuna Expressway) for a preliminary engineering and BOQ schedule review.
            </p>
            <div className="pt-2">
              <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-[#e6c86b]">
                Other Active Hubs
              </div>
              <div className="flex flex-wrap gap-2">
                {siblingLocations.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/locations/${s.slug}`}
                    className="rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-white hover:border-[#d4af37] hover:text-[#e6c86b]"
                  >
                    {s.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqSection
        title="Greater Noida Warehouse, PEB & Campus FAQs"
        subtitle="Answers for industrial, logistics, school, hostel, hotel, and hospital promoters in GNIDA & YEIDA."
        faqs={loc.faqs}
        theme="light"
      />

      <SharedCTA />
    </>
  );
}
