"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Droplets,
  MapPin,
  Route,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

type SectorProfile = {
  id: string;
  label: string;
  sectors: string;
  focus: string;
  assetTypes: string;
  authorityNote: string;
  waterTableRisk: string;
  dewateringSpec: string;
  recommendedStructure: string;
  mobilizationRoute: string;
  checklist: string[];
  primaryServiceHref: string;
  primaryServiceLabel: string;
};

const NOIDA_SECTORS: SectorProfile[] = [
  {
    id: "expressway",
    label: "Noida Expressway",
    sectors: "Sectors 90, 125, 132, 135, 142 & 150",
    focus: "IT/ITeS Offices, High-Street Commercial & Business Hotels",
    assetTypes:
      "Corporate office towers, glass-facade commercial high streets, business hotels, banquet halls, and mixed-use developments.",
    authorityNote:
      "NOIDA Authority FAR & setback rules with UP Fire Service multi-level basement evacuation compliance and solar-control DGU facade mandates.",
    waterTableRisk: "High (Yamuna Floodplain Proximity)",
    dewateringSpec:
      "Multi-stage well-point dewatering, contiguous/secant pile shoring for 2B/3B excavations, and integral crystalline waterproofing with hydrophilic waterstops.",
    recommendedStructure:
      "Post-tensioned or wide-grid Seismic Zone IV ductile RCC frame (IS 1893 / IS 13920) with solar-control DGU curtain glazing.",
    mobilizationRoute:
      "Direct Gurugram HQ access via DND Flyway & Noida–Greater Noida Expressway (~50–65 min engineering inspection).",
    checklist: [
      "Geotechnical borehole & SPT testing down to 20–30m for deep basement rafts",
      "Acoustic glazing & high-efficiency VRF/chiller MEP riser coordination",
      "CAQM / GRAP anti-smog gun, green shade-net & wheel-wash bay setup",
      "Weekly S-curve milestone & 7/28-day accredited concrete cube strength logs",
    ],
    primaryServiceHref: "/our-services/commercial-high-streets",
    primaryServiceLabel: "Commercial High-Street EPC",
  },
  {
    id: "central",
    label: "Sec 62, 63 & 18",
    sectors: "Sectors 16, 18, 62, 63 & 65",
    focus: "Multi-Specialty Hospitals, Institutional Campuses & Office Retrofits",
    assetTypes:
      "NABH-ready hospitals, diagnostic centers, IT/corporate campuses, live-site facade upgrades, and turnkey building renovations.",
    authorityNote:
      "Dense urban plot execution requiring strict night-shift noise caps, pedestrian hoarding protection, and zero disruption to adjacent active buildings.",
    waterTableRisk: "Moderate–High (Alluvial Silty Strata)",
    dewateringSpec:
      "Targeted sump/well-point dewatering with vibration-monitored excavation adjacent to existing Sector 18 and 62 commercial structures.",
    recommendedStructure:
      "Ductile RCC frame engineered for 4.0m–4.5m hospital OT/ICU clear heights or steel-reinforced seismic retrofits for live commercial upgrades.",
    mobilizationRoute:
      "Direct access from Gurugram via NH-48, DND Flyway & Kalindi Kunj / Elevated Road corridor.",
    checklist: [
      "Dust-sealed temporary partitions for occupied office & hospital renovations",
      "Stretcher-lift cores, medical gas risers & HEPA HVAC plenum planning",
      "ACP cladding & DGU glass facade replacement with certified safety cradles",
      "Authorized C&D waste disposal manifests under UPPCB & NOIDA guidelines",
    ],
    primaryServiceHref: "/our-services/hospitals-healthcare-construction",
    primaryServiceLabel: "Hospital & Healthcare EPC",
  },
  {
    id: "industrial",
    label: "Phase II & Sec 80",
    sectors: "Noida Phase II, Sectors 80, 81, 83 & 88",
    focus: "Manufacturing Plants, PEB Warehouses & TR34 FM2 Flooring",
    assetTypes:
      "Industrial factory buildings, clear-span PEB steel sheds, TR34 FM2 superflat densified flooring, loading docks, and heavy CC aprons.",
    authorityNote:
      "NOIDA industrial plot ground-coverage norms, UPSPCB/UPPCB air & effluent checks, and NBC Group-G/H industrial fire hydrant ring readiness.",
    waterTableRisk: "Moderate (Localized Monsoon Ponding)",
    dewateringSpec:
      "Plate-load-verified granular sub-base compaction, plinth elevation above historical storm levels, and peripheral storm drains.",
    recommendedStructure:
      "IS 800 clear-span PEB steel portals with insulated roofing paired with laser-screed TR34 FM2 concrete slabs and steel-armored dowel joints.",
    mobilizationRoute:
      "Rapid material & equipment dispatch via FNG Expressway and NH-9 / Ghaziabad (adjacent to completed LM Steel FM2 site).",
    checklist: [
      "High-load M30+ truck aprons & recessed hydraulic dock leveler pits",
      "Lithium-silicate chemical densification & multi-stage diamond polishing",
      "Fe-550D steel mill certificates & anchor-bolt precision template checks",
      "Integrated rainwater harvesting pits, STP & internal fire-ring piping",
    ],
    primaryServiceHref: "/our-services/industrial-warehousing",
    primaryServiceLabel: "PEB & FM2 Industrial EPC",
  },
  {
    id: "growth",
    label: "Sec 75–79 & 150",
    sectors: "Sectors 74, 75, 76, 77, 78, 79 & Central Noida",
    focus: "K-12 Schools, Neighborhood Retail Plazas & Clinics",
    assetTypes:
      "CBSE/ICSE K-12 school campuses, day-care hospitals, neighborhood commercial plazas, banquet halls, and boutique residential buildings.",
    authorityNote:
      "NBC Group-B educational fire-escape width standards, dual staircases, and residential-adjacency GRAP dust and noise compliance.",
    waterTableRisk: "Moderate–High (Hindon-Yamuna Interfluve)",
    dewateringSpec:
      "Integral crystalline basement waterproofing, PVC/hydrophilic waterstops at lift pits, and dedicated rainwater recharge shafts.",
    recommendedStructure:
      "Cost-optimized Seismic Zone IV RCC column-beam frames designed for modular classroom expansion and double-height retail frontage.",
    mobilizationRoute:
      "Fast supervisor rotation via DND Flyway and Dadri–Noida–Ghaziabad link road.",
    checklist: [
      "Academic-calendar milestone locks to avoid missing April admission cycles",
      "Safe perimeter fencing, child-safe ramp gradients & institutional plumbing",
      "Column-free multipurpose auditorium / banquet hall transfer-beam detailing",
      "Transparent itemized BOQ with zero hidden civil or MEP variation claims",
    ],
    primaryServiceHref: "/our-services/schools-universities-construction",
    primaryServiceLabel: "School & Campus EPC",
  },
];

export function NoidaSectorAdvisor() {
  const [selectedId, setSelectedId] = useState<string>(NOIDA_SECTORS[0].id);
  const active = NOIDA_SECTORS.find((s) => s.id === selectedId) ?? NOIDA_SECTORS[0];

  return (
    <div className="overflow-hidden rounded-3xl border border-[#0b2249]/12 bg-white shadow-[0_24px_64px_-28px_rgba(11,34,73,0.18)]">
      <div className="border-b border-[#0b2249]/10 bg-[#f4f6fa] px-5 py-5 sm:px-8">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#163870]">
              <Sparkles className="h-3.5 w-3.5 text-[#9a6e04]" /> Interactive Noida Plot Tool
            </div>
            <h3 className="mt-1 font-display text-xl font-semibold text-[#0b2249] sm:text-2xl">
              Noida Sector &amp; Authority Engineering Advisor
            </h3>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-slate-600">
            Select your Noida micro-market to view groundwater dewatering strategy, Seismic Zone IV structural recommendations, and NOIDA Authority compliance checks.
          </p>
        </div>

        <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Noida sectors">
          {NOIDA_SECTORS.map((sec) => {
            const isActive = sec.id === selectedId;
            return (
              <button
                key={sec.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedId(sec.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-[#0b2249] text-white shadow-sm ring-2 ring-[#d4af37]/60"
                    : "border border-[#0b2249]/15 bg-white text-[#0b2249] hover:border-[#d4af37] hover:bg-[#fcfaf3]"
                }`}
              >
                {sec.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-6 p-5 sm:p-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#9a6e04]">
              <MapPin className="h-3.5 w-3.5" /> {active.sectors}
            </div>
            <h4 className="mt-1.5 font-display text-xl font-semibold text-[#0b2249]">
              {active.focus}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{active.assetTypes}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-4">
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#0b2249]">
                <Droplets className="h-4 w-4 text-[#163870]" /> Water Table Profile
              </div>
              <p className="mt-1.5 text-xs font-semibold text-[#9a6e04]">{active.waterTableRisk}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{active.dewateringSpec}</p>
            </div>

            <div className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-4">
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#0b2249]">
                <Building2 className="h-4 w-4 text-[#163870]" /> Structural System
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                {active.recommendedStructure}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#0b2249]/10 bg-[#eef2f8] p-4">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#0b2249]">
              <Route className="h-4 w-4 text-[#9a6e04]" /> Gurugram HQ Mobilization &amp; Authority Note
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700">{active.authorityNote}</p>
            <p className="mt-1.5 text-xs font-medium text-[#163870]">{active.mobilizationRoute}</p>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-[#d4af37]/35 bg-[#0b2249] p-6 text-white lg:col-span-5">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#e6c86b]">
              <ShieldCheck className="h-4 w-4" /> Pre-Mobilization Checklist
            </div>
            <ul className="mt-4 space-y-3">
              {active.checklist.map((item, idx) => (
                <li key={item} className="flex items-start gap-3 text-xs leading-relaxed text-slate-200">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#d4af37]/20 text-[10px] font-bold text-[#e6c86b]">
                    {idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-col gap-2.5 border-t border-white/15 pt-5">
            <Link
              href={active.primaryServiceHref}
              className="btn-gold inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold text-[#061124]"
            >
              Explore {active.primaryServiceLabel} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <a
              href="#local-quote"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-xs font-semibold text-white hover:border-[#d4af37] hover:text-[#e6c86b]"
            >
              Request {active.label} BOQ Review
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
