"use client";

import { useState } from "react";
import { ArrowRight, CheckSquare, Hospital, ShieldCheck, Square } from "lucide-react";

const SCALES = [
  {
    id: "nursing",
    label: "30–50 Bed Clinic / Nursing Home",
    clearHeight: "3.6m – 4.0m typical",
    structuralRef: "Comparable to Shalyam Hospital (G+3), Gopalganj, Bihar",
    authority: "PMC Building Plan + Bihar Fire Service + Clinical Establishment Act",
  },
  {
    id: "multispecialty",
    label: "50–120 Bed Multi-Specialty Hospital",
    clearHeight: "4.0m – 4.5m OT / ICU floors",
    structuralRef: "Comparable to RS Healthcare (G+5), Dehri-on-Son, Sasaram",
    authority: "PMC / Danapur Municipal + NABH Spatial Norms + Fire Staircases",
  },
  {
    id: "tertiary",
    label: "150+ Bed Tertiary / UG+6 Hospital",
    clearHeight: "4.2m – 4.5m clinical floors + basement plant",
    structuralRef: "Comparable to RS Healthcare Million Hope (UG+6), Aurangabad",
    authority: "Full NABH Entry/Full Standards + Dual Stretcher Cores + STP/ETP",
  },
  {
    id: "nonclinical",
    label: "Hotel / Banquet / Bihta Warehouse",
    clearHeight: "4.5m–6.5m ballroom or 12m PEB",
    structuralRef: "Backed by GD Hotel (Delhi) & LM Steel FM2 (Ghaziabad) EPC",
    authority: "PMC / BIADA / Bihar Fire Service & Flood-Safe Plinth Grading",
  },
] as const;

const PRIORITIES = [
  {
    id: "ot",
    label: "Modular OT & HEPA HVAC Plenums",
    spec: "Minimum 4.2m–4.5m slab-to-slab height with pre-coordinated duct drops and cleanroom ceiling grid clearance.",
  },
  {
    id: "water",
    label: "Gangetic High-Water-Table Basement",
    spec: "Contiguous/raft waterproofing, integral crystalline admixture, PVC/hydrophilic waterstops, and perimeter dewatering.",
  },
  {
    id: "flood",
    label: "Flood-Safe DG & Utility Plinth",
    spec: "Raised RCC plinths above Patna monsoon flood marks for transformers, DG sets, medical gas manifolds, and electrical panels.",
  },
  {
    id: "lift",
    label: "Stretcher-Lift & Fire Evacuation Core",
    spec: "Dedicated 2.4m x 2.7m stretcher-lift shafts, pressurized staircases, and unobstructed ambulance drop-off canopy.",
  },
  {
    id: "mgps",
    label: "Medical Gas & Clinical Risers",
    spec: "Dedicated vertical shafts for O2, N2O, Vacuum, Air, and sewage lines with fire-stopped floor slab penetrations.",
  },
] as const;

export function PatnaHospitalReadinessChecker() {
  const [scaleId, setScaleId] = useState<string>("multispecialty");
  const [checked, setChecked] = useState<string[]>(["ot", "water", "flood"]);

  const scale = SCALES.find((s) => s.id === scaleId) ?? SCALES[1];

  const togglePriority = (id: string) => {
    setChecked((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const selectedPriorities = PRIORITIES.filter((p) => checked.includes(p.id));

  return (
    <div className="overflow-hidden rounded-3xl border border-[#0a2a33]/15 bg-white shadow-[0_20px_50px_-24px_rgba(10,42,51,0.22)]">
      <div className="border-b border-[#0a2a33]/10 bg-[#0a2a33] px-5 py-5 text-white sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#e6c86b]">
              <Hospital className="h-3.5 w-3.5" /> Interactive Patna Engineering Tool
            </div>
            <h3 className="mt-1 font-display text-xl font-semibold sm:text-2xl">
              NABH Hospital &amp; Monsoon-Resilience Readiness Planner
            </h3>
          </div>
          <span className="rounded-full border border-[#d4af37]/40 bg-white/10 px-3 py-1 text-[11px] font-semibold text-[#e6c86b]">
            {checked.length}/{PRIORITIES.length} Priorities Selected
          </span>
        </div>
      </div>

      <div className="grid gap-6 p-5 sm:p-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-6">
          <div>
            <div className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[#0a2a33]">
              Step 1: Select Project Scale in Patna / Bihar
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              {SCALES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={scaleId === item.id}
                  onClick={() => setScaleId(item.id)}
                  className={`rounded-xl border p-3 text-left text-xs font-semibold transition-all ${
                    scaleId === item.id
                      ? "border-[#0a2a33] bg-[#0a2a33] text-white shadow-sm"
                      : "border-[#0a2a33]/15 bg-[#f7faf9] text-[#0a2a33] hover:border-[#d4af37]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[#0a2a33]">
              Step 2: Toggle Critical Site Engineering Priorities
            </div>
            <div className="space-y-2">
              {PRIORITIES.map((item) => {
                const isOn = checked.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isOn}
                    onClick={() => togglePriority(item.id)}
                    className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-all ${
                      isOn
                        ? "border-[#d4af37] bg-[#fcf8ec] text-[#0a2a33]"
                        : "border-slate-200 bg-white text-slate-600 hover:border-[#0a2a33]/30"
                    }`}
                  >
                    {isOn ? (
                      <CheckSquare className="h-4 w-4 shrink-0 text-[#9a6e04]" />
                    ) : (
                      <Square className="h-4 w-4 shrink-0 text-slate-400" />
                    )}
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-[#0a2a33]/12 bg-[#f3f8f7] p-5 sm:p-6 lg:col-span-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0a2a33]">
              <ShieldCheck className="h-4 w-4 text-[#9a6e04]" /> Patna Engineering Summary
            </div>

            <div className="rounded-xl border border-[#0a2a33]/10 bg-white p-4 space-y-2 text-xs">
              <div>
                <span className="font-bold text-[#0a2a33]">Recommended Clear Height:</span>{" "}
                <span className="text-slate-700">{scale.clearHeight}</span>
              </div>
              <div>
                <span className="font-bold text-[#0a2a33]">Aamira Bihar Benchmark:</span>{" "}
                <span className="text-[#9a6e04] font-semibold">{scale.structuralRef}</span>
              </div>
              <div>
                <span className="font-bold text-[#0a2a33]">Approval Path:</span>{" "}
                <span className="text-slate-700">{scale.authority}</span>
              </div>
            </div>

            {selectedPriorities.length > 0 ? (
              <div className="space-y-2.5">
                {selectedPriorities.map((p) => (
                  <div
                    key={p.id}
                    className="rounded-xl border-l-4 border-[#0a2a33] bg-white px-4 py-3 text-xs leading-relaxed text-slate-700"
                  >
                    <div className="font-bold text-[#0a2a33]">{p.label}</div>
                    <p className="mt-0.5">{p.spec}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-[#0a2a33]/25 bg-white p-4 text-xs text-slate-600">
                Select one or more site engineering priorities to inspect Aamira&apos;s technical detailing checklist for Patna.
              </div>
            )}
          </div>

          <div className="mt-5 pt-4 border-t border-[#0a2a33]/10 flex flex-wrap items-center justify-between gap-3">
            <span className="text-[11px] font-medium text-[#0a2a33]">
              Ready for Bailey Rd, Danapur, Boring Rd &amp; Bihta
            </span>
            <a
              href="#local-quote"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0a2a33] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#134654]"
            >
              Discuss With Bihar Team <ArrowRight className="h-3.5 w-3.5 text-[#e6c86b]" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
