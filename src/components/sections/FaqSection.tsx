"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import type { FaqEntry } from "@/data/faqs";
import { cn } from "@/lib/utils";

interface FaqSectionProps {
  title?: string;
  subtitle?: string;
  faqs: FaqEntry[];
  theme?: "light" | "dark";
}

export function FaqSection({
  title = "Frequently Asked Questions",
  subtitle = "Direct engineering, commercial, and execution answers for Delhi NCR promoters & partners.",
  faqs,
  theme = "light",
}: FaqSectionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const isDark = theme === "dark";

  return (
    <section
      className={cn(
        "py-20",
        isDark ? "bg-[#07152d] text-white" : "bg-[#f8f7f3] text-[#0f172a]"
      )}
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <p
            className={cn(
              "text-sm font-semibold",
              isDark ? "text-[#d4af37]" : "text-[#9a6e04]"
            )}
          >
            Engineering &amp; Commercial Clarity
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
            {title}
          </h2>
          <p
            className={cn(
              "mt-3 text-sm sm:text-base",
              isDark ? "text-slate-300" : "text-slate-600"
            )}
          >
            {subtitle}
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <div
                key={faq.question}
                className={cn(
                  "rounded-2xl border transition-colors",
                  isDark
                    ? isOpen
                      ? "border-[#d4af37]/50 bg-[#0b2249]/80"
                      : "border-white/10 bg-white/[0.03]"
                    : isOpen
                    ? "border-[#9a6e04]/50 bg-white shadow-md"
                    : "border-[#e2dfd7] bg-white/80"
                )}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-base font-semibold leading-snug">
                    {faq.question}
                  </span>
                  <span
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border",
                      isDark
                        ? "border-[#d4af37]/40 text-[#d4af37]"
                        : "border-[#0b2249]/20 text-[#0b2249]"
                    )}
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>

                <div
                  id={panelId}
                  className="accordion-panel"
                  data-open={isOpen ? "true" : "false"}
                >
                  <div>
                    <div
                      className={cn(
                        "border-t px-6 pb-5 pt-4 text-sm leading-relaxed sm:text-base",
                        isDark
                          ? "border-white/10 text-slate-300"
                          : "border-slate-100 text-slate-600"
                      )}
                    >
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
