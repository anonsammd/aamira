import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  Factory,
  Hotel,
  MapPin,
  Route,
  ShieldCheck,
  SunMedium,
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
import { JaipurThermalHospitalityEstimator } from "@/components/locations/JaipurThermalHospitalityEstimator";

const loc = getLocationBySlug("jaipur")!;

export const metadata = buildMetadata({
  title: loc.seoTitle,
  description: loc.seoDescription,
  imageAlt: loc.heroImageAlt,
  path: `/locations/${loc.slug}`,
  keywords: [loc.primaryKeyword, ...loc.secondaryKeywords],
  ogImage: loc.heroImage || undefined,
});

const NH48_STOPS = [
  { label: "Gurugram HQ", sub: "Engineering, BOQ & Director Desk" },
  { label: "Bhiwadi / Neemrana", sub: "Industrial NH-48 Belt" },
  { label: "Kukas & Amer Rd", sub: "Wedding Resorts & Hotels" },
  { label: "Sitapura / Bagru / MWC", sub: "RIICO PEB & FM2 Warehouses" },
];

export default function JaipurLocationPage() {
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

      {/* 1. ROYAL SANDSTONE HERITAGE HERO */}
      <section className="bg-[#faf5ec] pt-24 pb-12 text-[#1f1916] sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#9e4b2e]/20 pb-4">
            <Link
              href="/locations"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#9e4b2e] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> All Service Locations
            </Link>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#c89a3c]/45 bg-[#fffdf9] px-3.5 py-1 text-[11px] font-bold text-[#9e4b2e]">
              <Hotel className="h-3.5 w-3.5" /> {loc.badge}
            </span>
          </div>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9e4b2e]">
                Rajasthan &bull; NH-48 Direct Mobilization
              </p>
              <h1 className="font-display text-3xl font-semibold leading-tight text-[#1f1916] sm:text-5xl lg:text-[3.3rem]">
                {loc.h1}
              </h1>
              <div className="h-[2px] w-24 bg-[#c89a3c]" />
              <p className="max-w-2xl text-sm leading-relaxed text-[#463a33] sm:text-lg">
                {loc.heroSummary}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="#jaipur-planner"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1f1916] px-6 py-3 text-xs font-bold text-[#f3d9a2] transition-colors hover:bg-[#9e4b2e] hover:text-white"
                >
                  Open Climate &amp; Asset Planner <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="#local-quote"
                  className="inline-flex items-center gap-2 rounded-full border border-[#9e4b2e] bg-white px-6 py-3 text-xs font-bold text-[#9e4b2e] hover:bg-[#9e4b2e] hover:text-white"
                >
                  Request Jaipur Quote
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] max-h-[460px] w-full overflow-hidden rounded-t-[6rem] rounded-b-3xl border-2 border-[#c89a3c]/45 bg-white p-2 shadow-[0_24px_60px_-24px_rgba(31,25,22,0.28)]">
                <div className="relative h-full w-full overflow-hidden rounded-t-[5.5rem] rounded-b-2xl">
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
            </div>
          </div>

          {/* 2. PULL-QUOTE EXECUTIVE SUMMARY */}
          <div className="mt-10 rounded-3xl border border-[#c89a3c]/35 bg-[#1f1916] p-6 text-[#faf5ec] sm:p-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#e0b868]">
              Executive Summary &bull; {loc.regionLabel}
            </p>
            <p className="mt-2 font-display text-lg leading-relaxed text-[#fffdf9] sm:text-xl">
              {loc.geoAnswerBlock}
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/15 pt-5 sm:grid-cols-4">
              {loc.highlights.map((h) => (
                <div key={h.label}>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#e0b868]">
                    {h.label}
                  </div>
                  <div className="font-display text-xl font-bold text-white">{h.value}</div>
                  <div className="text-[11px] text-slate-300">{h.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE JAIPUR THERMAL & HOSPITALITY PLANNER */}
      <section id="jaipur-planner" className="scroll-mt-24 border-y border-[#9e4b2e]/15 bg-white py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <JaipurThermalHospitalityEstimator />
        </div>
      </section>

      {/* 4. DUAL-TRACK: HOSPITALITY VS. RIICO INDUSTRIAL */}
      <section className="bg-[#faf5ec] py-12 text-[#1f1916] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-3xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#9e4b2e]">
              Two Engines Driving Jaipur Growth
            </span>
            <h2 className="font-display text-2xl font-semibold sm:text-4xl">
              {loc.editorialTitle}
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-4 rounded-3xl border border-[#c89a3c]/35 bg-[#fffdf9] p-6 sm:p-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#faf5ec] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#9e4b2e]">
                <Hotel className="h-3.5 w-3.5" /> Track A &bull; Hospitality &amp; Weddings
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#1f1916]">
                Luxury Hotels, Resorts &amp; Column-Free Banquet Halls
              </h3>
              <p className="text-sm leading-relaxed text-[#463a33]">
                {loc.editorialParagraphs[0]}
              </p>
              <Link
                href="/our-services/hotels-hospitality-construction"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#9e4b2e] hover:underline"
              >
                Explore Hospitality EPC <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="space-y-4 rounded-3xl border border-[#1f1916]/15 bg-[#1f1916] p-6 text-[#faf5ec] sm:p-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#9e4b2e]/35 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#f3d9a2]">
                <Factory className="h-3.5 w-3.5" /> Track B &bull; RIICO &amp; Commercial EPC
              </div>
              <h3 className="font-display text-2xl font-semibold text-white">
                Sitapura, Bagru &amp; Mahindra World City PEB Builds
              </h3>
              <p className="text-sm leading-relaxed text-slate-200">
                {loc.editorialParagraphs[1]}
              </p>
              <Link
                href="/our-services/industrial-warehousing"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#e0b868] hover:underline"
              >
                Explore PEB &amp; FM2 Warehousing <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* 5. NH-48 MOBILIZATION STRIP */}
          <div className="mt-8 rounded-3xl border border-[#9e4b2e]/20 bg-white p-6">
            <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9e4b2e]">
              <Route className="h-4 w-4" /> Direct NH-48 Engineering Mobilization Route
            </div>
            <div className="grid gap-3 sm:grid-cols-4">
              {NH48_STOPS.map((stop, idx) => (
                <div
                  key={stop.label}
                  className="relative rounded-2xl border border-[#1f1916]/10 bg-[#faf5ec] p-4"
                >
                  <div className="text-[10px] font-bold text-[#9e4b2e]">STOP 0{idx + 1}</div>
                  <div className="mt-1 font-display text-sm font-semibold text-[#1f1916]">
                    {stop.label}
                  </div>
                  <div className="mt-0.5 text-[11px] text-[#5c4e46]">{stop.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. CORRIDORS + REFERENCE PROJECTS */}
      <section className="bg-white py-12 text-[#1f1916] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 grid gap-4 md:grid-cols-3">
            {loc.corridors.map((c) => (
              <div
                key={c.name}
                className="rounded-2xl border border-[#c89a3c]/30 bg-[#faf5ec] p-6"
              >
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#9e4b2e]">
                  <MapPin className="h-3.5 w-3.5" /> {c.focus}
                </div>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#1f1916]">
                  {c.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#463a33]">{c.assetTypes}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#9e4b2e]">
                Real Execution Proof
              </span>
              <h2 className="mt-1 font-display text-2xl font-semibold sm:text-3xl">
                Hospitality, Industrial &amp; Hospital Benchmarks
              </h2>
            </div>
            <Link
              href="/locations/rajasthan"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#9e4b2e] hover:underline"
            >
              View Rajasthan State Hub <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {featuredProjects.map((p) => (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}`}
                className="group overflow-hidden rounded-3xl border border-[#1f1916]/12 bg-[#fffdf9] shadow-sm transition-all hover:-translate-y-1 hover:border-[#c89a3c] hover:shadow-lg"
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
                  <div className="text-[11px] font-bold text-[#9e4b2e]">
                    {p.location} &bull; {p.status}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#1f1916] group-hover:text-[#9e4b2e]">
                    {p.title}
                  </h3>
                  <p className="line-clamp-2 text-xs text-[#463a33]">{p.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. JDA / RIICO COMPLIANCE TABLE + SERVICES */}
      <section className="border-y border-[#c89a3c]/25 bg-[#faf5ec] py-12 text-[#1f1916] sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-5 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-2xl font-semibold sm:text-3xl">
                JDA, RIICO &amp; Climate Engineering Standards
              </h2>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#9e4b2e]">
                <SunMedium className="h-4 w-4" /> {loc.seismicZone}
              </span>
            </div>
            <div className="overflow-x-auto rounded-2xl border border-[#1f1916]/15 bg-white">
              <table className="w-full min-w-[520px] text-left text-xs sm:text-sm">
                <thead className="bg-[#1f1916] text-[#f3d9a2]">
                  <tr>
                    <th className="px-5 py-4 font-display">Design Pillar</th>
                    <th className="px-5 py-4 font-display">Rajasthan / Jaipur Standard</th>
                    <th className="px-5 py-4 font-display">Lifecycle Benefit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1f1916]/10">
                  {loc.specsTable.map((row) => (
                    <tr key={row.topic}>
                      <td className="px-5 py-4 font-semibold text-[#1f1916]">{row.topic}</td>
                      <td className="px-5 py-4 text-[#463a33]">{row.localStandard}</td>
                      <td className="px-5 py-4 text-slate-600">{row.engineeringImpact}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#463a33]">
              <ShieldCheck className="h-4 w-4 text-[#9e4b2e]" />
              <span>{loc.soilAndWaterNote}</span>
            </div>
          </div>

          <aside className="space-y-4 lg:col-span-4">
            <div className="rounded-3xl border border-[#c89a3c]/40 bg-[#1f1916] p-6 text-[#faf5ec]">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#e0b868]">
                <Compass className="h-4 w-4" /> Related Services &amp; Guides
              </div>
              <ul className="mt-4 space-y-2.5">
                {recommendedServices.map((svc) => (
                  <li key={svc.slug}>
                    <Link
                      href={`/our-services/${svc.slug}`}
                      className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.05] px-3.5 py-2.5 text-xs font-semibold hover:border-[#e0b868]"
                    >
                      <span>{svc.shortTitle} in Jaipur</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#e0b868]" />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-4 border-t border-white/15 pt-4 space-y-2">
                {loc.contextualLinks.map((lnk) => (
                  <Link
                    key={lnk.href}
                    href={lnk.href}
                    className="block text-xs font-semibold capitalize text-[#f3d9a2] underline decoration-[#9e4b2e] underline-offset-4 hover:text-white"
                  >
                    {lnk.label}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* 8. NUMBERED CHAPTER GUIDE */}
      {deepGuide.length > 0 && (
        <section className="bg-white py-12 text-[#1f1916] sm:py-20">
          <div className="mx-auto max-w-6xl space-y-6 px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-semibold sm:text-3xl">
              Complete Construction Planning Guide for Jaipur
            </h2>
            <div className="space-y-5">
              {deepGuide.map((sec, idx) => (
                <article
                  key={sec.heading}
                  className="grid gap-5 rounded-3xl border border-[#c89a3c]/25 bg-[#fffdf9] p-6 sm:p-8 lg:grid-cols-12"
                >
                  <div className="lg:col-span-1">
                    <span className="font-display text-3xl font-bold text-[#9e4b2e]">
                      0{idx + 1}
                    </span>
                  </div>
                  <div className="space-y-3 lg:col-span-11">
                    <h3 className="font-display text-xl font-semibold text-[#1f1916]">
                      {sec.heading}
                    </h3>
                    {sec.paragraphs.map((p) => (
                      <p key={p.slice(0, 32)} className="text-sm leading-relaxed text-[#463a33]">
                        {p}
                      </p>
                    ))}
                    {sec.bullets && (
                      <ul className="grid gap-2.5 border-t border-[#1f1916]/10 pt-4 sm:grid-cols-3">
                        {sec.bullets.map((b) => (
                          <li key={b.slice(0, 20)} className="flex items-start gap-2 text-xs text-[#463a33]">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9e4b2e]" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. QUOTE + FAQS */}
      <section
        id="local-quote"
        className="scroll-mt-24 border-t border-[#c89a3c]/30 bg-[#faf5ec] py-12 sm:py-20"
      >
        <div className="mx-auto grid max-w-6xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-4 lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-widest text-[#9e4b2e]">
              Jaipur &amp; Rajasthan Desk
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#1f1916] sm:text-4xl">
              Start Your Jaipur Hotel, Hospital or RIICO Build
            </h2>
            <p className="text-sm leading-relaxed text-[#463a33]">
              Share your plot location (Kukas, Tonk Road, Ajmer Road, Sitapura, Bagru, or Vaishali Nagar) for an engineering schedule and BOQ review.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {siblingLocations.map((s) => (
                <Link
                  key={s.slug}
                  href={`/locations/${s.slug}`}
                  className="rounded-full border border-[#9e4b2e]/25 bg-white px-3 py-1.5 text-xs font-semibold text-[#1f1916] hover:border-[#9e4b2e] hover:text-[#9e4b2e]"
                >
                  {s.name}
                </Link>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-[#c89a3c]/35 bg-white p-5 shadow-sm sm:p-8 lg:col-span-7">
            <QuoteForm formType="Location Page — Jaipur" />
          </div>
        </div>
      </section>

      <FaqSection
        title="Jaipur Construction, Resort & RIICO FAQs"
        subtitle="Direct answers for hoteliers, wedding resort developers, hospitals, and Sitapura/Bagru industrial promoters."
        faqs={loc.faqs}
        theme="light"
      />

      <SharedCTA />
    </>
  );
}
