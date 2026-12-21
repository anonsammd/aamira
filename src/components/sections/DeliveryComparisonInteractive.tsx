"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface TrackOption {
  id: string;
  label: string;
  heading: string;
  bestFor: string;
  riskOwner: string;
  costControl: string;
  deliverables: string[];
  ctaLabel: string;
  ctaHref: string;
}

const TRACKS: TrackOption[] = [
  {
    id: "design-build",
    label: "Turnkey Design & Build",
    heading: "Single-Window EPC & Turnkey Construction",
    bestFor:
      "Hospitals, hotels, commercial high streets, PEB warehouses, schools & infrastructure across India.",
    riskOwner:
      "One accountable partner across engineering, procurement, civil superstructure, MEP & handover.",
    costControl:
      "Value-engineered BOQ & locked specifications before excavation begins.",
    deliverables: [
      "Architectural + IS 1893 Zone-IV structural + clash-free MEP alignment",
      "Direct steel/RMC mill procurement and milestone-linked billing",
      "Full civil construction, facade glazing, waterproofing & commissioning",
    ],
    ctaLabel: "Explore Design & Build",
    ctaHref: "/our-services/design-and-build",
  },
  {
    id: "pmc",
    label: "Consultancy & PMC",
    heading: "Independent BOQ Audit, Tendering & Site PMC",
    bestFor:
      "Pan-India promoters, medical trusts & investors seeking independent technical and cost control.",
    riskOwner:
      "Owner retains direct vendor contracts while Aamira governs quality, schedules & RA bills.",
    costControl:
      "Zero-error BOQ verification, rate analysis, steel/cement reconciliation & variation prevention.",
    deliverables: [
      "Pre-tender structural & MEP value engineering review",
      "Contractor pre-qualification, SLA contracts & daily QA/QC checklists",
      "Weekly S-curve progress dashboards & recovery schedules",
    ],
    ctaLabel: "Explore Consultancy & PMC",
    ctaHref: "/our-services/construction-consultancy",
  },
  {
    id: "retrofit",
    label: "Renovation & Expansion",
    heading: "NDT Structural Retrofitting & Live-Facility Upgrades",
    bestFor:
      "Running hospitals, offices, retail complexes & warehouses needing additional floors or modern facades.",
    riskOwner:
      "Engineered phased containment keeps active tenants and operations running safely.",
    costControl:
      "Leverages verified existing RCC capacity via UPV/Rebound Hammer testing instead of full demolition.",
    deliverables: [
      "Non-Destructive Testing (NDT) & column/footing load verification",
      "Lightweight steel/composite floor additions & facade curtain walls",
      "FM2 superflat floor grinding, joint armoring & densification",
    ],
    ctaLabel: "Explore Renovation & Expansion",
    ctaHref: "/our-services/renovation-and-expansion",
  },
  {
    id: "jv",
    label: "Landowner Joint Venture",
    heading: "Joint Development & Institutional Execution Alliances",
    bestFor:
      "Prime commercial, hospitality, healthcare & mixed-use landholders across India.",
    riskOwner:
      "Shared development framework aligning land potential with capital & execution discipline.",
    costControl:
      "Transparent FAR optimization, capex modeling & milestone governance from day one.",
    deliverables: [
      "Confidential site feasibility & MCD/DTCP/HSVP bylaw study",
      "Structured JV/JD commercial model tailored to parcel yield",
      "Turnkey Design & Build delivery through asset commissioning",
    ],
    ctaLabel: "Explore Land Partnerships",
    ctaHref: "/partnership",
  },
];

export function DeliveryComparisonInteractive() {
  const [activeId, setActiveId] = useState(TRACKS[0].id);
  const track = TRACKS.find((t) => t.id === activeId) ?? TRACKS[0];

  return (
    <div className="rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-4 shadow-sm sm:rounded-3xl sm:p-10">
      <div className="no-scrollbar flex gap-2 overflow-x-auto border-b border-[#e2dfd7] pb-3.5 sm:flex-wrap sm:overflow-visible sm:pb-5" role="tablist" aria-label="Compare construction delivery models">
        {TRACKS.map((t) => {
          const active = t.id === track.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveId(t.id)}
              className={cn(
                "shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-[11px] font-semibold transition-all sm:px-4 sm:py-2.5 sm:text-xs",
                active
                  ? "bg-[#0b2249] text-white shadow-md"
                  : "border border-[#e2dfd7] bg-white text-slate-700 hover:border-[#d4af37]"
              )}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      <div className="mt-5 grid gap-5 sm:mt-7 sm:gap-8 lg:grid-cols-12">
        <div className="space-y-3 sm:space-y-4 lg:col-span-6">
          <h3 className="font-display text-xl font-semibold text-[#0b2249] sm:text-3xl">
            {track.heading}
          </h3>
          <div className="space-y-3 text-sm text-slate-700">
            <p>
              <strong className="text-[#0b2249]">Best Suited For:</strong>{" "}
              {track.bestFor}
            </p>
            <p>
              <strong className="text-[#0b2249]">Accountability Model:</strong>{" "}
              {track.riskOwner}
            </p>
            <p>
              <strong className="text-[#0b2249]">Cost &amp; BOQ Control:</strong>{" "}
              {track.costControl}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href={track.ctaHref}
              className="inline-flex items-center gap-2 rounded-full bg-[#0b2249] px-6 py-3 text-xs font-bold tracking-wide text-white hover:bg-[#163870]"
            >
              {track.ctaLabel} <ArrowRight className="h-3.5 w-3.5 text-[#d4af37]" />
            </Link>
            <Link
              href="/contact-us#quote-section"
              className="inline-flex items-center gap-2 rounded-full border border-[#0b2249]/25 bg-white px-6 py-3 text-xs font-bold tracking-wide text-[#0b2249] hover:border-[#d4af37]"
            >
              Request Technical Review
            </Link>
          </div>
        </div>

        <div className="rounded-2xl border border-[#d4af37]/30 bg-white p-6 lg:col-span-6">
          <div className="text-xs font-semibold text-[#9a6e04]">
            Core Deliverables Under This Track
          </div>
          <ul className="mt-4 space-y-3">
            {track.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9a6e04]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
