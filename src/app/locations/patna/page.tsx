import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  Droplets,
  Hospital,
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
import { PatnaHospitalReadinessChecker } from "@/components/locations/PatnaHospitalReadinessChecker";

const loc = getLocationBySlug("patna")!;

export const metadata = buildMetadata({
  title: `${loc.seoTitle} | Aamira`,
  description: loc.seoDescription,
  imageAlt: loc.heroImageAlt,
  path: `/locations/${loc.slug}`,
  keywords: [
    loc.primaryKeyword,
    "Aamira Patna",
    "Aamira construction company in Patna",
    "construction company in Patna",
    "turnkey construction company Patna",
    "hospital construction company Patna",
    "hotel construction company Patna",
    "commercial construction company Patna",
    "civil contractor Patna",
    "EPC contractor Patna",
    "PEB warehouse builder Bihta Patna",
    "school construction company Patna",
    "building renovation contractor Patna",
    "PMC consultant Patna",
    ...loc.secondaryKeywords,
  ],
  ogImage: loc.heroImage || undefined,
});

export default function PatnaLocationPage() {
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

      {/* 1. CENTERED CLINICAL MONOGRAPH HERO */}
      <section className="bg-[#0a2a33] pt-24 pb-12 text-white sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/locations"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#e6c86b] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> All Service Locations
            </Link>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/40 bg-white/10 px-3.5 py-1 text-[11px] font-bold text-[#f3dc8f]">
              <Hospital className="h-3.5 w-3.5" /> {loc.badge}
            </span>
          </div>

          <h1 className="mx-auto mt-6 max-w-4xl font-display text-3xl font-semibold leading-tight sm:text-5xl lg:text-[3.25rem]">
            {loc.h1}
          </h1>
          <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-slate-200 sm:text-lg">
            {loc.heroSummary}
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href="#nabh-planner"
              className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold text-[#061124]"
            >
              Launch Hospital Readiness Planner <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="#local-quote"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-xs font-bold text-white hover:border-[#d4af37]"
            >
              Discuss Patna Project
            </a>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 text-left sm:grid-cols-4">
            {loc.highlights.map((h) => (
              <div
                key={h.label}
                className="rounded-2xl border border-white/12 bg-white/[0.06] p-4"
              >
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#e6c86b]">
                  {h.label}
                </div>
                <div className="mt-1 font-display text-xl font-bold text-white">{h.value}</div>
                <div className="mt-0.5 text-[11px] text-slate-300">{h.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. PROOF FIRST: 3 REAL BIHAR HOSPITAL BUILDS */}
      <section className="bg-[#f3f8f7] py-12 text-[#0f172a] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#0a2a33]">
                Real Bihar Track Record &bull; Repeat Client Trust
              </span>
              <h2 className="mt-1 font-display text-2xl font-semibold text-[#0a2a33] sm:text-4xl">
                Three Multi-Specialty Hospital Projects Across Bihar
              </h2>
            </div>
            <Link
              href="/locations/bihar"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0a2a33] hover:text-[#9a6e04]"
            >
              Explore Bihar Hub <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {featuredProjects.map((p) => (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}`}
                className="group overflow-hidden rounded-3xl border border-[#0a2a33]/12 bg-white shadow-sm transition-all hover:-translate-y-1 hover:border-[#d4af37] hover:shadow-xl"
              >
                <div className="relative h-56 w-full">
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
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-[#f3f8f7] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#0a2a33]">
                    {p.status} &bull; {p.location}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#0a2a33] group-hover:text-[#9a6e04]">
                    {p.title}
                  </h3>
                  <p className="line-clamp-3 text-xs leading-relaxed text-slate-600">{p.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. EXECUTIVE SUMMARY + EDITORIAL NARRATIVE */}
      <section className="bg-white py-12 text-[#0f172a] sm:py-20">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-5 lg:col-span-7">
            <div className="rounded-2xl border-l-4 border-[#0a2a33] bg-[#f3f8f7] p-6">
              <div className="text-[11px] font-bold uppercase tracking-widest text-[#9a6e04]">
                Executive Summary &bull; {loc.regionLabel}
              </div>
              <p className="mt-2 text-base font-medium leading-relaxed text-[#0a2a33]">
                {loc.geoAnswerBlock}
              </p>
            </div>
            <h2 className="font-display text-2xl font-semibold text-[#0a2a33] sm:text-3xl">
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
            <div className="rounded-2xl border border-[#0a2a33]/12 bg-[#fcfaf4] p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0a2a33]">
                <Droplets className="h-4 w-4 text-[#9a6e04]" /> Gangetic Soil &amp; Flood-Resilience Note
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                {loc.soilAndWaterNote}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {loc.authorities.map((a) => (
                  <span
                    key={a}
                    className="rounded-full border border-[#0a2a33]/15 bg-white px-3 py-1 text-[11px] font-semibold text-[#0a2a33]"
                  >
                    {a}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-[#0a2a33]/12 bg-[#0a2a33] p-6 text-white">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#e6c86b]">
                <Building2 className="h-4 w-4" /> Turnkey Services in Patna
              </div>
              <div className="mt-4 grid gap-2.5">
                {recommendedServices.map((svc) => (
                  <Link
                    key={svc.slug}
                    href={`/our-services/${svc.slug}`}
                    className="flex items-center justify-between rounded-xl border border-white/12 bg-white/[0.05] px-4 py-3 text-xs font-semibold hover:border-[#d4af37] hover:text-[#e6c86b]"
                  >
                    <span>{svc.shortTitle} Construction in Patna</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#d4af37]" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-[#0a2a33]/12 bg-[#f3f8f7] p-6">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0a2a33]">
                <Compass className="h-4 w-4 text-[#9a6e04]" /> Related Bihar Case Studies &amp; Guides
              </div>
              <ul className="mt-4 space-y-3">
                {loc.contextualLinks.map((lnk) => (
                  <li key={lnk.href} className="border-b border-[#0a2a33]/10 pb-3 last:border-0 last:pb-0">
                    <Link
                      href={lnk.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold capitalize text-[#0a2a33] underline decoration-[#d4af37]/70 underline-offset-4 hover:text-[#9a6e04]"
                    >
                      {lnk.label}
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#9a6e04]" />
                    </Link>
                    <p className="mt-0.5 text-xs text-slate-600">{lnk.context}</p>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* 4. INTERACTIVE NABH HOSPITAL & FLOOD-RESILIENCE PLANNER */}
      <section id="nabh-planner" className="scroll-mt-24 border-y border-[#0a2a33]/10 bg-[#f3f8f7] py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PatnaHospitalReadinessChecker />
        </div>
      </section>

      {/* 5. PATNA CORRIDORS */}
      <section className="bg-white py-12 text-[#0f172a] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 space-y-1">
            <span className="text-xs font-bold uppercase tracking-widest text-[#9a6e04]">
              Active Bihar Micro-Markets
            </span>
            <h2 className="font-display text-2xl font-semibold text-[#0a2a33] sm:text-4xl">
              From Bailey Road &amp; Danapur to Bihta Industrial Belt
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {loc.corridors.map((c, idx) => (
              <div
                key={c.name}
                className="rounded-3xl border border-[#0a2a33]/12 bg-[#f8fbfa] p-6 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0a2a33] text-xs font-bold text-[#e6c86b]">
                    0{idx + 1}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#9a6e04]">
                    {c.focus}
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold text-[#0a2a33] flex items-start gap-2">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#0a2a33]" /> {c.name}
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">{c.assetTypes}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BENCHMARKS TABLE */}
      <section className="border-t border-[#0a2a33]/10 bg-[#f3f8f7] py-12 text-[#0f172a] sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#9a6e04]">
                {loc.seismicZone}
              </span>
              <h2 className="mt-1 font-display text-2xl font-semibold text-[#0a2a33] sm:text-3xl">
                Patna Hospital &amp; Commercial Engineering Benchmarks
              </h2>
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0a2a33]">
              <ShieldCheck className="h-4 w-4 text-[#9a6e04]" /> IS 1893 / NABH Ready
            </div>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-[#0a2a33]/15 bg-white">
            <table className="w-full min-w-[540px] text-left text-xs sm:text-sm">
              <thead className="bg-[#0a2a33] text-[#e6c86b]">
                <tr>
                  <th className="px-5 py-4 font-display">Focus Area</th>
                  <th className="px-5 py-4 font-display">Regional Standard</th>
                  <th className="px-5 py-4 font-display">Asset Protection Impact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {loc.specsTable.map((row) => (
                  <tr key={row.topic}>
                    <td className="px-5 py-4 font-semibold text-[#0a2a33]">{row.topic}</td>
                    <td className="px-5 py-4 text-slate-700">{row.localStandard}</td>
                    <td className="px-5 py-4 text-slate-600">{row.engineeringImpact}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 7. TWO-COLUMN NEWSPAPER DEEP GUIDE */}
      {deepGuide.length > 0 && (
        <section className="bg-white py-12 text-[#0f172a] sm:py-20">
          <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-semibold text-[#0a2a33] sm:text-3xl">
              Planning Hospitals, Hotels, Schools &amp; Bihta Warehouses in Patna
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {deepGuide.map((sec, idx) => (
                <article
                  key={sec.heading}
                  className={`space-y-4 rounded-3xl border border-[#0a2a33]/12 bg-[#f8fbfa] p-6 sm:p-8 ${
                    idx === 0 ? "md:col-span-2" : ""
                  }`}
                >
                  <h3 className="font-display text-xl font-semibold text-[#0a2a33]">
                    {sec.heading}
                  </h3>
                  {sec.paragraphs.map((p) => (
                    <p key={p.slice(0, 32)} className="text-sm leading-relaxed text-slate-700">
                      {p}
                    </p>
                  ))}
                  {sec.bullets && (
                    <ul className="grid gap-2.5 border-t border-[#0a2a33]/10 pt-4 sm:grid-cols-3">
                      {sec.bullets.map((b) => (
                        <li key={b.slice(0, 20)} className="flex items-start gap-2 text-xs text-slate-700">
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

      {/* 7B. PATNA COST MATRIX & ALLUVIAL SOIL PLAYBOOK */}
      <section className="border-t border-[#0a2a33]/10 bg-white py-12 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-[#9a6e04]">
              Patna Technical Planning Matrix
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#0a2a33] sm:text-4xl">
              Patna Construction Specifications for Hospitals, Hotels, Commercial Plazas, Schools &amp; Bihta Warehouses
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              As a specialist construction company in Patna backed by completed hospital delivery across Bihar, Aamira structures every turnkey estimate around Gangetic soil bearing capacity, monsoon water-table depth, Seismic Zone IV ductile detailing, and municipal Fire NOC readiness.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#0a2a33]/15 shadow-sm">
            <table className="w-full min-w-[760px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#0a2a33] text-xs font-semibold uppercase tracking-wider text-[#e6c86b]">
                  <th className="px-4 py-3.5">Project Type in Patna</th>
                  <th className="px-4 py-3.5">Priority Micro-Markets</th>
                  <th className="px-4 py-3.5">Recommended Foundation</th>
                  <th className="px-4 py-3.5">Compliance &amp; Code</th>
                  <th className="px-4 py-3.5">Key Engineering Deliverables</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0a2a33]/10 bg-white text-slate-700">
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#0a2a33]">Multi-Specialty Hospital</td>
                  <td className="px-4 py-3.5">Kankarbagh, Bailey Road, Danapur</td>
                  <td className="px-4 py-3.5">Bored cast-in-situ pile / raft</td>
                  <td className="px-4 py-3.5">NABH, AERB, Zone IV RCC</td>
                  <td className="px-4 py-3.5">Modular OTs, MGPS risers, ICU airflow shafts, stretcher lift core, biomedical STP</td>
                </tr>
                <tr className="bg-[#f3f8f7]">
                  <td className="px-4 py-3.5 font-semibold text-[#0a2a33]">Hotel &amp; Banquet Hall</td>
                  <td className="px-4 py-3.5">Boring Road, Fraser Road, Bailey Road</td>
                  <td className="px-4 py-3.5">Mat raft with basement dewatering</td>
                  <td className="px-4 py-3.5">NBC Part 4, STC 52 acoustics</td>
                  <td className="px-4 py-3.5">Column-free ballroom girder, kitchen exhaust, guestroom mock-up, VRV &amp; interiors</td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#0a2a33]">Commercial High-Street &amp; Retail</td>
                  <td className="px-4 py-3.5">Boring Road, Dakbunglow, Saguna More</td>
                  <td className="px-4 py-3.5">Deep pile-supported podium</td>
                  <td className="px-4 py-3.5">Bihar Building Bye-Laws, PMC</td>
                  <td className="px-4 py-3.5">Double-height showroom glazing, ACP facade, parking ramp, fire hydrant riser</td>
                </tr>
                <tr className="bg-[#f3f8f7]">
                  <td className="px-4 py-3.5 font-semibold text-[#0a2a33]">School, Coaching &amp; Hostel</td>
                  <td className="px-4 py-3.5">Gola Road, Phulwari, Danapur</td>
                  <td className="px-4 py-3.5">Combined footing / raft frame</td>
                  <td className="px-4 py-3.5">NBC Group B, CBSE/ICSE norms</td>
                  <td className="px-4 py-3.5">Wide evacuation stairs, lab utilities, daylight classrooms, academic deadline delivery</td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#0a2a33]">PEB Warehouse &amp; Factory</td>
                  <td className="px-4 py-3.5">Bihta Industrial Area, Fatuha, Didarganj</td>
                  <td className="px-4 py-3.5">Tie-beam pedestals + M30 slab</td>
                  <td className="px-4 py-3.5">IS 800, TR34 FM2 floor</td>
                  <td className="px-4 py-3.5">Clear-span steel portal, laser-screed superflat floor, dock aprons, fire-ring main</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Gangetic Alluvial Soil & Plinth Elevation",
                desc: "Patna's low-lying silty clay and fine sand strata require accurate SPT borehole profiling and elevated plinth levels engineered above local High Flood Levels (HFL). Aamira pairs pile or raft foundations with positive stormwater drainage, anti-floatation checks for basements, and multi-coat crystalline waterproofing so monsoon waterlogging never compromises hospital or commercial basements.",
              },
              {
                title: "Hospital & Healthcare Construction in Patna",
                desc: "Healthcare promoters searching for a hospital construction company in Patna need teams who understand clinical workflow, not just brickwork. Drawing from Aamira's delivered UG+6 Million Hope Pvt. Ltd. Aurangabad, G+3 Shalyam Hospital Gopalganj, and ongoing G+5 RS Healthcare Dehri-on-Son projects, we build 4.2m OT clear heights, positive/negative pressure isolation rooms, oxygen manifold rooms, and radiation-shielded radiology bunkers.",
              },
              {
                title: "Hotels, Banquet Halls & Hospitality EPC",
                desc: "Rising wedding and business travel demand across Patna creates strong returns for modern hotels and banquet destinations. Aamira's hotel construction company team integrates column-free banquet transfer beams, acoustic guestroom walls, back-of-house commercial kitchens with grease traps, heavy-duty laundry steam lines, and 72-hour sunken bathroom ponding tests under one fixed turnkey contract.",
              },
              {
                title: "Commercial Buildings, Showrooms & Office Plazas",
                desc: "Tight urban plots along Boring Road, Bailey Road, and Kankarbagh require disciplined site logistics, night-time RMC pouring, shoring protection for adjacent properties, and zero-delay statutory coordination. As a turnkey commercial construction company and civil contractor in Patna, we deliver structural RCC superstructures, DGU curtain walls, ACP cladding, elevators, and MEP commissioning on locked BOQs.",
              },
              {
                title: "Bihta & Didarganj PEB Warehousing & FM2 Flooring",
                desc: "With Bihta's emerging industrial corridor and Didarganj's freight connectivity, Aamira delivers PEB steel warehouses, cold-storage envelopes, manufacturing sheds, and TR34 FM2 superflat densified concrete flooring. Our industrial EPC teams handle sub-base compaction, steel-armored joints, insulated roof panels, turbo ventilators, and fire hydrant systems with single-window accountability.",
              },
              {
                title: "Schools, Hostels, Renovation & PMC in Patna",
                desc: "From K-12 school campuses and residential student hostels built around academic session calendars to independent construction consultancy (PMC), BOQ audits, NDT structural testing, RCC column jacketing, and building renovation in Patna, Aamira equips Bihar promoters with institutional engineering rigor and transparent milestone reporting.",
              },
            ].map((card) => (
              <article key={card.title} className="rounded-2xl border border-[#0a2a33]/12 bg-[#f3f8f7] p-6">
                <h3 className="font-display text-lg font-semibold text-[#0a2a33]">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                  {card.desc}
                </p>
              </article>
            ))}
          </div>

          <div className="rounded-3xl bg-[#0a2a33] p-6 text-white sm:p-9">
            <div className="text-xs font-bold uppercase tracking-widest text-[#e6c86b]">
              Patna &amp; Bihar Turnkey Delivery Stages
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { step: "01", title: "Geotech & Bye-Laws", text: "SPT soil investigation, flood-level verification, Patna Municipal Corporation & Bihar Fire Service drawing checks." },
                { step: "02", title: "BOQ & Structural Lock", text: "Seismic Zone IV ductile RCC detailing, mill-certified Fe-550D steel planning, and itemized fixed-rate BOQ sign-off." },
                { step: "03", title: "Monitored Site Execution", text: "Dedicated resident engineer, cube lab reports, EHS safety gear compliance, and weekly photo progress reports." },
                { step: "04", title: "Testing & Handover", text: "MEP pressure testing, waterproofing ponding logs, snag closure, as-built drawings, and commissioning handover." },
              ].map((st) => (
                <div key={st.step} className="rounded-2xl border border-white/15 bg-white/[0.05] p-4">
                  <div className="font-mono text-xs font-bold text-[#e6c86b]">Stage {st.step}</div>
                  <div className="mt-1 font-display text-base font-semibold">{st.title}</div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{st.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQS + QUOTE FORM */}
      <FaqSection
        title="Patna Hospital, Hotel & Construction FAQs"
        subtitle="Direct answers for healthcare trusts, school groups, hoteliers, and Bihta industrial promoters."
        faqs={loc.faqs}
        theme="light"
      />

      <section
        id="local-quote"
        className="scroll-mt-24 border-t border-[#0a2a33]/10 bg-[#f3f8f7] py-12 sm:py-20"
      >
        <div className="mx-auto grid max-w-6xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-4 lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-widest text-[#9a6e04]">
              Patna &amp; Bihar Engineering Desk
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#0a2a33] sm:text-4xl">
              Start Your Patna Construction Project
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              Share your plot location, hospital bed count or built-up area, and target timeline for an itemized engineering review.
            </p>
            <div className="pt-2">
              <div className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0a2a33]">
                Other Regional Service Hubs
              </div>
              <div className="flex flex-wrap gap-2">
                {siblingLocations.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/locations/${s.slug}`}
                    className="rounded-full border border-[#0a2a33]/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#0a2a33] hover:border-[#d4af37] hover:text-[#9a6e04]"
                  >
                    {s.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <div className="rounded-3xl border border-[#0a2a33]/12 bg-white p-5 shadow-sm sm:p-8 lg:col-span-7">
            <QuoteForm formType="Location Page — Patna" />
          </div>
        </div>
      </section>

      <SharedCTA />
    </>
  );
}
