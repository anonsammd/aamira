import type { Metadata } from "next";
import { COMPANY, SITE_URL } from "./company";

export interface PageSeoInput {
  title: string; // Must stay strictly < 60 chars
  description: string; // Must stay strictly < 160 chars
  path: string;
  keywords?: string[];
  ogImage?: string;
  type?: "website" | "article";
}

export function buildMetadata(input: PageSeoInput): Metadata {
  if (input.title.length >= 60) {
    throw new Error(`SEO Title >= 60 chars (${input.title.length}): ${input.title}`);
  }
  if (input.description.length >= 160) {
    throw new Error(
      `SEO Description >= 160 chars (${input.description.length}): ${input.description}`
    );
  }

  const canonical = input.path === "/" ? SITE_URL : `${SITE_URL}${input.path}`;
  const ogImg = input.ogImage ? `${SITE_URL}${input.ogImage}` : `${SITE_URL}/opengraph-image`;

  return {
    title: input.title,
    description: input.description,
    keywords: input.keywords,
    alternates: {
      canonical,
    },
    openGraph: {
      title: input.title,
      description: input.description,
      url: canonical,
      siteName: COMPANY.brandName,
      locale: "en_IN",
      type: input.type || "website",
      images: [
        {
          url: ogImg,
          width: 1200,
          height: 630,
          alt: input.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
      images: [ogImg],
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "GeneralContractor", "LocalBusiness"],
    "@id": `${SITE_URL}/#organization`,
    name: COMPANY.legalName,
    alternateName: [COMPANY.brandName, COMPANY.shortName, "MR Infratech Projects"],
    url: SITE_URL,
    logo: `${SITE_URL}/brand/logo-dark.png`,
    image: `${SITE_URL}/images/projects/grand-dreams-hero.jpg`,
    description: COMPANY.about.intro,
    disambiguatingDescription:
      "Aamira Infraventure Private Limited (CIN: U42909HR2026PTC140790), headquartered in Gurugram, Haryana, evolved from MR Infratech Projects (Est. 2018) and delivers turnkey civil construction, PEB warehouses, NABH-ready hospitals, hotels, and EPC infrastructure across Delhi NCR, Haryana, Gujarat, Rajasthan, and Pan-India.",
    telephone: COMPANY.phoneDisplay,
    email: COMPANY.emailPrimary,
    foundingDate: COMPANY.incorporationDate,
    knowsAbout: [
      "Turnkey Construction & Design-Build EPC",
      "NABH-Ready Hospital Construction",
      "Luxury Hotel & Banquet Construction",
      "PEB Steel Structures & Industrial Warehousing",
      "TR34 FM2 Superflat Concrete Flooring",
      "Ductile Iron (DI) Water Supply Pipelines",
      "Seismic Zone-IV RCC Engineering",
      "Construction Project Management Consultancy (PMC)",
    ],
    founder: {
      "@type": "Person",
      "@id": `${SITE_URL}/leadership#manish-rai`,
      name: COMPANY.leadership.name,
      jobTitle: COMPANY.leadership.role,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY.corporateOffice.street,
      addressLocality: COMPANY.corporateOffice.city,
      addressRegion: COMPANY.corporateOffice.state,
      postalCode: COMPANY.corporateOffice.postalCode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: COMPANY.corporateOffice.lat,
      longitude: COMPANY.corporateOffice.lng,
    },
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "City", name: "Gurugram" },
      { "@type": "City", name: "Gurgaon" },
      { "@type": "City", name: "New Delhi" },
      { "@type": "AdministrativeArea", name: "Delhi NCR" },
      { "@type": "City", name: "Faridabad" },
      { "@type": "City", name: "Ghaziabad" },
      { "@type": "City", name: "Noida" },
      { "@type": "City", name: "Lucknow" },
      { "@type": "City", name: "Ahmedabad" },
      { "@type": "City", name: "Surat" },
      { "@type": "City", name: "Vadodara" },
      { "@type": "City", name: "Jaipur" },
      { "@type": "City", name: "Neemrana" },
      { "@type": "City", name: "Bhiwadi" },
      { "@type": "City", name: "Patna" },
      { "@type": "State", name: "Haryana" },
      { "@type": "State", name: "Gujarat" },
      { "@type": "State", name: "Rajasthan" },
      { "@type": "State", name: "Uttar Pradesh" },
      { "@type": "State", name: "Bihar" },
      { "@type": "State", name: "Madhya Pradesh" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "11:00",
        closes: "20:00",
      },
    ],
    sameAs: [
      COMPANY.social.linkedin,
      COMPANY.social.instagram,
      COMPANY.social.youtube,
      COMPANY.social.facebook,
    ],
  };
}

export function locationBusinessJsonLd(loc: {
  slug: string;
  name: string;
  regionLabel: string;
  description: string;
  areaServed: string[];
  services: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    "@id": `${SITE_URL}/locations/${loc.slug}#service-area`,
    name: `${COMPANY.brandName} — ${loc.name}`,
    url: `${SITE_URL}/locations/${loc.slug}`,
    description: loc.description,
    telephone: COMPANY.phoneDisplay,
    email: COMPANY.emailPrimary,
    parentOrganization: { "@id": `${SITE_URL}/#organization` },
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY.corporateOffice.street,
      addressLocality: COMPANY.corporateOffice.city,
      addressRegion: COMPANY.corporateOffice.state,
      postalCode: COMPANY.corporateOffice.postalCode,
      addressCountry: "IN",
    },
    areaServed: loc.areaServed.map((name) => ({
      "@type": name === "India" ? "Country" : "Place",
      name,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `Construction & EPC Services in ${loc.regionLabel}`,
      itemListElement: loc.services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s },
      })),
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: COMPANY.brandName,
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: "en-IN",
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
}

export function serviceJsonLd(svc: {
  name: string;
  description: string;
  path: string;
  image: string;
  category: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: svc.name,
    serviceType: svc.category,
    description: svc.description,
    url: `${SITE_URL}${svc.path}`,
    image: svc.image ? `${SITE_URL}${svc.image}` : `${SITE_URL}/opengraph-image`,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: [
      "India",
      "Gurugram",
      "Gurgaon",
      "New Delhi",
      "Delhi NCR",
      "Haryana",
      "Gujarat",
      "Rajasthan",
      "Uttar Pradesh",
      "Bihar",
      "Faridabad",
      "Ghaziabad",
      "Lucknow",
      "Ahmedabad",
      "Jaipur",
    ],
  };
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/leadership#manish-rai`,
    name: COMPANY.leadership.name,
    jobTitle: COMPANY.leadership.role,
    worksFor: { "@id": `${SITE_URL}/#organization` },
    url: `${SITE_URL}/leadership`,
    image: `${SITE_URL}${COMPANY.leadership.image}`,
    email: COMPANY.emailDirector,
    description: COMPANY.leadership.summary,
  };
}
