import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle, Phone, RefreshCw, WifiOff } from "lucide-react";
import { COMPANY } from "@/data/company";
import { AamiraMonogramSvg } from "@/components/brand/AamiraMonogramSvg";

export const metadata: Metadata = {
  title: "Offline | Aamira Infraventure",
  description:
    "You appear to be offline. Reach Aamira Infraventure directly by phone or WhatsApp.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function OfflinePage() {
  return (
    <section className="bg-blueprint-dark flex min-h-[82dvh] items-center justify-center px-4 pt-24 pb-20 text-white sm:px-6 sm:pt-32">
      <div className="glass-navy w-full max-w-xl rounded-2xl p-6 text-center shadow-2xl sm:rounded-3xl sm:p-12">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl border border-[#d4af37]/30 bg-[#f8f7f3] p-2.5">
          <AamiraMonogramSvg className="h-full w-full" />
        </div>

        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#d4af37]/35 bg-[#061124]/70 px-4 py-1.5 text-xs font-medium text-[#e6c86b]">
          <WifiOff className="h-3.5 w-3.5" />
          Connection Unavailable
        </div>

        <h1 className="mt-4 font-display text-3xl font-semibold text-white sm:text-4xl">
          You Are Currently Offline
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
          Your device has lost internet connectivity. Once you reconnect,
          refresh to load the latest pages, or contact our Pan-India engineering
          desk directly below.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <a
            href={COMPANY.phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-full btn-gold px-6 py-3.5 text-xs font-bold tracking-wide text-[#061124]"
          >
            <Phone className="h-4 w-4" />
            Call {COMPANY.phoneDisplay}
          </a>

          <a
            href={COMPANY.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#d4af37]/50 bg-[#061124]/60 px-6 py-3.5 text-xs font-bold tracking-wide text-[#e6c86b] hover:bg-[#d4af37] hover:text-[#061124]"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Desk
          </a>
        </div>

        <div className="mt-6 border-t border-white/10 pt-5">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-[#e6c86b]"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Try Returning Home
          </Link>
        </div>
      </div>
    </section>
  );
}
