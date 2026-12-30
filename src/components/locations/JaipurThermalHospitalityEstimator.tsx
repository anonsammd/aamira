"use client";

import { useState } from "react";
import { ArrowRight, Droplets, Hotel, SunMedium, Waves } from "lucide-react";

const ASSET_MODES = [
  {
    id: "hotel",
    label: "Luxury Hotel / Banquet",
    zones: ["Kukas & Amer Road", "Tonk Road Corridor", "Ajmer Road"],
    thermalNote:
      "Double-height lobbies & glass ballrooms require solar-control DGU curtain glazing and zoned VRF/chiller balancing to keep peak May–June cooling bills low.",
    waterNote:
      "Dedicated STP greywater recycling for landscaped lawns, rainwater harvesting shafts, and 72-hour flood-tested guestroom wet cores.",
    signatureMilestone:
      "Lock 1 full mock-up guestroom (stone, acoustic partitions, lighting, plumbing) before mass floor fit-out.",
    authority: "JDA Jaipur + Rajasthan Fire Service + Tourism/Hospitality NOC",
  },
  {
    id: "resort",
    label: "Destination Wedding Resort",
    zones: ["Kukas & Amer Road", "Ajmer Road Outskirts", "Ring Road Belt"],
    thermalNote:
      "Shaded stone colonnades, insulated cool-roof screeds over heritage-styled pavilions, and acoustic ceiling treatment for column-free grand banquet halls.",
    waterNote:
      "Dual-line plumbing, pressurized hydropneumatic supply for peak wedding occupancy, and onsite STP irrigation reuse.",
    signatureMilestone:
      "Pre-winter wedding-season handover locked via critical-path S-curve procurement for stone, timber & MEP fixtures.",
    authority: "JDA / Gram Panchayat Conversion + RSPCB STP Clearance + Fire NOC",
  },
  {
    id: "riico",
    label: "RIICO PEB Factory / Warehouse",
    zones: ["Sitapura Industrial Area", "Bagru Industrial Area", "Mahindra World City"],
    thermalNote:
      "Reflective Galvalume roofing with rockwool/glasswool insulation blankets, ridge ventilators, and diffused polycarbonate daylight strips.",
    waterNote:
      "Perimeter storm-drainage grading for flash monsoon bursts, recharge pits, and fire-hydrant ring underground storage tank.",
    signatureMilestone:
      "Laser-screed TR34 FM2 superflat densified slab paired with clear-span IS 800 PEB erection under one contract.",
    authority: "RIICO Plot Regulations + Rajasthan Fire Service + RSPCB",
  },
  {
    id: "hospital",
    label: "Hospital / School / Commercial",
    zones: ["Vaishali Nagar", "Mansarovar", "Malviya Nagar"],
    thermalNote:
      "East/West facade sun-breakers (ACP louvers & fins), insulated cavity walls, and cool-roof terraces for lower hospital & school TCO.",
    waterNote:
      "STP/ETP segregation for clinical wastewater, dedicated fire reserve sump, and NBC-compliant emergency evacuation tanks.",
    signatureMilestone:
      "4.0m–4.5m OT/ICU clinical heights or April academic-calendar completion locks backed by transparent itemized BOQs.",
    authority: "JDA Jaipur + NBC 2016 + Rajasthan Fire Service",
  },
] as const;

const ENVELOPE_GRADES = [
  {
    id: "standard",
    label: "Balanced Commercial",
    savings: "15–20% lower peak solar gain",
    spec: "AAC block masonry + reflective exterior emulsion + tinted toughened glass.",
  },
  {
    id: "cool",
    label: "Cool-Roof + Solar DGU",
    savings: "28–35% lower peak HVAC load",
    spec: "Insulated terrace screed + high-SHGC solar-control DGU glazing + shaded ACP fins.",
  },
  {
    id: "heritage",
    label: "Heritage Stone Thermal Envelope",
    savings: "32–40% passive thermal inertia",
    spec: "Sandstone-clad cavity walls, deep recessed fenestration, cool-roof tiles & double glazing.",
  },
] as const;

export function JaipurThermalHospitalityEstimator() {
  const [assetId, setAssetId] = useState<string>("hotel");
  const [envelopeId, setEnvelopeId] = useState<string>("cool");

  const asset = ASSET_MODES.find((a) => a.id === assetId) ?? ASSET_MODES[0];
  const env = ENVELOPE_GRADES.find((e) => e.id === envelopeId) ?? ENVELOPE_GRADES[1];

  return (
    <div className="overflow-hidden rounded-3xl border border-[#9e4b2e]/20 bg-[#fffdf9] shadow-[0_22px_54px_-24px_rgba(31,25,22,0.18)]">
      <div className="border-b border-[#9e4b2e]/15 bg-[#1f1916] px-5 py-5 text-[#faf5ec] sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#e0b868]">
              Interactive Jaipur Climate &amp; Asset Planner
            </p>
            <h3 className="mt-1 font-display text-xl font-semibold sm:text-2xl">
              Hospitality, Thermal Cooling &amp; RIICO Strategy Selector
            </h3>
          </div>
          <span className="rounded-full border border-[#e0b868]/40 bg-[#9e4b2e]/30 px-3 py-1 text-[11px] font-semibold text-[#f3d9a2]">
            IS 1893 Seismic Zone II
          </span>
        </div>
      </div>

      <div className="grid gap-6 p-5 sm:p-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <div>
            <div className="mb-2.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9e4b2e]">
              <Hotel className="h-3.5 w-3.5" /> 1. Choose Jaipur Project Type
            </div>
            <div className="grid gap-2">
              {ASSET_MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={assetId === m.id}
                  onClick={() => setAssetId(m.id)}
                  className={`rounded-xl border px-4 py-3 text-left text-xs font-semibold transition-all ${
                    assetId === m.id
                      ? "border-[#9e4b2e] bg-[#9e4b2e] text-white shadow-sm"
                      : "border-[#1f1916]/12 bg-[#faf5ec] text-[#1f1916] hover:border-[#9e4b2e]/60"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-2.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9e4b2e]">
              <SunMedium className="h-3.5 w-3.5" /> 2. Building Envelope Performance
            </div>
            <div className="space-y-2">
              {ENVELOPE_GRADES.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  aria-pressed={envelopeId === g.id}
                  onClick={() => setEnvelopeId(g.id)}
                  className={`flex w-full items-center justify-between rounded-xl border px-4 py-2.5 text-left text-xs transition-all ${
                    envelopeId === g.id
                      ? "border-[#c89a3c] bg-[#f7efe0] font-bold text-[#1f1916]"
                      : "border-[#1f1916]/12 bg-white text-slate-600 hover:border-[#c89a3c]/60"
                  }`}
                >
                  <span>{g.label}</span>
                  <span className="text-[11px] font-semibold text-[#9e4b2e]">{g.savings}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-[#c89a3c]/30 bg-[#faf5ec] p-5 sm:p-6 lg:col-span-7">
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {asset.zones.map((z) => (
                <span
                  key={z}
                  className="rounded-full border border-[#9e4b2e]/25 bg-white px-3 py-1 text-[11px] font-semibold text-[#1f1916]"
                >
                  {z}
                </span>
              ))}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-[#1f1916]/10 bg-white p-4">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#9e4b2e]">
                  <SunMedium className="h-3.5 w-3.5" /> Cooling &amp; Envelope Strategy
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700">{asset.thermalNote}</p>
                <p className="mt-2 rounded-lg bg-[#faf5ec] px-2.5 py-1.5 text-[11px] font-medium text-[#1f1916]">
                  <strong>{env.label}:</strong> {env.spec}
                </p>
              </div>

              <div className="rounded-xl border border-[#1f1916]/10 bg-white p-4">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#9e4b2e]">
                  <Droplets className="h-3.5 w-3.5" /> Water &amp; STP Resilience
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700">{asset.waterNote}</p>
              </div>
            </div>

            <div className="rounded-xl border-l-4 border-[#9e4b2e] bg-white p-4 text-xs leading-relaxed text-slate-700">
              <div className="flex items-center gap-1.5 font-bold text-[#1f1916]">
                <Waves className="h-3.5 w-3.5 text-[#9e4b2e]" /> Key Execution Milestone
              </div>
              <p className="mt-1">{asset.signatureMilestone}</p>
              <p className="mt-2 text-[11px] font-semibold text-[#9e4b2e]">
                Authorities: {asset.authority}
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#1f1916]/10 pt-4">
            <span className="text-[11px] text-slate-600">
              Mobilizing directly from Gurugram HQ via NH-48.
            </span>
            <a
              href="#local-quote"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1f1916] px-5 py-2.5 text-xs font-bold text-[#f3d9a2] transition-colors hover:bg-[#9e4b2e] hover:text-white"
            >
              Request Jaipur Estimate <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
