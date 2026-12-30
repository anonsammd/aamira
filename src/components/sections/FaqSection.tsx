"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { AAMIRA_BRAND_FAQS, type FaqEntry } from "@/data/faqs";
import { cn } from "@/lib/utils";

interface FaqSectionProps {
  title?: string;
  subtitle?: string;
  faqs: FaqEntry[];
  theme?: "light" | "dark";
}

export function FaqSection({
  title = "Frequently Asked Questions",
  subtitle = "Direct engineering, commercial, and execution answers for Pan-India promoters & partners.",
  faqs,
  theme = "light",
}: FaqSectionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const isDark = theme === "dark";
  const seenQuestions = new Set(faqs.map((f) => f.question));
  const allFaqs = [
    ...faqs,
    ...AAMIRA_BRAND_FAQS.filter((f) => !seenQuestions.has(f.question)),
  ];

  return (
    <section
      className={cn(
        "py-12 sm:py-20",
        isDark ? "bg-[#07152d] text-white" : "bg-[#f8f7f3] text-[#0f172a]"
      )}
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 text-center sm:mb-10">
          <p
            className={cn(
              "text-xs font-semibold sm:text-sm",
              isDark ? "text-[#d4af37]" : "text-[#9a6e04]"
            )}
          >
            Engineering &amp; Commercial Clarity
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-semibold sm:mt-2 sm:text-4xl">
            {title}
          </h2>
          <p
            className={cn(
              "mt-2 text-xs sm:mt-3 sm:text-base",
              isDark ? "text-slate-300" : "text-slate-600"
            )}
          >
            {subtitle}
          </p>
        </div>

        <div className="space-y-2.5 sm:space-y-3">
          {allFaqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <div
                key={faq.question}
                className={cn(
                  "rounded-xl border transition-colors sm:rounded-2xl",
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
                  className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left sm:gap-4 sm:px-6 sm:py-5"
                >
                  <span className="text-sm font-semibold leading-snug sm:text-base">
                    {faq.question}
                  </span>
                  <span
                    className={cn(
                      "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border sm:h-8 sm:w-8",
                      isDark
                        ? "border-[#d4af37]/40 text-[#d4af37]"
                        : "border-[#0b2249]/20 text-[#0b2249]"
                    )}
                  >
                    {isOpen ? (
                      <Minus className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    ) : (
                      <Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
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
                        "border-t px-4 pb-4 pt-3 text-xs leading-relaxed sm:px-6 sm:pb-5 sm:pt-4 sm:text-base",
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
