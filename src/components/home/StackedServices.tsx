import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import type { ServiceItem } from "@/data/services";
import { ArchitecturalFrame } from "@/components/brand/ArchitecturalFrame";
import { StackedServicesEnhancer } from "@/components/home/StackedServicesEnhancer";

interface StackedServicesProps {
  featuredServices: ServiceItem[];
  allServices: ServiceItem[];
}

export function StackedServices({
  featuredServices,
  allServices,
}: StackedServicesProps) {
  return (
    <section className="bg-blueprint-dark py-12 text-white sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end md:gap-6">
          <div className="max-w-2xl space-y-2 sm:space-y-3">
            <p className="text-xs font-medium text-[#d4af37] sm:text-sm">
              Core Construction Verticals
            </p>
            <h2 className="font-display text-2xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
              Specialized Delivery Across Flagship Asset Classes
            </h2>
          </div>
          <Link
            href="/our-services"
            className="inline-flex items-center gap-2 self-start rounded-full border border-[#d4af37]/50 px-4 py-2 text-[11px] font-bold tracking-wide text-[#e6c86b] transition-colors hover:bg-[#d4af37] hover:text-[#061124] sm:px-6 sm:py-3 sm:text-xs md:self-auto"
          >
            Explore Services <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </Link>
        </div>

        {/* Sticky Stacked Panels on desktop; clean card list on mobile */}
        <div
          id="stacked-services-panels"
          className="mt-8 space-y-4 sm:mt-12 sm:space-y-6 lg:mt-14 lg:min-h-[1100px] lg:space-y-8"
        >
          {featuredServices.map((svc, idx) => (
            <article
              key={svc.slug}
              style={{ ["--stack-top" as string]: `calc(5.5rem + ${idx * 14}px)` }}
              className="stacked-panel relative overflow-hidden rounded-2xl border border-[#d4af37]/30 bg-[#0b2249] shadow-xl shadow-black/40 lg:sticky lg:top-[var(--stack-top)] lg:rounded-3xl lg:shadow-2xl lg:will-change-transform"
            >
              <div className="grid items-stretch lg:grid-cols-12">
                <div className="relative min-h-[180px] sm:min-h-[240px] lg:col-span-5 lg:min-h-[380px]">
                  <ArchitecturalFrame
                    src={svc.image}
                    alt={`${svc.title} across India`}
                    label={svc.title}
                    sublabel="Service Photography Slot Prepared"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="h-full w-full"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061124]/80 via-transparent to-[#061124]/25 lg:bg-gradient-to-r lg:from-transparent lg:to-[#0b2249]/85" />
                  <span className="absolute left-3 top-3 rounded-full border border-[#d4af37]/40 bg-[#061124]/85 px-2.5 py-0.5 text-[10px] font-medium text-[#e6c86b] sm:left-4 sm:top-4 sm:px-3 sm:py-1 sm:text-xs">
                    {svc.index} &bull; {svc.category}
                  </span>
                </div>

                <div className="flex flex-col justify-between space-y-4 p-4 sm:space-y-6 sm:p-8 lg:col-span-7 lg:p-10">
                  <div className="space-y-3 sm:space-y-4">
                    <h3 className="font-display text-lg font-semibold leading-snug text-white sm:text-2xl lg:text-3xl">
                      {svc.title}
                    </h3>
                    <p className="text-[13px] leading-relaxed text-slate-200 sm:text-base">
                      {svc.geoAnswerBlock}
                    </p>
                    <ul className="grid gap-2 pt-0.5 sm:grid-cols-2 sm:gap-2.5 sm:pt-1">
                      {svc.deliverables.slice(0, 4).map((d) => (
                        <li
                          key={d.label}
                          className="flex items-start gap-2 text-xs text-slate-200 sm:text-sm"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#d4af37] sm:h-4 sm:w-4" />
                          <span>{d.label}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col gap-3 border-t border-white/10 pt-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:pt-5">
                    <span className="text-[11px] text-slate-300 sm:text-xs">
                      {svc.primaryKeyword}
                    </span>
                    <Link
                      href={`/our-services/${svc.slug}`}
                      className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full btn-gold px-5 text-[11px] font-bold tracking-wide sm:h-auto sm:w-auto sm:px-6 sm:py-3 sm:text-xs"
                    >
                      Explore {svc.shortTitle}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
        <StackedServicesEnhancer targetId="stacked-services-panels" />

        {/* All Services Linked Below */}
        <div className="mt-12 border-t border-white/10 pt-10 sm:mt-20 sm:pt-14">
          <div className="mb-5 flex flex-col gap-1.5 sm:mb-8 sm:flex-row sm:items-end sm:justify-between sm:gap-2">
            <div>
              <h3 className="font-display text-xl font-semibold text-white sm:text-3xl">
                Our Construction Verticals
              </h3>
              <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                Direct technical pages for every sector Aamira Infraventure executes across India.
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {allServices.map((svc) => (
              <Link
                key={svc.slug}
                href={`/our-services/${svc.slug}`}
                className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#0b2249]/55 p-4 transition-all active:bg-[#0b2249]/85 sm:rounded-2xl sm:p-6 lg:hover:-translate-y-0.5 lg:hover:border-[#d4af37]/60 lg:hover:bg-[#0b2249]/85"
              >
                <div className="space-y-1.5 sm:space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-[#e6c86b] sm:text-xs">
                    <span>
                      {svc.index} &bull; {svc.category}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#d4af37] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-4 sm:w-4" />
                  </div>
                  <h4 className="font-display text-base font-semibold text-white group-hover:text-[#e6c86b] sm:text-lg">
                    {svc.title}
                  </h4>
                  <p className="line-clamp-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                    {svc.heroSummary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
