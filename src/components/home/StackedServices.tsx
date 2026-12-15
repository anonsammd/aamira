import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import type { ServiceItem } from "@/data/services";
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
    <section className="bg-blueprint-dark py-24 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-[#d4af37]">
              Core Construction Verticals
            </p>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl lg:text-5xl">
              Specialized Delivery Across Flagship Asset Classes
            </h2>
          </div>
          <Link
            href="/our-services"
            className="inline-flex items-center gap-2 self-start rounded-full border border-[#d4af37]/50 px-6 py-3 text-xs font-bold tracking-wide text-[#e6c86b] transition-colors hover:bg-[#d4af37] hover:text-[#061124] md:self-auto"
          >
            Explore Services <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Sticky Stacked Panels (Hospitals, Hotels, Malls, Design & Build) */}
        <div
          id="stacked-services-panels"
          className="mt-14 min-h-[1100px] space-y-8"
        >
          {featuredServices.map((svc, idx) => (
            <article
              key={svc.slug}
              style={{ top: `calc(5.5rem + ${idx * 14}px)` }}
              className="stacked-panel sticky overflow-hidden rounded-3xl border border-[#d4af37]/30 bg-[#0b2249] shadow-2xl shadow-black/40 will-change-transform"
            >
              <div className="grid items-stretch lg:grid-cols-12">
                <div className="relative min-h-[240px] lg:col-span-5 lg:min-h-[380px]">
                  <Image
                    src={svc.image}
                    alt={`Illustrative architectural render for ${svc.title}`}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061124]/80 via-transparent to-[#061124]/25 lg:bg-gradient-to-r lg:from-transparent lg:to-[#0b2249]/85" />
                  <span className="absolute left-4 top-4 rounded-full border border-[#d4af37]/40 bg-[#061124]/85 px-3 py-1 text-xs font-medium text-[#e6c86b]">
                    {svc.index} &bull; {svc.category}
                  </span>
                  <span className="absolute bottom-4 left-4 rounded-full border border-white/15 bg-[#061124]/80 px-2.5 py-0.5 text-[11px] text-slate-200">
                    Illustrative image
                  </span>
                </div>

                <div className="flex flex-col justify-between space-y-6 p-7 sm:p-10 lg:col-span-7">
                  <div className="space-y-4">
                    <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                      {svc.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                      {svc.geoAnswerBlock}
                    </p>
                    <ul className="grid gap-2.5 pt-1 sm:grid-cols-2">
                      {svc.deliverables.slice(0, 4).map((d) => (
                        <li
                          key={d.label}
                          className="flex items-start gap-2 text-xs text-slate-200 sm:text-sm"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
                          <span>{d.label}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                    <span className="text-xs text-slate-300">
                      {svc.primaryKeyword}
                    </span>
                    <Link
                      href={`/our-services/${svc.slug}`}
                      className="inline-flex items-center gap-2 rounded-full btn-gold px-6 py-3 text-xs font-bold tracking-wide"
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
        <div className="mt-20 border-t border-white/10 pt-14">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                Our Construction Verticals
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                Direct technical pages for every sector Aamira Infraventure executes across Gurgaon, Delhi NCR, and North India.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {allServices.map((svc) => (
              <Link
                key={svc.slug}
                href={`/our-services/${svc.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0b2249]/55 p-6 transition-all hover:-translate-y-0.5 hover:border-[#d4af37]/60 hover:bg-[#0b2249]/85"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#e6c86b]">
                    <span>
                      {svc.index} &bull; {svc.category}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#d4af37] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <h4 className="font-display text-lg font-semibold text-white group-hover:text-[#e6c86b]">
                    {svc.title}
                  </h4>
                  <p className="line-clamp-2 text-sm leading-relaxed text-slate-300">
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
