import type { Metadata, Viewport } from "next";
import { Cinzel, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE_URL, COMPANY } from "@/data/company";
import { organizationJsonLd, websiteJsonLd } from "@/data/seo";
import { SerwistProvider } from "@serwist/turbopack/react";
import { LenisProvider } from "@/components/motion/LenisProvider";
import { LogoIntro } from "@/components/motion/LogoIntro";
import { Navbar } from "@/components/chrome/Navbar";
import { Footer } from "@/components/chrome/Footer";
import { FloatingActions } from "@/components/chrome/FloatingActions";
import { MobileBottomBar } from "@/components/chrome/MobileBottomBar";
import { DelayedQuoteModal } from "@/components/forms/DelayedQuoteModal";
import { PwaInstallPrompt } from "@/components/pwa/PwaInstallPrompt";
import { JsonLd } from "@/components/sections/JsonLd";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#061124",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Aamira — Aamira Infraventure | Best Construction Company in India",
    template: "%s",
  },
  description:
    "Aamira (Aamira Infraventure Private Limited) is a Gurugram-headquartered real estate builders and construction company in India delivering turnkey Design & Build EPC, hotels, hospitals, PEB warehouses, malls, commercial high streets, schools & civil infrastructure.",
  keywords: [...COMPANY.keywords],
  authors: [{ name: COMPANY.leadership.name, url: `${SITE_URL}/leadership` }],
  creator: COMPANY.legalName,
  publisher: COMPANY.legalName,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${cinzel.variable} ${jakarta.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#f8f7f3] text-[#0f172a] font-sans antialiased">
        <script
          type="speculationrules"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              prefetch: [
                {
                  where: {
                    and: [
                      { href_matches: "/*" },
                      { not: { href_matches: "/api/*" } },
                    ],
                  },
                  eagerness: "moderate",
                },
              ],
            }),
          }}
        />
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
        <SerwistProvider
          swUrl="/serwist/sw.js"
          disable={process.env.NODE_ENV !== "production"}
        >
          <LogoIntro />
          <LenisProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <FloatingActions />
            <MobileBottomBar />
            <DelayedQuoteModal />
            <PwaInstallPrompt />
          </LenisProvider>
        </SerwistProvider>
      </body>
    </html>
  );
}
