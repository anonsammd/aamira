export interface GsapModules {
  gsap: typeof import("gsap").default;
  ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger;
}

let cachedPromise: Promise<GsapModules> | null = null;

/**
 * Dynamically loads GSAP and ScrollTrigger once when an animated section
 * approaches the viewport, keeping them out of the initial critical bundle.
 */
export function loadGsapScrollTrigger(): Promise<GsapModules> {
  if (!cachedPromise) {
    cachedPromise = Promise.all([
      import("gsap"),
      import("gsap/ScrollTrigger"),
    ]).then(([gsapMod, stMod]) => {
      const gsap = gsapMod.default;
      const ScrollTrigger = stMod.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);
      return { gsap, ScrollTrigger };
    });
  }
  return cachedPromise;
}
