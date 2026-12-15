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
      className="min-h-[420px] [overflow-x:clip] bg-[#061124] py-20 text-white lg:min-h-[210vh] lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:sticky lg:top-28 lg:px-8">
        <div className="max-w-2xl space-y-3">
          <p className="text-sm font-medium text-[#d4af37]">
            Disciplined Delivery Framework
          </p>
          <h2 className="font-display text-3xl font-semibold sm:text-4xl lg:text-5xl">
            How We Take Projects From Blueprint To Handover
          </h2>
        </div>

        {/* Vertical Timeline on Mobile; Sticky Horizontal Track on Desktop */}
        <div
          id="sideways-journey-viewport"
          className="mt-10 overflow-x-visible lg:overflow-hidden"
        >
          <div
            id="sideways-journey-track"
            className="relative flex flex-col gap-6 border-l-2 border-[#d4af37]/35 pl-6 lg:w-max lg:flex-row lg:gap-7 lg:border-l-0 lg:pl-0"
          >
            {steps.map((st, idx) => (
              <article
                key={st.step}
                className="relative rounded-2xl border border-[#d4af37]/25 bg-[#0b2249]/75 p-7 shadow-lg lg:w-[340px] lg:shrink-0 xl:w-[370px]"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] top-8 h-3.5 w-3.5 rounded-full border-2 border-[#d4af37] bg-[#061124] lg:hidden"
                />
                <div className="flex items-center justify-between">
                  <span className="font-display text-3xl font-bold text-[#d4af37]">
                    {st.step}
                  </span>
                  <span className="text-xs text-slate-400">
                    Stage {idx + 1} of {steps.length}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-white">
                  {st.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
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
