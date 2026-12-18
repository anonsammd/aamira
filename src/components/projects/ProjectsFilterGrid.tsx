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
    <div className="space-y-10">
      {/* Category Filter Tabs */}
      <div
        className="flex flex-wrap gap-2"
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
                "rounded-full px-4 py-2.5 text-xs font-semibold transition-all",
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
      <div ref={gridRef} className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((proj) => (
          <article
            key={proj.slug}
            data-flip-id={proj.slug}
            className="project-card group flex flex-col overflow-hidden rounded-3xl border border-[#e2dfd7] bg-white shadow-sm transition-colors hover:border-[#d4af37] hover:shadow-xl"
          >
            <Link
              href={`/projects/${proj.slug}`}
              className="flex flex-1 flex-col"
            >
              <div className="relative h-60 w-full overflow-hidden">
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
                    "absolute right-3 top-3 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider shadow",
                    proj.status === "Ongoing"
                      ? "bg-[#d4af37] text-[#061124]"
                      : "border border-emerald-400/40 bg-[#061124]/85 text-emerald-300"
                  )}
                >
                  {proj.status === "Ongoing" ? "Running" : "Completed"}
                </span>
                <span className="absolute bottom-3 left-4 inline-flex items-center gap-1 rounded-full bg-[#061124]/85 px-3 py-1 text-xs text-[#e6c86b]">
                  <MapPin className="h-3 w-3" /> {proj.location}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between space-y-3 p-6">
                <div>
                  <div className="text-xs font-semibold text-[#9a6e04]">
                    {proj.category} • {proj.client}
                  </div>
                  <h2 className="mt-1 font-display text-xl font-semibold text-[#0b2249] transition-colors group-hover:text-[#9a6e04]">
                    {proj.title}
                  </h2>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
                    {proj.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 pt-2 text-xs font-bold tracking-wide text-[#0b2249]">
                  <span>View Case Study</span>
                  <ArrowRight className="h-4 w-4 text-[#9a6e04]" />
                </div>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
