"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  X,
  Phone,
  ArrowUpRight,
  Building2,
  Download,
} from "lucide-react";
import { COMPANY } from "@/data/company";
import { SERVICES } from "@/data/services";
import { cn } from "@/lib/utils";

const NAV_SERVICES = SERVICES.filter((s) => s.slug !== "industrial-warehousing");
const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about-us" },
  { label: "Projects Done", href: "/projects/done" },
  { label: "Projects Running", href: "/projects/running" },
  { label: "Pan-India", href: "/pan-india" },
  { label: "Partnership", href: "/partnership" },
  { label: "Leadership", href: "/leadership" },
];

export function Navbar() {
  const pathname = usePathname();
  const [servicesOpenPath, setServicesOpenPath] = useState<string | null>(null);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileDrawerRef = useRef<HTMLDivElement>(null);

  const servicesOpen = servicesOpenPath === pathname;
  const mobileOpen = mobileOpenPath === pathname;

  // Keyboard access & focus trapping for the mobile menu
  useEffect(() => {
    if (!mobileOpen) return;

    const drawer = mobileDrawerRef.current;
    const toggleBtn = menuButtonRef.current;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const getFocusable = (): HTMLElement[] => {
      const items: HTMLElement[] = [];
      if (toggleBtn) items.push(toggleBtn);
      if (drawer) {
        const drawerFocusables = drawer.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        items.push(...Array.from(drawerFocusables));
      }
      return items;
    };

    const firstDrawerLink = drawer?.querySelector<HTMLElement>("a[href], button");
    firstDrawerLink?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setMobileOpenPath(null);
        toggleBtn?.focus();
        return;
      }

      if (e.key === "Tab") {
        const focusables = getFocusable();
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (e.shiftKey) {
          if (!active || active === first || !focusables.includes(active)) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (!active || active === last || !focusables.includes(active)) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className="fixed inset-x-0 top-0 z-50 border-b border-[#d4af37]/20 bg-[#061124]/95 pt-[env(safe-area-inset-top)] shadow-lg shadow-black/20 backdrop-blur-md transition-colors duration-300"
    >
      {/* Top Utility Strip (Desktop) */}
      <div className="hidden border-b border-white/10 bg-[#040c1a]/75 text-xs text-slate-300 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5">
          <div className="flex items-center gap-5">
            <span className="font-medium tracking-wide text-[#e6c86b]">
              Pan-India &bull; Turnkey EPC &bull; Civil &amp; PEB Execution
            </span>
            <span className="text-slate-400">{COMPANY.hours}</span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href={COMPANY.phoneHref}
              className="flex items-center gap-1.5 transition-colors hover:text-[#d4af37]"
            >
              <Phone className="h-3.5 w-3.5 text-[#d4af37]" />
              {COMPANY.phoneDisplay}
            </a>
            <a
              href={`mailto:${COMPANY.emailPrimary}`}
              className="transition-colors hover:text-[#d4af37]"
            >
              {COMPANY.emailPrimary}
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:py-3"
      >
        <Link
          href="/"
          className="relative flex items-center gap-2 focus-visible:outline-none"
          aria-label="Aamira Infraventure Home"
        >
          <Image
            src="/brand/logo-light.png"
            alt="Aamira Infraventure Logo"
            width={220}
            height={75}
            loading="eager"
            sizes="(max-width: 640px) 150px, 220px"
            className="h-8 w-auto object-contain sm:h-11 lg:h-12"
          />
        </Link>

        {/* Desktop Links */}
        <div className="hidden items-center gap-6 text-sm font-medium text-slate-100 lg:flex">
          {NAV_LINKS.slice(0, 2).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "transition-colors hover:text-[#d4af37]",
                pathname === item.href && "text-[#d4af37]"
              )}
            >
              {item.label}
            </Link>
          ))}

          {/* Services Mega Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpenPath(pathname)}
            onMouseLeave={() => setServicesOpenPath(null)}
            onFocus={() => setServicesOpenPath(pathname)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setServicesOpenPath(null);
              }
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setServicesOpenPath(null);
              }
            }}
          >
            <Link
              href="/our-services"
              className={cn(
                "flex items-center gap-1 py-2 transition-colors hover:text-[#d4af37]",
                pathname.startsWith("/our-services") && "text-[#d4af37]"
              )}
              aria-expanded={servicesOpen}
            >
              Services
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform duration-200",
                  servicesOpen && "rotate-180"
                )}
              />
            </Link>

            <div
              className={cn(
                "absolute left-1/2 top-full w-[640px] -translate-x-1/2 pt-2 transition-all duration-150",
                servicesOpen
                  ? "pointer-events-auto translate-y-0 opacity-100"
                  : "pointer-events-none translate-y-2 opacity-0"
              )}
              aria-hidden={!servicesOpen}
            >
              <div className="rounded-2xl border border-[#d4af37]/25 bg-[#07152d]/98 p-5 shadow-2xl shadow-black/50 backdrop-blur-xl">
                <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2.5">
                  <span className="text-xs font-semibold text-[#d4af37]">
                    Specialized Construction Verticals
                  </span>
                  <Link
                    href="/our-services"
                    tabIndex={servicesOpen ? 0 : -1}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-[#d4af37]"
                  >
                    All Services <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {NAV_SERVICES.map((svc) => (
                    <Link
                      key={svc.slug}
                      href={`/our-services/${svc.slug}`}
                      tabIndex={servicesOpen ? 0 : -1}
                      className={cn(
                        "group rounded-lg border border-transparent p-2.5 transition-all hover:border-[#d4af37]/30 hover:bg-white/5",
                        pathname === `/our-services/${svc.slug}` &&
                          "border-[#d4af37]/40 bg-white/10"
                      )}
                    >
                      <div className="text-[11px] text-[#d4af37]/85">
                        {svc.index} &bull; {svc.category}
                      </div>
                      <div className="mt-0.5 text-xs font-semibold text-white group-hover:text-[#e6c86b]">
                        {svc.shortTitle}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {NAV_LINKS.slice(2).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "transition-colors hover:text-[#d4af37]",
                pathname === item.href && "text-[#d4af37]"
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href="/Aamira-Infraventure-Company-Profile.pdf"
            download="Aamira-Infraventure-Company-Profile.pdf"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/50 bg-white/5 px-4 py-2.5 text-xs font-semibold tracking-wide text-[#e6c86b] transition-colors hover:border-[#d4af37] hover:bg-[#d4af37]/15"
          >
            <Download className="h-3.5 w-3.5" />
            Company Profile
          </a>
          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 rounded-full btn-gold px-5 py-2.5 text-xs font-bold tracking-wide shadow-lg shadow-[#d4af37]/20 transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            <Building2 className="h-3.5 w-3.5" />
            Request Quote
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMobileOpenPath(mobileOpen ? null : pathname)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#d4af37]/30 bg-white/5 text-white transition-colors active:bg-white/10 lg:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          ref={mobileDrawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          data-lenis-prevent
          className="border-t border-[#d4af37]/20 bg-[#061124]/98 backdrop-blur-xl lg:hidden"
        >
          <div className="max-h-[calc(100dvh-3.5rem)] space-y-4 overflow-y-auto px-4 py-4 pb-[max(5.5rem,env(safe-area-inset-bottom))]">
            <div className="grid grid-cols-2 gap-1.5">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpenPath(null)}
                  className={cn(
                    "rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-medium text-slate-100 active:bg-white/10",
                    pathname === item.href && "border-[#d4af37]/50 bg-[#d4af37]/10 text-[#d4af37]"
                  )}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/our-services"
                onClick={() => setMobileOpenPath(null)}
                className={cn(
                  "rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-medium text-slate-100 active:bg-white/10",
                  pathname === "/our-services" &&
                    "border-[#d4af37]/50 bg-[#d4af37]/10 text-[#d4af37]"
                )}
              >
                All Services
              </Link>
            </div>

            <div className="border-t border-white/10 pt-3">
              <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#d4af37]">
                Construction Verticals
              </p>
              <div className="grid grid-cols-1 gap-1">
                {NAV_SERVICES.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/our-services/${s.slug}`}
                    onClick={() => setMobileOpenPath(null)}
                    className="rounded-lg px-2.5 py-2 text-xs text-slate-200 active:bg-white/10 hover:bg-white/5 hover:text-[#d4af37]"
                  >
                    {s.index}. {s.title}
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2 pt-2">
              <a
                href="/Aamira-Infraventure-Company-Profile.pdf"
                download="Aamira-Infraventure-Company-Profile.pdf"
                onClick={() => setMobileOpenPath(null)}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-[#d4af37]/50 bg-[#d4af37]/10 px-4 py-2.5 text-xs font-semibold text-[#e6c86b]"
              >
                <Download className="h-3.5 w-3.5" />
                Download Company Profile (PDF)
              </a>
              <Link
                href="/contact-us"
                onClick={() => setMobileOpenPath(null)}
                className="flex w-full items-center justify-center gap-2 rounded-full btn-gold px-4 py-2.5 text-xs font-bold"
              >
                Request a Project Quote
              </Link>
              <a
                href={COMPANY.phoneHref}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-[#d4af37]/40 px-4 py-2.5 text-xs font-medium text-white"
              >
                <Phone className="h-3.5 w-3.5 text-[#d4af37]" />
                {COMPANY.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
