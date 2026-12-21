import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, Phone, ShieldCheck } from "lucide-react";
import { COMPANY } from "@/data/company";
import { FaqSection } from "@/components/sections/FaqSection";

export const GD_HOTEL_FAQS = [
  {
    question: "Who is executing The Grand Dreams (GD Hotel) construction in Kapashera, Delhi?",
    answer:
      "Aamira Infraventure Private Limited is executing the RCC superstructure, banquet hall framing, basement works, and hospitality civil infrastructure for The Grand Dreams (GD Hotel, Kapashera, New Delhi) for owner firm AroraCrest Holdings.",
  },
  {
    question: "Does Aamira Infraventure build luxury hotels and banquet halls across India?",
    answer:
      "Yes. As one of the specialized luxury hotel and hospitality construction contractors in India and turnkey construction companies in India, we execute five-star resorts, business hotels, banquet halls, and commercial hospitality complexes nationwide up to Rs. 25 Crore per contract.",
  },
  {
    question: "What structural engineering standards are used for GD Hotel Kapashera?",
    answer:
      "The Grand Dreams follows IS 456 reinforced concrete standards, IS 1893 Seismic Zone-IV earthquake-resistant design, IS 13920 ductile detailing, high-load transfer girders for column-free banquet halls, and strict concrete cube and Fe-550D steel testing.",
  },
  {
    question: "Can Aamira Infraventure handle both civil structure and turnkey hotel MEP/interiors?",
    answer:
      "Yes. Under our single-window Design & Build EPC contractors in India model, we handle excavation, RCC superstructure, waterproofing, glass facade, ACP cladding, HVAC, electrical, fire-fighting, plumbing, and turnkey hotel interior fit-outs.",
  },
  {
    question: "How can hospitality promoters or landowners start a hotel or commercial project with Aamira?",
    answer:
      "Call +91 98525-90489 (Primary) or +91 75038-15376 (Backup), or submit your plot and project brief on our Contact page for a feasibility study, BOQ cost estimate, and construction schedule.",
  },
];

const HOSPITALITY_AND_CONSTRUCTION_KEYWORDS: string[] = [
  "GD Hotel Kapashera Delhi construction",
  "The Grand Dreams hotel and banquet building",
  "AroraCrest Holdings hotel project Delhi",
  "luxury hotel and hospitality construction contractors in India",
  "turnkey construction company in India",
  "civil construction and infrastructure contractors in India",
  "design and build EPC contractors in India",
  "hotel and banquet building construction company India",
  "commercial hotel interior fit-out and civil construction services",
  "turnkey resort and boutique hotel construction contractors",
  "hospitality sector general contractors and builders India",
  "banquet hall and wedding resort construction India",
  "column-free banquet hall structural engineering India",
  "RCC superstructure contractors for hotels in India",
  "multi-level basement hotel construction India",
  "five-star hotel civil contractors India",
  "hospitality infrastructure development company India",
  "hotel renovation and structural expansion contractors India",
  "PEB and industrial warehouse construction company India",
  "hospital and healthcare construction company in India",
  "shopping mall and retail destination builders in India",
  "commercial high street retail development company in India",
  "residential high street and mixed-use builders in India",
  "school and university campus construction contractors in India",
  "construction project management consultancy in India",
  "industrial warehouse FM2 flooring and polish contractor India",
  "ductile iron DI water pipeline laying contractor India",
  "joint venture land development partners in India",
  "best real estate and civil infrastructure developer in India",
  "end-to-end turnkey construction companies in India",
  "EPC contractors for commercial and industrial projects in India",
  "fast-track commercial and industrial construction contractors",
  "Grade-A commercial office space construction company India",
  "high-rise commercial building construction company India",
  "structural glazing and glass facade contractors India",
  "ACP cladding and aluminium window facade builders India",
  "hotel MEP HVAC and fire-fighting contractors India",
  "VRV chiller HVAC installation for hotels India",
  "NBC Part 4 fire safety compliant hotel builders India",
  "basement crystalline waterproofing contractors India",
  "seismic Zone-IV RCC building contractors New Delhi",
  "IS 1893 earthquake resistant building construction India",
  "tower crane civil construction contractors Delhi",
  "post-tensioned and heavy transfer girder builders India",
  "commercial kitchen exhaust and STP civil contractors India",
  "acoustic guestroom partition construction India",
  "turnkey hotel woodwork and false ceiling contractors India",
  "interlocking paver driveway and landscaping contractors India",
  "BOQ estimation and value engineering consultancy India",
  "Rs 25 crore turnkey civil EPC contractor India",
  "hotel builders in New Delhi and North India",
  "hospitality construction contractors in Haryana and UP",
  "resort construction company in Madhya Pradesh and Rajasthan",
  "commercial and hotel contractors in Bihar and East India",
  "hotel construction company in Mumbai Pune Maharashtra",
  "hospitality builders in Bengaluru Hyderabad Chennai South India",
  "pre-engineered building PEB manufacturers and builders India",
  "TR34 FM2 superflat concrete flooring contractor India",
  "NABH compliant hospital construction contractors India",
  "single-window civil electrical mechanical contractors India",
];

const ENGINEERING_MATRIX = [
  {
    phase: "01. Deep Foundation & Basement Retaining",
    spec: "M30/M35 RMC + Integral Crystalline Waterproofing",
    scope:
      "Excavation, contiguous shoring, raft/isolated footings, and waterproofed multi-level basement slabs for GD Hotel parking, chiller plants, DG sets, and banquet back-of-house logistics.",
  },
  {
    phase: "02. RCC Superstructure & Banquet Transfer Spans",
    spec: "Fe-550D TMT Rebar + IS 1893 / IS 13920 Ductile Detailing",
    scope:
      "Tower-crane assisted vertical RCC framing, deep transfer girders for column-free grand banquet halls, and precision-leveled guestroom floor plates.",
  },
  {
    phase: "03. Hospitality MEP, HVAC & Fire-Fighting Shafts",
    spec: "NBC Part 4 Assembly & Hotel Fire Compliance",
    scope:
      "Pre-sleeved vertical risers for centralized HVAC chillers/VRV, commercial kitchen exhausts, pressurized fire staircases, sprinkler mains, STP, and rainwater harvesting.",
  },
  {
    phase: "04. Acoustic Guestrooms, Facade & Turnkey Finishes",
    spec: "STC-Rated Partitions + Solar-Control DGU & ACP Facade",
    scope:
      "72-hour flood-tested wet cores, acoustic guestroom walls, glass curtain facades, ACP cladding, false ceilings, woodwork, and landscaped arrival courts.",
  },
];

export function GdHotelSeoDeepDive() {
  return (
    <>
      <section className="border-t border-[#e2dfd7] bg-white py-12 text-[#0f172a] sm:py-16">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:space-y-14 sm:px-6 lg:px-8">
          {/* Editorial Overview & Pan-India Hotel Construction Authority */}
          <div className="grid items-start gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-3 sm:space-y-5 lg:col-span-7">
              <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9a6e04] sm:text-xs sm:tracking-[0.2em]">
                Hospitality EPC &amp; Civil Engineering Deep Dive
              </div>
              <h2 className="font-display text-2xl font-semibold text-[#0b2249] sm:text-4xl">
                GD Hotel (The Grand Dreams), Kapashera Delhi — Benchmark in Luxury Hotel &amp; Banquet Construction Across India
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                Executed by <strong>Aamira Infraventure Private Limited</strong> for <strong>AroraCrest Holdings</strong>, <strong>The Grand Dreams (GD Hotel)</strong> at Kapashera, New Delhi showcases how disciplined <strong>hotel and banquet building construction</strong> pairs heavy civil engineering with five-star hospitality functionality. As one of India&apos;s trusted <strong>luxury hotel and hospitality construction contractors</strong> and <strong>turnkey construction companies in India</strong>, our engineering team manages deep foundations, tower-crane RCC superstructures, column-free banquet transfer spans, and pre-coordinated MEP risers under strict site safety and quality controls.
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                Beyond New Delhi, our <strong>Pan-India civil construction and infrastructure contractors</strong> division mobilizes across Haryana, Uttar Pradesh, Bihar, Madhya Pradesh, Rajasthan, Maharashtra, Gujarat, Karnataka, Telangana, and Tamil Nadu—delivering <strong>design and build EPC contracts</strong> up to {COMPANY.contractCapacity} across luxury hotels, wedding resorts, banquet halls, multi-specialty NABH hospitals, Grade-A commercial offices, shopping malls, PEB industrial warehouses with TR34 FM2 flooring, schools, SLRB bridges, and DI water pipelines.
              </p>
            </div>

            <div className="lg:col-span-5 rounded-3xl border border-[#d4af37]/40 bg-[#061124] p-7 text-white space-y-5 shadow-xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#e6c86b]">
                <Building2 className="h-4 w-4" /> Build Your Hotel or Commercial Asset
              </div>
              <h3 className="font-display text-2xl font-semibold">
                Partner With India&apos;s Turnkey Hospitality &amp; EPC Builders
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
                Whether planning a boutique hotel, grand banquet destination, commercial high street, or institutional campus anywhere in India, get an itemized BOQ review and execution timeline from our engineering desk.
              </p>
              <div className="flex flex-col gap-3 pt-1">
                <Link
                  href="/contact-us"
                  className="btn-gold inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#061124]"
                >
                  Request Hospitality &amp; EPC Quote <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={COMPANY.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#d4af37]/45 px-6 py-3 text-xs font-semibold text-[#e6c86b] hover:bg-[#d4af37]/15"
                >
                  <Phone className="h-4 w-4" /> Call {COMPANY.phoneDisplay} (Primary)
                </a>
              </div>
            </div>
          </div>

          {/* Engineering Specifications Table */}
          <div className="space-y-4">
            <h3 className="font-display text-2xl font-semibold text-[#0b2249]">
              Civil, Structural &amp; MEP Engineering Matrix — GD Hotel &amp; Pan-India Hospitality Builds
            </h3>
            <div className="overflow-x-auto rounded-2xl border border-[#e2dfd7]">
              <table className="w-full min-w-[540px] text-left text-xs sm:text-sm">
                <thead className="bg-[#0b2249] text-white">
                  <tr>
                    <th className="px-3.5 py-3 font-display sm:px-5 sm:py-4">Construction Stage</th>
                    <th className="px-3.5 py-3 font-display sm:px-5 sm:py-4">Technical Standard</th>
                    <th className="px-3.5 py-3 font-display sm:px-5 sm:py-4">Execution Scope</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2dfd7]">
                  {ENGINEERING_MATRIX.map((row, idx) => (
                    <tr
                      key={row.phase}
                      className={idx % 2 === 0 ? "bg-white" : "bg-[#f8f7f3]"}
                    >
                      <td className="px-5 py-4 font-semibold text-[#0b2249]">
                        {row.phase}
                      </td>
                      <td className="px-5 py-4 font-medium text-[#9a6e04]">
                        {row.spec}
                      </td>
                      <td className="px-5 py-4 text-slate-600">{row.scope}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pan-India Hospitality & Construction Keyword Coverage Directory */}
          <div className="space-y-4 rounded-2xl border border-[#e2dfd7] bg-[#f8f7f3] p-5 sm:space-y-6 sm:rounded-3xl sm:p-10">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9a6e04]">
              <ShieldCheck className="h-4 w-4" /> Pan-India Construction, Hospitality &amp; EPC Capabilities
            </div>
            <h3 className="font-display text-2xl font-semibold text-[#0b2249]">
              Turnkey Hotel, Banquet, Commercial &amp; Civil Construction Services Across India
            </h3>
            <p className="text-sm leading-relaxed text-slate-600">
              Backed by our heritage from MR Infratech Projects (Est. 2018), a 50+ member permanent engineering and labor workforce, and Rs. 25 Crore contract execution capacity, Aamira Infraventure executes all specialized hotel, banquet, commercial, healthcare, industrial, and civil infrastructure scopes nationwide:
            </p>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {HOSPITALITY_AND_CONSTRUCTION_KEYWORDS.map((kw) => (
                <div
                  key={kw}
                  className="flex items-start gap-2 rounded-xl border border-[#e2dfd7] bg-white px-3.5 py-2.5 text-xs font-medium text-[#0b2249]"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9a6e04]" />
                  <span>{kw}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FaqSection
        title="GD Hotel (The Grand Dreams) & Hospitality Construction FAQs"
        subtitle="Technical, structural, and turnkey EPC answers for hotel and commercial projects across India."
        faqs={GD_HOTEL_FAQS}
      />
    </>
  );
}
