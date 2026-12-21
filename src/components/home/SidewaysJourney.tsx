import { SidewaysJourneyEnhancer } from "@/components/home/SidewaysJourneyEnhancer";

export interface JourneyStep {
  step: string;
  title: string;
  desc: string;
}

export function SidewaysJourney({ steps }: { steps: JourneyStep[] }) {
  return (
    <section
      id="sideways-journey-section"
      className="min-h-[360px] [overflow-x:clip] bg-[#061124] py-12 text-white sm:py-20 lg:min-h-[210vh] lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:sticky lg:top-28 lg:px-8">
        <div className="max-w-2xl space-y-2 sm:space-y-3">
          <p className="text-xs font-medium text-[#d4af37] sm:text-sm">
            Disciplined Delivery Framework
          </p>
          <h2 className="font-display text-2xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
            How We Take Projects From Blueprint To Handover
          </h2>
        </div>

        {/* Vertical Timeline on Mobile; Sticky Horizontal Track on Desktop */}
        <div
          id="sideways-journey-viewport"
          className="mt-7 overflow-x-visible sm:mt-10 lg:overflow-hidden"
        >
          <div
            id="sideways-journey-track"
            className="relative flex flex-col gap-3.5 border-l-2 border-[#d4af37]/35 pl-5 sm:gap-6 sm:pl-6 lg:w-max lg:flex-row lg:gap-7 lg:border-l-0 lg:pl-0"
          >
            {steps.map((st, idx) => (
              <article
                key={st.step}
                className="relative rounded-xl border border-[#d4af37]/25 bg-[#0b2249]/75 p-4 shadow-lg sm:rounded-2xl sm:p-7 lg:w-[340px] lg:shrink-0 xl:w-[370px]"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[26px] top-5 h-2.5 w-2.5 rounded-full border-2 border-[#d4af37] bg-[#061124] sm:-left-[31px] sm:top-8 sm:h-3.5 sm:w-3.5 lg:hidden"
                />
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl font-bold text-[#d4af37] sm:text-3xl">
                    {st.step}
                  </span>
                  <span className="text-[11px] text-slate-400 sm:text-xs">
                    Stage {idx + 1} of {steps.length}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-base font-semibold text-white sm:mt-4 sm:text-xl">
                  {st.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:mt-2 sm:text-sm">
                  {st.desc}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Desktop Scroll Progress Track */}
        <div
          aria-hidden="true"
          className="mt-10 hidden h-1 w-full overflow-hidden rounded-full bg-white/10 lg:block"
        >
          <div
            id="sideways-journey-progress"
            className="h-full w-full origin-left bg-gradient-to-r from-[#b5891d] via-[#e6c86b] to-[#d4af37]"
          />
        </div>
      </div>

      <SidewaysJourneyEnhancer
        sectionId="sideways-journey-section"
        viewportId="sideways-journey-viewport"
        trackId="sideways-journey-track"
        progressId="sideways-journey-progress"
      />
    </section>
  );
}
