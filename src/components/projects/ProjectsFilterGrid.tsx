"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import type { ProjectItem } from "@/lib/content";
import { cn } from "@/lib/utils";
import { ArchitecturalFrame } from "@/components/brand/ArchitecturalFrame";

export function ProjectsFilterGrid({
  projects,
}: {
  projects: ProjectItem[];
}) {
  const categories = [
    "All",
    ...Array.from(new Set(projects.map((p) => p.category))),
  ];
  const [active, setActive] = useState("All");
  const gridRef = useRef<HTMLDivElement>(null);
  const flipPendingRef = useRef<{
    Flip: typeof import("gsap/Flip").Flip;
    gsap: typeof import("gsap").default;
    state: ReturnType<typeof import("gsap/Flip").Flip.getState>;
  } | null>(null);

  const filtered =
    active === "All"
      ? projects
      : projects.filter((p) => p.category === active);

  async function handleSelectCategory(cat: string) {
    if (cat === active) return;
    const grid = gridRef.current;
    if (
      grid &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const [{ default: gsap }, { Flip }] = await Promise.all([
        import("gsap"),
        import("gsap/Flip"),
      ]);
      gsap.registerPlugin(Flip);
      flipPendingRef.current = {
        Flip,
        gsap,
        state: Flip.getState(grid.querySelectorAll(".project-card")),
      };
    } else {
      flipPendingRef.current = null;
    }
    setActive(cat);
  }

  useEffect(() => {
    const pending = flipPendingRef.current;
    if (!pending) return;
    flipPendingRef.current = null;

    pending.Flip.from(pending.state, {
      duration: 0.36,
      ease: "power2.out",
      stagger: 0.03,
      absolute: false,
      onEnter: (elements) =>
        pending.gsap.fromTo(
          elements,
          { opacity: 0, scale: 0.96 },
          { opacity: 1, scale: 1, duration: 0.28, ease: "power2.out" }
        ),
      onLeave: (elements) =>
        pending.gsap.to(elements, { opacity: 0, scale: 0.96, duration: 0.2 }),
    });
  }, [active]);

  return (
    <div className="space-y-6 sm:space-y-10">
      {/* Category Filter Tabs */}
      <div
        className="no-scrollbar flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
        role="tablist"
        aria-label="Filter projects by category"
      >
        {categories.map((cat) => {
          const isSelected = active === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleSelectCategory(cat)}
              className={cn(
                "shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-[11px] font-semibold transition-all sm:px-4 sm:py-2.5 sm:text-xs",
                isSelected
                  ? "btn-gold text-[#061124] shadow-md shadow-[#d4af37]/20"
                  : "border border-[#e2dfd7] bg-white text-slate-700 hover:border-[#d4af37]"
              )}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Filtered Grid */}
      <div ref={gridRef} className="grid gap-4 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((proj) => (
          <article
            key={proj.slug}
            data-flip-id={proj.slug}
            className="project-card group flex flex-col overflow-hidden rounded-2xl border border-[#e2dfd7] bg-white shadow-sm transition-colors hover:border-[#d4af37] hover:shadow-xl sm:rounded-3xl"
          >
            <Link
              href={`/projects/${proj.slug}`}
              className="flex flex-1 flex-col"
            >
              <div className="relative h-44 w-full overflow-hidden sm:h-60">
                <ArchitecturalFrame
                  src={proj.image}
                  alt={`${proj.title} — ${proj.location}`}
                  label={proj.shortTitle}
                  sublabel="Site Photography Slot Prepared"
                  className="h-full w-full"
                  imgClassName="transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061124]/80 via-transparent to-transparent" />
                <span
                  className={cn(
                    "absolute right-3 top-3 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider shadow sm:px-3 sm:py-1 sm:text-[11px]",
                    proj.status === "Ongoing"
                      ? "bg-[#d4af37] text-[#061124]"
                      : "border border-emerald-400/40 bg-[#061124]/85 text-emerald-300"
                  )}
                >
                  {proj.status === "Ongoing" ? "Running" : "Completed"}
                </span>
                <span className="absolute bottom-3 left-3 inline-flex max-w-[85%] items-center gap-1 truncate rounded-full bg-[#061124]/85 px-2.5 py-0.5 text-[10px] text-[#e6c86b] sm:left-4 sm:px-3 sm:py-1 sm:text-xs">
                  <MapPin className="h-3 w-3 shrink-0" /> <span className="truncate">{proj.location}</span>
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between space-y-2.5 p-4 sm:space-y-3 sm:p-6">
                <div>
                  <div className="text-[11px] font-semibold text-[#9a6e04] sm:text-xs">
                    {proj.category} • {proj.client}
                  </div>
                  <h2 className="mt-1 font-display text-lg font-semibold leading-snug text-[#0b2249] transition-colors group-hover:text-[#9a6e04] sm:text-xl">
                    {proj.title}
                  </h2>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 sm:mt-2 sm:line-clamp-3 sm:text-sm">
                    {proj.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 pt-2 text-[11px] font-bold tracking-wide text-[#0b2249] sm:text-xs">
                  <span>View Case Study</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#9a6e04] sm:h-4 sm:w-4" />
                </div>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
