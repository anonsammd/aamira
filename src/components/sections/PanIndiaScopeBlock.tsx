import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

interface ScopeGroup {
  heading: string;
  description: string;
  items: string[];
}

interface PanIndiaScopeBlockProps {
  eyebrow?: string;
  title: string;
  intro: string;
  groups?: ScopeGroup[];
}

const DEFAULT_GROUPS: ScopeGroup[] = [
  {
    heading: "Turnkey EPC, Design-Build & PMC",
    description:
      "Single-window execution and cost governance for private promoters, trusts, and corporate developers across India.",
    items: [
      "Turnkey construction company in India",
      "Design and build EPC contractors in India",
      "Civil construction and infrastructure contractors in India",
      "Construction project management consultancy in India",
      "Value engineering and BOQ cost optimization",
      "Joint venture land development partners in India",
    ],
  },
  {
    heading: "Industrial, Warehousing & Heavy Civil",
    description:
      "High-load industrial floors, PEB steel sheds, bridges, and municipal water supply networks built to IS & IRC codes.",
    items: [
      "PEB and industrial warehouse construction company India",
      "Industrial warehouse FM2 flooring and polish contractor India",
      "Ductile iron DI water pipeline laying contractor India",
      "Factory unit and heavy industrial shed builders India",
      "SLRB canal bridges, culverts & CC/bituminous roads",
      "Rainwater harvesting & STP sewerage infrastructure",
    ],
  },
  {
    heading: "Healthcare, Hospitality & Commercial",
    description:
      "Specialized institutional, medical, retail, and hospitality structures delivered on schedule across North, East, West & South India.",
    items: [
      "Hospital and healthcare construction company in India",
      "Luxury hotel and hospitality construction contractors in India",
      "Shopping mall and retail destination builders in India",
      "Commercial high street retail development company in India",
      "Residential high street and mixed-use builders in India",
      "School and university campus construction contractors in India",
    ],
  },
];

export function PanIndiaScopeBlock({
  eyebrow = "Pan-India Engineering & Execution Directory",
  title,
  intro,
  groups = DEFAULT_GROUPS,
}: PanIndiaScopeBlockProps) {
  return (
    <section className="border-t border-[#e2dfd7] bg-white py-10 text-[#0f172a] sm:py-16">
      <div className="mx-auto max-w-7xl space-y-6 px-4 sm:space-y-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end md:gap-4">
          <div className="max-w-3xl space-y-1.5 sm:space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9a6e04] sm:text-xs sm:tracking-[0.18em]">
              {eyebrow}
            </p>
            <h2 className="font-display text-xl font-semibold text-[#0b2249] sm:text-3xl">
              {title}
            </h2>
            <p className="text-xs leading-relaxed text-slate-600 sm:text-base">
              {intro}
            </p>
          </div>
          <Link
            href="/contact-us"
            className="inline-flex h-9 shrink-0 items-center justify-center gap-2 self-start rounded-full border border-[#0b2249]/20 px-4 text-[11px] font-bold text-[#0b2249] transition-colors hover:border-[#d4af37] hover:text-[#9a6e04] sm:h-auto sm:px-5 sm:py-2.5 sm:text-xs md:self-auto"
          >
            Discuss Your Tender <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-3.5 sm:gap-6 lg:grid-cols-3">
          {groups.map((grp) => (
            <div
              key={grp.heading}
              className="space-y-3 rounded-xl border border-[#e2dfd7] bg-[#f8f7f3] p-4 sm:space-y-4 sm:rounded-2xl sm:p-6"
            >
              <div>
                <h3 className="font-display text-lg font-semibold text-[#0b2249]">
                  {grp.heading}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {grp.description}
                </p>
              </div>
              <ul className="space-y-2 border-t border-[#e2dfd7] pt-3">
                {grp.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs font-medium text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9a6e04]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
