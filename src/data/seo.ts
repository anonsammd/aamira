import type { Metadata } from "next";
import { COMPANY, SITE_URL } from "./company";
import { AAMIRA_BRAND_FAQS } from "./faqs";
import { resolveArticleTags } from "./seo-tags";

export interface PageSeoInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  articleTags?: string[];
  publishedTime?: string;
  modifiedTime?: string;
  ogTitle?: string;
  ogDescription?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  imageAlt?: string;
  ogImage?: string;
  type?: "website" | "article";
}

const DEFAULT_PUBLISHED_TIME = "2026-01-15T09:00:00+05:30";
const DEFAULT_MODIFIED_TIME = "2026-12-25T15:30:00+05:30";

export function buildMetadata(input: PageSeoInput): Metadata {
  const canonical = input.path === "/" ? SITE_URL : `${SITE_URL}${input.path}`;
  const ogImg = input.ogImage
    ? input.ogImage.startsWith("http")
      ? input.ogImage
      : `${SITE_URL}${input.ogImage}`
    : `${SITE_URL}/opengraph-image`;

  const resolvedOgTitle = input.ogTitle || input.title;
  const resolvedOgDescription = input.ogDescription || input.description;
  const resolvedTwitterTitle = input.twitterTitle || resolvedOgTitle;
  const resolvedTwitterDescription =
    input.twitterDescription || resolvedOgDescription;
  const uniqueKeywords = input.keywords
    ? Array.from(new Set(input.keywords.filter(Boolean)))
    : undefined;
  const resolvedTags = Array.from(
    new Set([
      ...(input.articleTags ?? []),
      ...resolveArticleTags(input.path, uniqueKeywords),
    ])
  );
  const publishedTime = input.publishedTime || DEFAULT_PUBLISHED_TIME;
  const modifiedTime = input.modifiedTime || DEFAULT_MODIFIED_TIME;
  const ogType = input.type ?? "website";
  const isArticle = ogType === "article";

  const openGraphBase = {
    title: resolvedOgTitle,
    description: resolvedOgDescription,
    url: canonical,
    siteName: COMPANY.brandName,
    locale: "en_IN",
    images: [
      {
        url: ogImg,
        secureUrl: ogImg,
        width: 1200,
        height: 630,
        alt: input.imageAlt || resolvedOgTitle,
      },
    ],
  };

  return {
    title: input.title,
    description: input.description,
    keywords: resolvedTags,
    alternates: {
      canonical,
    },
    openGraph: isArticle
      ? {
          ...openGraphBase,
          type: "article",
          publishedTime,
          modifiedTime,
          tags: resolvedTags,
        }
      : {
          ...openGraphBase,
          type: "website",
        },
    twitter: {
      card: "summary_large_image",
      title: resolvedTwitterTitle,
      description: resolvedTwitterDescription,
      images: [ogImg],
    },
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
    other: {
      "geo.region": "IN-HR",
      "geo.placename": "Gurugram, Delhi NCR, India",
      "geo.position": `${COMPANY.corporateOffice.lat};${COMPANY.corporateOffice.lng}`,
      ICBM: `${COMPANY.corporateOffice.lat}, ${COMPANY.corporateOffice.lng}`,
      "og:image:secure_url": ogImg,
      ...(isArticle
        ? {
            "article:published_time": publishedTime,
            "article:modified_time": modifiedTime,
          }
        : {}),
    },
  };
}

export function aioseoGraphJsonLd(input: {
  path: string;
  name: string;
  description: string;
  image?: string;
  imageAlt?: string;
  breadcrumbName: string;
  parentBreadcrumb?: { name: string; path: string };
  publishedTime?: string;
  modifiedTime?: string;
  keywords?: string[];
}) {
  const url = input.path === "/" ? SITE_URL : `${SITE_URL}${input.path}`;
  const imgUrl = input.image
    ? input.image.startsWith("http")
      ? input.image
      : `${SITE_URL}${input.image}`
    : `${SITE_URL}/opengraph-image`;
  const datePublished = input.publishedTime || DEFAULT_PUBLISHED_TIME;
  const dateModified = input.modifiedTime || DEFAULT_MODIFIED_TIME;
  const tags = resolveArticleTags(input.path, input.keywords);

  const items: Record<string, unknown>[] = [
    {
      "@type": "ListItem",
      "@id": `${SITE_URL}/#listItem`,
      position: 1,
      name: "Home",
      item: `${SITE_URL}/`,
    },
  ];
  if (input.parentBreadcrumb) {
    items.push({
      "@type": "ListItem",
      "@id": `${SITE_URL}${input.parentBreadcrumb.path}#listItem`,
      position: 2,
      name: input.parentBreadcrumb.name,
      item: `${SITE_URL}${input.parentBreadcrumb.path}`,
    });
  }
  if (input.path !== "/") {
    items.push({
      "@type": "ListItem",
      "@id": `${url}#listItem`,
      position: items.length + 1,
      name: input.breadcrumbName,
      item: url,
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumblist`,
        itemListElement: items,
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: input.name,
        description: input.description,
        inLanguage: "en-IN",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        breadcrumb: { "@id": `${url}#breadcrumblist` },
        image: {
          "@type": "ImageObject",
          url: imgUrl,
          "@id": `${url}#mainImage`,
          width: 1200,
          height: 630,
          caption: input.imageAlt || input.name,
        },
        primaryImageOfPage: { "@id": `${url}#mainImage` },
        datePublished,
        dateModified,
        keywords: tags.join(", "),
      },
    ],
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "GeneralContractor", "LocalBusiness"],
    "@id": `${SITE_URL}/#organization`,
    name: COMPANY.legalName,
    alternateName: [...COMPANY.brandAliases],
    url: SITE_URL,
    logo: `${SITE_URL}/brand/logo-dark.png`,
    image: `${SITE_URL}/images/projects/grand-dreams-hero.jpg`,
    description: COMPANY.about.intro,
    disambiguatingDescription:
      "Aamira (Aamira Infraventure Private Limited, CIN: U42909HR2026PTC140790) is a real estate builder, turnkey civil construction, PEB warehousing, and EPC infrastructure company headquartered in Gurugram, Haryana, India. Delivering projects since 2018, Aamira builds NABH-ready hospitals, luxury hotels, warehouses, commercial buildings, schools, and DI pipelines across Delhi NCR, Haryana, Gujarat, Rajasthan, Bihar, Uttar Pradesh, and Pan-India.",
    telephone: COMPANY.phoneDisplay,
    email: COMPANY.emailPrimary,
    foundingDate: COMPANY.incorporationDate,
    knowsAbout: [
      "Best Construction Company in India",
      "Turnkey Construction & Design-Build EPC",
      "Hotel & Banquet Construction Company",
      "Hospital & Healthcare Construction Company",
      "NABH-Ready Hospital Construction",
      "PEB Steel Structures & Industrial Warehousing",
      "Warehouse & Factory Construction Company",
      "Commercial Building & High-Street Construction",
      "Shopping Mall & Retail Construction",
      "School, Hostel & University Construction",
      "Residential & Mixed-Use Building Construction",
      "Building Renovation & Structural Retrofitting",
      "Construction Project Management Consultancy (PMC)",
      "TR34 FM2 Superflat Concrete Flooring",
      "Ductile Iron (DI) Water Supply Pipelines",
      "Seismic Zone-IV RCC Engineering",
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
      { "@type": "City", name: "Greater Noida" },
      { "@type": "City", name: "Lucknow" },
      { "@type": "City", name: "Ahmedabad" },
      { "@type": "City", name: "Surat" },
      { "@type": "City", name: "Vadodara" },
      { "@type": "City", name: "Jaipur" },
      { "@type": "City", name: "Neemrana" },
      { "@type": "City", name: "Bhiwadi" },
      { "@type": "City", name: "Patna" },
      { "@type": "City", name: "Aurangabad" },
      { "@type": "City", name: "Gopalganj" },
      { "@type": "City", name: "Sasaram" },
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
    name: COMPANY.exactBrand,
    alternateName: [
      COMPANY.brandName,
      COMPANY.shortName,
      COMPANY.legalName,
    ],
    description:
      "Official website of Aamira (Aamira Infraventure Private Limited) — Gurugram-headquartered real estate builders, turnkey civil construction, PEB warehouse, hospital, hotel, and EPC infrastructure company in India.",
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
  const seen = new Set(faqs.map((f) => f.question));
  const merged = [
    ...faqs,
    ...AAMIRA_BRAND_FAQS.filter((f) => !seen.has(f.question)),
  ];
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: merged.map((f) => ({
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
  keywords?: string[];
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
    keywords: svc.keywords ? svc.keywords.join(", ") : undefined,
    areaServed: [
      "India",
      "Gurugram",
      "Gurgaon",
      "New Delhi",
      "Delhi",
      "Delhi NCR",
      "Noida",
      "Greater Noida",
      "Faridabad",
      "Ghaziabad",
      "Haryana",
      "Gujarat",
      "Rajasthan",
      "Uttar Pradesh",
      "Bihar",
      "Lucknow",
      "Patna",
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
