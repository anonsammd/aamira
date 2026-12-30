"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Compass, Layers, ShieldCheck, Wind } from "lucide-react";

const GIDC_ZONES = [
  {
    id: "sanand",
    label: "GIDC Sanand & Changodar",
    authority: "GIDC + GDCR Gujarat + GPCB",
    soilProfile: "Deep alluvial & localized expansive clay pockets requiring SBC soil checks.",
    focus: "Auto ancillary plants, pharma manufacturing, cleanrooms & Grade-A PEB logistics parks.",
  },
  {
    id: "bavla",
    label: "Bavla & Aslali Belt",
    authority: "GIDC / AUDA + Gujarat Fire Service",
    soilProfile: "Variable black-cotton clay needing stabilized lime/granular sub-base before slab pours.",
    focus: "3PL e-commerce fulfillment warehouses, cold chains, container yards & FM2 flooring.",
  },
  {
    id: "sghighway",
    label: "SG Highway & Sindhu Bhavan",
    authority: "AMC Ahmedabad / AUDA + GDCR",
    soilProfile: "Urban alluvial strata; deep basements require engineered shoring & waterproofing.",
    focus: "Corporate office towers, commercial high-street showrooms, hospitals & business hotels.",
  },
  {
    id: "vatva",
    label: "Vatva & Naroda Industrial",
    authority: "GIDC + GPCB Effluent & Safety Norms",
    soilProfile: "Mature industrial plots requiring slab coring, moisture tests & retrofit assessment.",
    focus: "Factory structural extensions, floor rehabilitation, STP/ETP civil tanks & DI pipelines.",
  },
] as const;

const VERTICAL_SPECS = [
  {
    id: "peb",
    label: "PEB Factory / Shed",
    seismic: "IS 1893 Zone III + IS 800 Ductile Portal Bracing",
    wind: "IS 875 Part 3 Basic Wind Speed (39 m/s Ahmedabad zone)",
    slab: "M30+ heavy-duty machine/rack slab with steel-armored dowel joints",
    mobilization: "14–21 days Pan-India engineering team & plant setup",
  },
  {
    id: "fm2",
    label: "3PL FM2 Warehouse",
    seismic: "IS 1893 Zone III Clear-Span PEB + Mezzanine Frame",
    wind: "IS 875 Part 3 uplift-verified standing-seam insulated roof",
    slab: "TR34 FM2 laser-screed superflat slab + lithium-silicate diamond polish",
    mobilization: "10–14 days specialized flooring crew mobilization",
  },
  {
    id: "commercial",
    label: "Commercial / High-Street",
    seismic: "IS 1893 Zone III + IS 13920 Ductile RCC Frame",
    wind: "Facade mullion & DGU structural glazing wind-pressure verification",
    slab: "Post-tensioned or flat-slab parking & showroom floor plates",
    mobilization: "14–21 days site barricading, QA/QC lab & supervision desk",
  },
  {
    id: "hospital",
    label: "Hospital / Business Hotel",
    seismic: "IS 1893 Zone III Importance Factor I = 1.5 (Hospitals)",
    wind: "IS 875 Part 3 Envelope + Cool-Roof Thermal Insulation",
    slab: "4.0m–4.5m OT/ICU clinical heights or acoustic guestroom slabs",
    mobilization: "14–21 days turnkey Design & Build EPC launch",
  },
] as const;

export function AhmedabadGidcComplianceTool() {
  const [zoneId, setZoneId] = useState<string>("sanand");
  const [verticalId, setVerticalId] = useState<string>("fm2");

  const zone = GIDC_ZONES.find((z) => z.id === zoneId) ?? GIDC_ZONES[0];
  const vertical = VERTICAL_SPECS.find((v) => v.id === verticalId) ?? VERTICAL_SPECS[1];

  return (
    <div className="border border-[#0d1526] bg-white">
      <div className="grid border-b border-[#0d1526] lg:grid-cols-12">
        <div className="border-b border-[#0d1526] bg-[#0d1526] p-6 text-white lg:col-span-5 lg:border-b-0 lg:border-r">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#e6c86b]">
            04 / Interactive Matrix
          </div>
          <h3 className="mt-2 font-display text-2xl font-semibold leading-snug">
            GIDC &amp; Seismic Zone-III Engineering Explorer
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-slate-300">
            Configure your Ahmedabad corridor and asset class to inspect IS 1893 Zone-III, IS 875 Part 3 wind load, soil checking, and GDCR compliance specs.
          </p>
        </div>

        <div className="grid gap-5 p-6 lg:col-span-7 lg:grid-cols-2">
          <div>
            <div className="mb-2.5 flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#0d1526]">
              <Compass className="h-3.5 w-3.5 text-[#9a6e04]" /> Corridor / Estate
            </div>
            <div className="grid gap-1.5">
              {GIDC_ZONES.map((z) => (
                <button
                  key={z.id}
                  type="button"
                  aria-pressed={zoneId === z.id}
                  onClick={() => setZoneId(z.id)}
                  className={`flex items-center justify-between border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                    zoneId === z.id
                      ? "border-[#0d1526] bg-[#0d1526] text-white"
                      : "border-slate-300 bg-white text-[#0d1526] hover:border-[#0d1526]"
                  }`}
                >
                  <span>{z.label}</span>
                  {zoneId === z.id && <CheckCircle2 className="h-3.5 w-3.5 text-[#e6c86b]" />}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-2.5 flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#0d1526]">
              <Layers className="h-3.5 w-3.5 text-[#9a6e04]" /> Project Vertical
            </div>
            <div className="grid gap-1.5">
              {VERTICAL_SPECS.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  aria-pressed={verticalId === v.id}
                  onClick={() => setVerticalId(v.id)}
                  className={`flex items-center justify-between border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                    verticalId === v.id
                      ? "border-[#9a6e04] bg-[#fcf6e3] text-[#0d1526]"
                      : "border-slate-300 bg-white text-[#0d1526] hover:border-[#9a6e04]"
                  }`}
                >
                  <span>{v.label}</span>
                  {verticalId === v.id && <CheckCircle2 className="h-3.5 w-3.5 text-[#9a6e04]" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Output Specs Row */}
      <div className="grid divide-y divide-[#0d1526]/15 md:grid-cols-2 md:divide-x md:divide-y-0 lg:grid-cols-4">
        <div className="p-5">
          <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#9a6e04]">
            <ShieldCheck className="h-3.5 w-3.5" /> Seismic Spec
          </div>
          <p className="mt-2 text-xs font-semibold leading-relaxed text-[#0d1526]">
            {vertical.seismic}
          </p>
        </div>

        <div className="p-5">
          <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#9a6e04]">
            <Wind className="h-3.5 w-3.5" /> Wind Load Spec
          </div>
          <p className="mt-2 text-xs font-semibold leading-relaxed text-[#0d1526]">
            {vertical.wind}
          </p>
        </div>

        <div className="p-5">
          <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#9a6e04]">
            Slab / Structure
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-700">{vertical.slab}</p>
        </div>

        <div className="flex flex-col justify-between bg-[#f8f7f3] p-5">
          <div>
            <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0d1526]">
              Authority &amp; Soil
            </div>
            <p className="mt-1 text-xs font-semibold text-[#9a6e04]">{zone.authority}</p>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-600">{zone.soilProfile}</p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#0d1526]/15 bg-[#f8f7f3] px-6 py-4">
        <div className="text-xs text-slate-700">
          <strong className="text-[#0d1526]">{zone.label}:</strong> {zone.focus} &bull;{" "}
          <span className="font-semibold text-[#9a6e04]">{vertical.mobilization}</span>
        </div>
        <a
          href="#local-quote"
          className="inline-flex items-center gap-2 bg-[#0d1526] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#e6c86b] transition-colors hover:bg-[#1a2b4a]"
        >
          Request Tender BOQ <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
