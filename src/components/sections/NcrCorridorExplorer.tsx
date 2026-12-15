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
    id: "south-central-delhi",
    label: "South & Central Delhi",
    title: "New Delhi, South Delhi, Jasola & Aerocity",
    zones:
      "Greater Kailash, Vasant Vihar, Defence Colony, Saket, Jasola District Centre, Okhla & Aerocity",
    summary:
      "Execution across dense urban Delhi plots demands zero-disruption site logistics, contiguous pile shoring, MCD bylaw alignment, and clean acoustic and dust controls.",
    approvals: "MCD Building Bylaws • Delhi Fire Service NOC • Seismic Zone-IV • NGT / GRAP",
    highlights: [
      "Multi-specialty hospitals, diagnostic clinics & healthcare expansions",
      "Boutique business hotels, corporate offices & live-building retrofits",
      "Luxury low-rise stilt+4 residential high streets & urban redevelopment",
    ],
    recommendedServices: [
      { label: "Hospitals & Healthcare", href: "/our-services/hospitals-healthcare-construction" },
      { label: "Renovation & Expansion", href: "/our-services/renovation-and-expansion" },
      { label: "Design & Build", href: "/our-services/design-and-build" },
    ],
  },
  {
    id: "west-delhi-dwarka",
    label: "West Delhi & Dwarka",
    title: "West Delhi, Punjabi Bagh, Rajouri Garden & Dwarka Sub-City",
    zones:
      "Punjabi Bagh, Rajouri Garden, Janakpuri, Dwarka Sectors 1–23, Airport & Express Link Corridor",
    summary:
      "High-visibility arterial plots across West Delhi and Dwarka require fast-track structural framing, double-height retail showrooms, and dependable school and hospital engineering.",
    approvals: "MCD / DDA Zoning Norms • Airport Height Clearance • NBC Part 4 Fire Egress",
    highlights: [
      "Commercial high-street plazas & flagship retail showroom blocks",
      "K-12 schools, coaching campuses & institutional academic blocks",
      "Turnkey PMC governance & BOQ cost optimization for private landowners",
    ],
    recommendedServices: [
      { label: "Commercial High Streets", href: "/our-services/commercial-high-streets" },
      { label: "Schools & Universities", href: "/our-services/schools-universities-construction" },
      { label: "Construction Consultancy", href: "/our-services/construction-consultancy" },
    ],
  },
  {
    id: "gurgaon-prime",
    label: "Gurugram Prime Belt",
    title: "MG Road, Cyber City, Golf Course Ext & Sohna Road",
    zones:
      "Mehrauli-Gurgaon Road, Golf Course Road, Golf Course Extension, Cyber City & Sohna Road",
    summary:
      "Headquartered on Mehrauli Road at Palm Court, our team delivers high-yield SCO plots, glass-curtain retail malls, hospitality assets, and corporate upgrades across Gurugram.",
    approvals: "DTCP / HSVP Commercial & SCO Norms • Haryana Fire NOC • Rainwater Harvesting",
    highlights: [
      "Shop-Cum-Office (SCO) plots & open-air commercial high streets",
      "Shopping malls with multi-level waterproof basements & atriums",
      "Facade modernization & structural expansion for older commercial towers",
    ],
    recommendedServices: [
      { label: "Commercial High Streets", href: "/our-services/commercial-high-streets" },
      { label: "Malls & Retail", href: "/our-services/malls-retail-construction" },
      { label: "Hotels & Hospitality", href: "/our-services/hotels-hospitality-construction" },
    ],
  },
  {
    id: "dwarka-expy-manesar",
    label: "Dwarka Expy & Manesar",
    title: "Dwarka Expressway, New Gurgaon & IMT Manesar",
    zones:
      "Gurgaon Sectors 80–114, Global City Corridor, IMT Manesar, Tauru & Bhiwadi Logistics Belt",
    summary:
      "High-growth mixed-use and industrial corridors demand heavy structural bays, mixed-use podium isolation, prefabricated PEB shells, and TR34 FM2 superflat warehouse flooring.",
    approvals: "DTCP / HSIIDC Industrial & Commercial Norms • Seismic Zone-IV • EHS Safety",
    highlights: [
      "TR34 FM2 superflat densified & diamond-polished warehouse floors",
      "Mixed-use residential high streets with segregated retail podiums",
      "Prefabricated industrial buildings & utility pipeline networks",
    ],
    recommendedServices: [
      { label: "Residential High Streets", href: "/our-services/residential-high-streets" },
      { label: "Design & Build", href: "/our-services/design-and-build" },
      { label: "Renovation & Expansion", href: "/our-services/renovation-and-expansion" },
    ],
  },
];

export function NcrCorridorExplorer() {
  const [selectedId, setSelectedId] = useState(CORRIDORS[0].id);
  const current = CORRIDORS.find((c) => c.id === selectedId) ?? CORRIDORS[0];

  return (
    <div className="rounded-3xl border border-[#d4af37]/30 bg-[#0b2249] p-6 text-white shadow-2xl sm:p-10">
      <div className="flex flex-col gap-4 border-b border-white/10 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#d4af37]">
            <MapPin className="h-4 w-4" />
            Interactive Delhi &amp; NCR Micro-Market Guide
          </div>
          <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
            Explore Execution Specs By Delhi &amp; Gurgaon Zone
          </h2>
        </div>

        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Delhi and Gurgaon corridors"
        >
          {CORRIDORS.map((c) => {
            const active = c.id === current.id;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(c.id)}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-semibold transition-all",
                  active
                    ? "btn-gold text-[#061124] shadow-lg shadow-[#d4af37]/20"
                    : "border border-white/15 bg-white/5 text-slate-200 hover:border-[#d4af37]/60"
                )}
              >
                {c.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-7 grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <h3 className="font-display text-2xl font-semibold text-[#e6c86b]">
            {current.title}
          </h3>
          <p className="text-xs font-medium text-slate-300">{current.zones}</p>
          <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
            {current.summary}
          </p>

          <div className="rounded-2xl border border-[#d4af37]/25 bg-[#061124]/60 p-4 text-xs text-slate-200">
            <div className="flex items-center gap-2 font-semibold text-[#d4af37]">
              <ShieldCheck className="h-4 w-4" />
              Key Statutory &amp; Technical Focus
            </div>
            <p className="mt-1.5 leading-relaxed text-slate-300">
              {current.approvals}
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between space-y-5 rounded-2xl border border-white/10 bg-white/[0.04] p-6 lg:col-span-5">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#e6c86b]">
              <Building2 className="h-4 w-4 text-[#d4af37]" />
              Core Asset Priorities
            </div>
            <ul className="space-y-2.5">
              {current.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-200 sm:text-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2 border-t border-white/10 pt-4">
            <div className="text-xs font-medium text-slate-300">
              Relevant Verticals:
            </div>
            <div className="flex flex-wrap gap-2">
              {current.recommendedServices.map((svc) => (
                <Link
                  key={svc.href}
                  href={svc.href}
                  className="inline-flex items-center gap-1 rounded-full border border-[#d4af37]/40 bg-[#061124]/70 px-3 py-1.5 text-xs font-semibold text-[#e6c86b] transition-colors hover:bg-[#d4af37] hover:text-[#061124]"
                >
                  {svc.label}
                  <ArrowRight className="h-3 w-3" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
