import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock, ArrowUpRight } from "lucide-react";
import { COMPANY } from "@/data/company";
import { SERVICES } from "@/data/services";

export function Footer() {
  return (
    <footer className="bg-blueprint-dark border-t border-[#d4af37]/25 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="space-y-4 lg:col-span-4 lg:space-y-5">
            <Link href="/" className="inline-block">
              <Image
                src="/brand/logo-light.png"
                alt="Aamira Infraventure Private Limited"
                width={240}
                height={82}
                className="h-10 w-auto object-contain sm:h-14"
              />
            </Link>
            <p className="text-sm leading-relaxed text-slate-300 max-w-sm">
              Building dependable spaces and infrastructure Pan-India through disciplined engineering, quality construction, and long-term value creation.
            </p>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-xs space-y-1">
              <div className="text-[#d4af37]">Aamira &bull; {COMPANY.legalName}</div>
              <div className="text-slate-400">
                CIN: {COMPANY.cin} &bull; {COMPANY.roc}
              </div>
            </div>
            <div className="flex flex-wrap gap-2.5 pt-1">
              {[
                { label: "LinkedIn", href: COMPANY.social.linkedin },
                { label: "Instagram", href: COMPANY.social.instagram },
                { label: "YouTube", href: COMPANY.social.youtube },
                { label: "Facebook", href: COMPANY.social.facebook },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-[#d4af37]/30 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-[#d4af37] hover:text-[#d4af37]"
                >
                  {s.label}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-[#d4af37]">
              Construction Verticals
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((svc) => (
                <li key={svc.slug}>
                  <Link
                    href={`/our-services/${svc.slug}`}
                    className="text-slate-300 transition-colors hover:text-[#e6c86b]"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links Column */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-[#d4af37]">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/about-us" className="hover:text-[#e6c86b] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/leadership" className="hover:text-[#e6c86b] transition-colors">
                  Leadership
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-[#e6c86b] transition-colors">
                  All Projects
                </Link>
              </li>
              <li>
                <Link href="/projects/done" className="hover:text-[#e6c86b] transition-colors">
                  Projects Done
                </Link>
              </li>
              <li>
                <Link href="/projects/running" className="hover:text-[#e6c86b] transition-colors">
                  Projects Running
                </Link>
              </li>
              <li>
                <Link href="/pan-india" className="hover:text-[#e6c86b] transition-colors">
                  Pan-India Execution
                </Link>
              </li>
              <li>
                <Link href="/locations" className="hover:text-[#e6c86b] transition-colors">
                  Service Locations
                </Link>
              </li>
              <li>
                <Link href="/partnership" className="hover:text-[#e6c86b] transition-colors">
                  Partnerships &amp; JVs
                </Link>
              </li>
              <li>
                <Link href="/insights" className="hover:text-[#e6c86b] transition-colors">
                  Engineering Insights
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="hover:text-[#e6c86b] transition-colors">
                  Contact &amp; Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info Column */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-[#d4af37]">
              Corporate Office (India)
            </h2>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
                <span>{COMPANY.corporateOffice.full}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
                <div className="flex flex-col gap-0.5">
                  <a href={COMPANY.phoneHref} className="hover:text-[#e6c86b] transition-colors">
                    {COMPANY.phoneDisplay}
                  </a>
                  <a href={COMPANY.phoneAltHref} className="text-xs text-slate-400 hover:text-[#e6c86b] transition-colors">
                    {COMPANY.phoneAltDisplay} (Backup)
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
                <div className="flex flex-col">
                  <a
                    href={`mailto:${COMPANY.emailPrimary}`}
                    className="hover:text-[#e6c86b] transition-colors"
                  >
                    {COMPANY.emailPrimary}
                  </a>
                  <a
                    href={`mailto:${COMPANY.emailDirector}`}
                    className="hover:text-[#e6c86b] transition-colors text-slate-400"
                  >
                    {COMPANY.emailDirector}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#d4af37]" />
                <span>{COMPANY.hours}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Regional Service Hubs Strip */}
        <div className="mt-8 border-t border-white/10 pt-6">
          <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#d4af37]">
            Regional Construction Hubs
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-300">
            <Link href="/locations/gurugram" className="hover:text-[#e6c86b] transition-colors">
              Turnkey Construction Gurugram
            </Link>
            <Link href="/locations/delhi" className="hover:text-[#e6c86b] transition-colors">
              Construction Company Delhi
            </Link>
            <Link href="/locations/delhi-ncr" className="hover:text-[#e6c86b] transition-colors">
              EPC Contractors Delhi NCR
            </Link>
            <Link href="/locations/haryana" className="hover:text-[#e6c86b] transition-colors">
              Civil Contractors Haryana
            </Link>
            <Link href="/locations/gujarat" className="hover:text-[#e6c86b] transition-colors">
              PEB Contractors Gujarat
            </Link>
            <Link href="/locations/rajasthan" className="hover:text-[#e6c86b] transition-colors">
              Hotel Builders Rajasthan
            </Link>
            <Link href="/locations/faridabad" className="hover:text-[#e6c86b] transition-colors">
              DI Pipeline Faridabad
            </Link>
            <Link href="/locations/ghaziabad" className="hover:text-[#e6c86b] transition-colors">
              FM2 Flooring Ghaziabad
            </Link>
            <Link href="/locations/lucknow" className="hover:text-[#e6c86b] transition-colors">
              School Builders Lucknow
            </Link>
            <Link href="/locations/bihar" className="hover:text-[#e6c86b] transition-colors">
              Hospital Builders Bihar
            </Link>
          </div>
        </div>

        {/* Bottom Legal Strip */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 pb-16 text-center text-xs text-slate-400 sm:mt-12 sm:flex-row sm:pt-8 sm:text-left md:pb-0">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-[#d4af37] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-[#d4af37] transition-colors">
              Terms of Service
            </Link>
            <Link href="/llms.txt" className="hover:text-[#d4af37] transition-colors">
              llms.txt
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
