"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Factory, Layers, Ruler, ShieldAlert } from "lucide-react";

const FACILITY_TYPES = [
  {
    id: "logistics",
    label: "3PL Warehouse / Logistics",
    eaveHeight: "12.0m – 15.0m clear height",
    roofSpec: "Standing-seam insulated Galvalume roof with polycarbonate skylights & ridge vents",
    authority: "GNIDA / YEIDA Industrial Setbacks + UP Fire Hydrant Ring",
    typicalScope:
      "Clear-span PEB steel portals, raised 1.2m dock aprons, hydraulic dock leveler pits, office mezzanine & storm drainage.",
  },
  {
    id: "manufacturing",
    label: "Manufacturing / Factory",
    eaveHeight: "9.0m – 12.0m (crane-ready)",
    roofSpec: "IS 800 portal frames with crane gantry brackets & double-skin thermal cladding",
    authority: "UPSIDA / GNIDA / YEIDA + UPPCB Consent to Establish",
    typicalScope:
      "Machine foundations, heavy M30+ bay floors, electrical substation plinths, compressor room, STP & ETP civil tanks.",
  },
  {
    id: "cold",
    label: "Cold Storage / Agri Hub",
    eaveHeight: "10.0m – 14.0m high-cube",
    roofSpec: "Vapor-barrier insulated PUF panels with thermal-break perimeter curbs",
    authority: "GNIDA / YEIDA Food-Grade Hygiene & Fire NOC Norms",
    typicalScope:
      "Sub-slab frost-heave ventilation/heating base, vapor-sealed docking chambers & high-density racking floors.",
  },
  {
    id: "campus",
    label: "School / Hostel / Hospital",
    eaveHeight: "3.6m – 4.5m floor-to-floor",
    roofSpec: "Seismic Zone IV ductile RCC frame with insulated cool-roof screed",
    authority: "GNIDA Institutional + NBC Group B/C Fire Compliance",
    typicalScope:
      "Multi-story academic/ward wings, stretcher-lift cores, dual fire staircases, STP & underground water tanks.",
  },
] as const;

const PLOT_SPANS = [
  { id: "sm", label: "10k – 25k sq ft", mobilisation: "7–10 days", schedule: "4 – 6 months indicative" },
  { id: "md", label: "25k – 60k sq ft", mobilisation: "10–14 days", schedule: "6 – 9 months indicative" },
  { id: "lg", label: "60k+ sq ft", mobilisation: "14–21 days", schedule: "9 – 14 months indicative" },
] as const;

const FLOOR_GRADES = [
  {
    id: "fm2",
    label: "TR34 FM2 Superflat",
    detail:
      "Laser-screed precision, steel-armored dowel joints, lithium-silicate chemical densification & multi-stage diamond polish for VNA forklifts.",
    jointSpacing: "6.0m x 6.0m saw-cut + armored construction joints",
  },
  {
    id: "m30",
    label: "Heavy M30+ Industrial",
    detail:
      "Reinforced M30/M35 fiber or mesh concrete slab designed for container movement, pallet racking, and general manufacturing bays.",
    jointSpacing: "4.5m x 4.5m sealed contraction joints",
  },
  {
    id: "armored",
    label: "Heavy Coil / Steel Grade",
    detail:
      "Extra-thick 225mm–250mm high-grade slab engineered for steel coils, press shops, and heavy point loads (matched to our LM Steel Ghaziabad quality).",
    jointSpacing: "Engineered dowel-bar grid + epoxy-filled edge protection",
  },
] as const;

export function GreaterNoidaPebConfigurator() {
  const [facilityId, setFacilityId] = useState<string>("logistics");
  const [spanId, setSpanId] = useState<string>("md");
  const [floorId, setFloorId] = useState<string>("fm2");

  const facility = FACILITY_TYPES.find((f) => f.id === facilityId) ?? FACILITY_TYPES[0];
  const span = PLOT_SPANS.find((s) => s.id === spanId) ?? PLOT_SPANS[1];
  const floor = FLOOR_GRADES.find((g) => g.id === floorId) ?? FLOOR_GRADES[0];

  return (
    <div className="overflow-hidden rounded-2xl border border-[#d4af37]/30 bg-[#0b182c] text-white shadow-2xl">
      <div className="border-b border-white/10 bg-[#061124] px-5 py-4 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#e6c86b]">
              {"// Spec Configurator"} &bull; Ecotech / Kasna / YEIDA
            </p>
            <h3 className="mt-1 font-display text-xl font-semibold text-white sm:text-2xl">
              Greater Noida PEB &amp; FM2 Slab Blueprint Builder
            </h3>
          </div>
          <span className="rounded border border-[#d4af37]/40 bg-[#d4af37]/10 px-2.5 py-1 font-mono text-[11px] text-[#e6c86b]">
            IS 800 &bull; IS 1893 ZONE IV
          </span>
        </div>
      </div>

      <div className="grid gap-6 p-5 sm:p-8 lg:grid-cols-12">
        {/* Controls */}
        <div className="space-y-6 lg:col-span-6">
          <div>
            <div className="mb-2.5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-slate-300">
              <Factory className="h-3.5 w-3.5 text-[#d4af37]" /> 01. Facility Type
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {FACILITY_TYPES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={facilityId === item.id}
                  onClick={() => setFacilityId(item.id)}
                  className={`rounded-lg border px-3.5 py-2.5 text-left text-xs font-semibold transition-all ${
                    facilityId === item.id
                      ? "border-[#d4af37] bg-[#d4af37]/15 text-[#f3dc8f]"
                      : "border-white/10 bg-white/[0.03] text-slate-200 hover:border-white/30"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-2.5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-slate-300">
              <Ruler className="h-3.5 w-3.5 text-[#d4af37]" /> 02. Built-Up Footprint
            </div>
            <div className="grid grid-cols-3 gap-2">
              {PLOT_SPANS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={spanId === item.id}
                  onClick={() => setSpanId(item.id)}
                  className={`rounded-lg border px-2.5 py-2.5 text-center text-xs font-semibold transition-all ${
                    spanId === item.id
                      ? "border-[#d4af37] bg-[#d4af37]/15 text-[#f3dc8f]"
                      : "border-white/10 bg-white/[0.03] text-slate-200 hover:border-white/30"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-2.5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-slate-300">
              <Layers className="h-3.5 w-3.5 text-[#d4af37]" /> 03. Floor Slab Specification
            </div>
            <div className="space-y-2">
              {FLOOR_GRADES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={floorId === item.id}
                  onClick={() => setFloorId(item.id)}
                  className={`flex w-full items-center justify-between rounded-lg border px-3.5 py-2.5 text-left text-xs font-semibold transition-all ${
                    floorId === item.id
                      ? "border-[#d4af37] bg-[#d4af37]/15 text-[#f3dc8f]"
                      : "border-white/10 bg-white/[0.03] text-slate-200 hover:border-white/30"
                  }`}
                >
                  <span>{item.label}</span>
                  {floorId === item.id && <CheckCircle2 className="h-4 w-4 text-[#d4af37]" />}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Output Blueprint Panel */}
        <div className="flex flex-col justify-between rounded-xl border border-[#d4af37]/25 bg-[#061124] p-5 lg:col-span-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#d4af37]">
                Generated Engineering Brief
              </span>
              <span className="font-mono text-xs text-slate-300">{span.label}</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
                <div className="font-mono text-[10px] uppercase text-slate-400">Clear Height</div>
                <div className="mt-1 text-xs font-bold text-white">{facility.eaveHeight}</div>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
                <div className="font-mono text-[10px] uppercase text-slate-400">Mobilization</div>
                <div className="mt-1 text-xs font-bold text-[#e6c86b]">{span.mobilisation}</div>
              </div>
              <div className="col-span-2 rounded-lg border border-white/10 bg-white/[0.03] p-3">
                <div className="font-mono text-[10px] uppercase text-slate-400">
                  Authority &amp; Code Alignment
                </div>
                <div className="mt-1 text-xs font-semibold text-white">{facility.authority}</div>
              </div>
            </div>

            <div className="space-y-2 text-xs leading-relaxed text-slate-300">
              <p>
                <strong className="text-white">Superstructure:</strong> {facility.roofSpec}
              </p>
              <p>
                <strong className="text-white">Scope Breakdown:</strong> {facility.typicalScope}
              </p>
              <p>
                <strong className="text-white">Floor Slab ({floor.label}):</strong> {floor.detail}
              </p>
              <p>
                <strong className="text-white">Joint Grid:</strong> {floor.jointSpacing}
              </p>
              <p>
                <strong className="text-white">Indicative Delivery:</strong> {span.schedule} (post-approval working drawings)
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-[11px] text-slate-400">
              <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-[#d4af37]" />
              Final BOQ locked after site soil &amp; drawing review.
            </div>
            <a
              href="#local-quote"
              className="btn-gold inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold text-[#061124]"
            >
              Get Exact BOQ <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
