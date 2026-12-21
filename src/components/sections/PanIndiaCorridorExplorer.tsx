"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

interface CorridorProfile {
  id: string;
  label: string;
  title: string;
  zones: string;
  summary: string;
  approvals: string;
  highlights: string[];
  recommendedServices: { label: string; href: string }[];
}

const CORRIDORS: CorridorProfile[] = [
  {
    id: "north-india",
    label: "North India Belt",
    title: "New Delhi, Haryana, Uttar Pradesh, Rajasthan & Punjab",
    zones:
      "New Delhi (Kapashera, Lajpat Nagar), Faridabad, Ghaziabad, Lucknow, Chandauli, Jaipur & Chandigarh",
    summary:
      "Active execution across North India's commercial, hospitality, educational, and logistics hubs—including The Grand Dreams hotel & banquet in Delhi, LM Steel FM2 warehouse flooring in Ghaziabad, DI water pipelines in Faridabad, and UP Govt. School & Hostel in Chandauli.",
    approvals: "State & Municipal Bylaws • NBC Part 4 Fire NOC • IS 1893 Seismic Zone Compliance",
    highlights: [
      "Luxury hotels, banquet halls & high-security banking infrastructure",
      "TR34 FM2 superflat densified & diamond-polished warehouse floors",
      "K-12 schools, student hostels & Jal Jeevan Mission DI water supply pipelines",
    ],
    recommendedServices: [
      { label: "Hotels & Hospitality", href: "/our-services/hotels-hospitality-construction" },
      { label: "Schools & Universities", href: "/our-services/schools-universities-construction" },
      { label: "Renovation & Expansion", href: "/our-services/renovation-and-expansion" },
    ],
  },
  {
    id: "east-india",
    label: "East India Corridor",
    title: "Bihar, Jharkhand, Odisha & West Bengal",
    zones:
      "Aurangabad, Gopalganj, Sasaram (Dehri-on-Son), Patna, Ranchi, Bhubaneswar & Kolkata",
    summary:
      "Strong regional mobilization across East India's healthcare and public infrastructure corridors—delivering UG+6 and G+3 multi-specialty hospitals for RS Healthcare and Shalyam Hospital alongside Central Government SLRB canal bridges.",
    approvals: "NABH Healthcare Norms • IRC Bridge Standards • State PWD & Municipal Audits",
    highlights: [
      "Multi-specialty UG+6 and G+3 hospitals with OT, ICU & diagnostic readiness",
      "Central Government SLRB bridges & heavy civil hydraulic structures",
      "Turnkey Design & Build EPC execution up to Rs. 25 Crore per contract",
    ],
    recommendedServices: [
      { label: "Hospitals & Healthcare", href: "/our-services/hospitals-healthcare-construction" },
      { label: "Design & Build", href: "/our-services/design-and-build" },
      { label: "Construction Consultancy", href: "/our-services/construction-consultancy" },
    ],
  },
  {
    id: "central-west-india",
    label: "Central & West India",
    title: "Madhya Pradesh, Maharashtra & Gujarat",
    zones:
      "Khajuraho (Rajgarh Fort), Indore, Bhopal, Mumbai, Pune, Ahmedabad & Surat",
    summary:
      "Heritage-sensitive hospitality construction and industrial PEB execution across Central and West India—backed by our completed Staff Accommodation Building at Rajgarh Fort for the Oberoi Group.",
    approvals: "Heritage-Sensitive EHS • IGBC / Green Building Norms • Industrial Factory Acts",
    highlights: [
      "Five-star hospitality resorts, heritage-adjacent quarters & boutique hotels",
      "Factory units, PEB steel sheds & industrial floor infrastructure",
      "Commercial high streets, corporate offices & retail destination malls",
    ],
    recommendedServices: [
      { label: "Hotels & Hospitality", href: "/our-services/hotels-hospitality-construction" },
      { label: "Commercial High Streets", href: "/our-services/commercial-high-streets" },
      { label: "Malls & Retail", href: "/our-services/malls-retail-construction" },
    ],
  },
  {
    id: "south-india",
    label: "South India Hubs",
    title: "Karnataka, Telangana, Tamil Nadu & Andhra Pradesh",
    zones:
      "Bengaluru, Hyderabad, Chennai, Sriperumbudur, Hosur & Visakhapatnam",
    summary:
      "Pan-India mobilization for Grade-A logistics parks, commercial high-street retail, healthcare campuses, and turnkey Design & Build EPC contracts across South India's industrial and tech corridors.",
    approvals: "NBC 2016 Compliance • Fire & Life Safety NOC • IS-Code Structural QA/QC",
    highlights: [
      "Grade-A logistics warehouses with TR34 FM2 superflat flooring",
      "Mixed-use residential high streets & commercial office developments",
      "Single-window Design & Build EPC and PMC cost governance",
    ],
    recommendedServices: [
      { label: "Design & Build", href: "/our-services/design-and-build" },
      { label: "Residential High Streets", href: "/our-services/residential-high-streets" },
      { label: "Construction Consultancy", href: "/our-services/construction-consultancy" },
    ],
  },
];

export function PanIndiaCorridorExplorer() {
  const [activeId, setActiveId] = useState<string>(CORRIDORS[0].id);
  const current = CORRIDORS.find((c) => c.id === activeId) ?? CORRIDORS[0];

  return (
    <div className="rounded-2xl border border-[#e2dfd7] bg-white p-4 shadow-sm sm:rounded-3xl sm:p-10">
      <div className="flex flex-col gap-3 border-b border-[#e2dfd7] pb-4 sm:gap-4 sm:pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-1.5 sm:space-y-2">
          <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9a6e04] sm:text-xs sm:tracking-[0.2em]">
            Interactive Regional Matrix
          </div>
          <h2 className="font-display text-xl font-semibold text-[#0b2249] sm:text-3xl">
            Explore Our Pan-India Execution Corridors
          </h2>
        </div>

        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0" role="tablist" aria-label="Pan-India execution zones">
          {CORRIDORS.map((corridor) => {
            const active = corridor.id === current.id;
            return (
              <button
                key={corridor.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(corridor.id)}
                className={cn(
                  "shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-[11px] font-semibold transition-all sm:px-4 sm:text-xs",
                  active
                    ? "btn-gold text-[#061124] shadow-sm"
                    : "border border-[#e2dfd7] bg-[#f8f7f3] text-slate-700 hover:border-[#d4af37]"
                )}
              >
                {corridor.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 grid gap-5 sm:mt-8 sm:gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#0b2249]/5 px-3.5 py-1 text-xs font-semibold text-[#0b2249]">
            <MapPin className="h-3.5 w-3.5 text-[#9a6e04]" />
            {current.title}
          </div>

          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
            {current.summary}
          </p>

          <div className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#9a6e04]">
              Active Cities &amp; Growth Corridors
            </div>
            <p className="mt-1.5 text-sm font-medium text-[#0b2249]">{current.zones}</p>
          </div>

          <div className="space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-wider text-[#0b2249]">
              Core Asset Types Delivered
            </div>
            {current.highlights.map((item) => (
              <div key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9a6e04]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between space-y-6 rounded-2xl bg-[#061124] p-6 text-white lg:col-span-5">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#e6c86b]">
              <ShieldCheck className="h-4 w-4" />
              Standards &amp; Compliance
            </div>
            <p className="text-xs leading-relaxed text-slate-300">{current.approvals}</p>

            <div className="border-t border-white/10 pt-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#e6c86b]">
                <Building2 className="h-4 w-4" />
                Recommended Verticals
              </div>
              <div className="mt-3 flex flex-col gap-2">
                {current.recommendedServices.map((svc) => (
                  <Link
                    key={svc.href}
                    href={svc.href}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0b2249]/60 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#d4af37]/60 hover:text-[#e6c86b]"
                  >
                    <span>{svc.label}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#d4af37]" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link
            href="/contact-us"
            className="btn-gold inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-bold text-[#061124]"
          >
            Request Site Review in {current.label}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
