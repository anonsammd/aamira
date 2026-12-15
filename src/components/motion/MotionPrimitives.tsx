"use client";

import { useEffect, useRef, useState } from "react";
import { loadGsapScrollTrigger } from "@/lib/gsap-lazy";
import { cn } from "@/lib/utils";

interface GsapRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  stagger?: number;
}

/**
 * Near-viewport GSAP reveal. Content is rendered at opacity 1 in SSR HTML and
 * stays readable with reduced motion or if JS fails.
 */
export function GsapReveal({
  children,
  className,
  delay = 0,
  y = 22,
  stagger = 0,
}: GsapRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof IntersectionObserver === "undefined") return;

    let cancelled = false;
    let ctx: { revert: () => void } | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();

        loadGsapScrollTrigger().then(({ gsap }) => {
          if (cancelled || !el) return;
          ctx = gsap.context(() => {
            const targets = stagger > 0 ? Array.from(el.children) : el;
            gsap.fromTo(
              targets,
              { opacity: 0.25, y },
              {
                opacity: 1,
                y: 0,
                duration: 0.65,
                delay,
                stagger: stagger > 0 ? stagger : 0,
                ease: "power3.out",
                clearProps: "transform,opacity",
              }
            );
          }, el);
        });
      },
      { rootMargin: "40px 0px", threshold: 0.08 }
    );

    observer.observe(el);
    return () => {
      cancelled = true;
      observer.disconnect();
      ctx?.revert();
    };
  }, [delay, stagger, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

interface ParallaxFrameProps {
  children: React.ReactNode;
  className?: string;
  speed?: number;
}

export function ParallaxFrame({
  children,
  className,
  speed = -10,
}: ParallaxFrameProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const inner = innerRef.current;
    if (!wrap || !inner) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof IntersectionObserver === "undefined") return;

    let cancelled = false;
    let ctx: { revert: () => void } | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();

        loadGsapScrollTrigger().then(({ gsap }) => {
          if (cancelled || !wrap || !inner) return;
          ctx = gsap.context(() => {
            gsap.fromTo(
              inner,
              { yPercent: -speed / 2 },
              {
                yPercent: speed / 2,
                ease: "none",
                scrollTrigger: {
                  trigger: wrap,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.6,
                },
              }
            );
          }, wrap);
        });
      },
      { rootMargin: "350px 0px" }
    );

    observer.observe(wrap);
    return () => {
      cancelled = true;
      observer.disconnect();
      ctx?.revert();
    };
  }, [speed]);

  return (
    <div ref={wrapRef} className={cn("overflow-hidden", className)}>
      <div ref={innerRef} className="relative h-full w-full will-change-transform">
        {children}
      </div>
    </div>
  );
}

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  className?: string;
}

export function AnimatedCounter({
  value,
  suffix = "",
  className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof IntersectionObserver === "undefined") return;

    let rafId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();

        const duration = 900;
        const start = performance.now();

        const step = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setDisplay(Math.round(value * eased));
          if (t < 1) {
            rafId = requestAnimationFrame(step);
          }
        };

        rafId = requestAnimationFrame(step);
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [value]);

  return (
    <span ref={ref} className={className}>
      {display}
      {suffix}
    </span>
  );
}

export function BlueprintRule({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof IntersectionObserver === "undefined") return;

    let cancelled = false;
    let ctx: { revert: () => void } | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();

        loadGsapScrollTrigger().then(({ gsap }) => {
          if (cancelled || !el) return;
          ctx = gsap.context(() => {
            gsap.fromTo(
              el,
              { scaleX: 0, transformOrigin: "left center" },
              {
                scaleX: 1,
                duration: 0.8,
                ease: "power3.out",
                clearProps: "transform",
              }
            );
          }, el);
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => {
      cancelled = true;
      observer.disconnect();
      ctx?.revert();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "h-px w-full bg-gradient-to-r from-[#d4af37] via-[#d4af37]/40 to-transparent",
        className
      )}
    />
  );
}
