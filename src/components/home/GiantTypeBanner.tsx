import { GiantTypeEnhancer } from "@/components/home/GiantTypeEnhancer";

export function GiantTypeBanner() {
  return (
    <section
      id="giant-type-section"
      aria-label="Aamira Infraventure motto"
      className="relative min-h-[150px] overflow-hidden border-y border-[#d4af37]/25 bg-[#061124] py-10 text-white sm:min-h-[340px] sm:py-24 lg:min-h-[380px] lg:py-28"
    >
      <div className="relative mx-auto max-w-[100vw] px-4 sm:px-6 lg:px-8">
        <div className="relative flex flex-col gap-1.5 sm:gap-5">
          <div
            id="giant-type-top"
            className="font-display text-[clamp(1.6rem,8vw,7.4rem)] font-semibold leading-[1.04] tracking-tight text-[#f8f7f3] will-change-transform"
          >
            Building today,
          </div>

          <svg
            id="giant-type-swoosh"
            viewBox="0 0 1200 68"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            preserveAspectRatio="none"
            className="pointer-events-none h-6 w-full will-change-transform sm:h-12 lg:h-14"
          >
            <defs>
              <linearGradient
                id="giant-swoosh-grad"
                x1="0"
                y1="34"
                x2="1200"
                y2="34"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#c99b26" stopOpacity="0.25" />
                <stop offset="35%" stopColor="#e6c86b" stopOpacity="1" />
                <stop offset="75%" stopColor="#d4af37" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#e6c86b" stopOpacity="0.3" />
              </linearGradient>
            </defs>
            <path
              d="M12 58 C310 12, 740 2, 1188 26 C770 16, 330 28, 12 62 Z"
              fill="url(#giant-swoosh-grad)"
            />
          </svg>

          <div
            id="giant-type-bottom"
            className="self-end text-right font-display text-[clamp(1.6rem,8vw,7.4rem)] font-semibold leading-[1.04] tracking-tight text-gold-gradient will-change-transform"
          >
            shaping tomorrow.
          </div>
        </div>
      </div>

      <GiantTypeEnhancer
        sectionId="giant-type-section"
        topId="giant-type-top"
        bottomId="giant-type-bottom"
        swooshId="giant-type-swoosh"
      />
    </section>
  );
}
