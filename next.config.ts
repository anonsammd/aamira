import type { NextConfig } from "next";
import { withSerwist } from "@serwist/turbopack";

const securityHeaders = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Content-Security-Policy-Report-Only",
    value:
      "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; font-src 'self' data: https:; connect-src 'self' https:; frame-ancestors 'self';",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  allowedDevOrigins: ["127.0.0.1"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
  async redirects() {
    return [
      // Legacy empty / variant service pages
      { source: "/services", destination: "/our-services", permanent: true },
      { source: "/services-v2", destination: "/our-services", permanent: true },
      { source: "/services-v3", destination: "/our-services", permanent: true },
      { source: "/services-v4", destination: "/our-services", permanent: true },
      { source: "/services-v5", destination: "/our-services", permanent: true },
      { source: "/design-build", destination: "/our-services/design-and-build", permanent: true },
      { source: "/construction-consultant", destination: "/our-services/construction-consultancy", permanent: true },
      { source: "/renovation-and-expansion", destination: "/our-services/renovation-and-expansion", permanent: true },
      { source: "/social-infrastructure", destination: "/our-services/schools-universities-construction", permanent: true },
      { source: "/bridge-construction", destination: "/our-services", permanent: true },
      { source: "/oil-gas-energy", destination: "/our-services", permanent: true },

      // Legacy project /project/* routes -> /projects/* (including old smart-apartment demo slug)
      {
        source: "/project/smart-apartment",
        destination: "/projects/warehouse-fm2-flooring-polish-work",
        permanent: true,
      },
      {
        source: "/delhi-ncr",
        destination: "/locations/delhi-ncr",
        permanent: true,
      },
      {
        source: "/project/laying-di-pipe-line",
        destination: "/projects/laying-di-pipe-line",
        permanent: true,
      },
      {
        source: "/project/milion-hope-hospital",
        destination: "/projects/rs-healthcare-hospital-aurangabad",
        permanent: true,
      },
      {
        source: "/project/shalyam-hospital",
        destination: "/projects/shalyam-hospital",
        permanent: true,
      },
      {
        source: "/project/construction-of-staff-accommodation-building",
        destination: "/projects/construction-of-staff-accommodation-building",
        permanent: true,
      },
      {
        source: "/project/hayaat-hotel-structure-concept-design",
        destination: "/projects/the-grand-dreams-hotel-kapashera-delhi",
        permanent: true,
      },

      // Legacy demo / duplicate WordPress pages
      { source: "/home-page-2", destination: "/", permanent: true },
      { source: "/home-page-3", destination: "/", permanent: true },
      { source: "/home-page-4", destination: "/", permanent: true },
      { source: "/home-page-5", destination: "/", permanent: true },
      { source: "/home-page-6", destination: "/", permanent: true },
      { source: "/landing", destination: "/", permanent: true },
      { source: "/sample-page", destination: "/", permanent: true },
      { source: "/about-us-v2", destination: "/about-us", permanent: true },
      { source: "/history", destination: "/about-us", permanent: true },
      { source: "/our-team-v1-2", destination: "/leadership", permanent: true },
      { source: "/contact-us-2", destination: "/contact-us", permanent: true },
      { source: "/contact-us-3", destination: "/contact-us", permanent: true },
      { source: "/careers", destination: "/contact-us", permanent: true },
      { source: "/blog", destination: "/insights", permanent: true },

      // Leftover WooCommerce demo URLs
      { source: "/shop", destination: "/our-services", permanent: true },
      { source: "/shop-3", destination: "/our-services", permanent: true },
      { source: "/cart", destination: "/contact-us", permanent: true },
      { source: "/cart-2", destination: "/contact-us", permanent: true },
      { source: "/checkout", destination: "/contact-us", permanent: true },
      { source: "/checkout-2", destination: "/contact-us", permanent: true },
      { source: "/my-account", destination: "/", permanent: true },
      { source: "/my-account-2", destination: "/", permanent: true },

      // Leftover 2019 WordPress demo blog posts
      { source: "/hello-world", destination: "/insights", permanent: true },
      { source: "/team-heathrow-partnership-awards-2019", destination: "/insights", permanent: true },
      { source: "/team-heathrow-partnership-awards-2019-2", destination: "/insights", permanent: true },
      { source: "/capturing-the-essence-in-ultra-modern-living", destination: "/insights", permanent: true },
      { source: "/what-can-truly-be-achieved-with-natural-tones-materials", destination: "/insights", permanent: true },
      { source: "/providing-a-complete-project-delivery-solution", destination: "/insights", permanent: true },
      { source: "/industrial-plant-installation-and-maintenance", destination: "/insights", permanent: true },
      { source: "/big-contributions-to-the-global-daily-supply-of-oil-gas", destination: "/insights", permanent: true },
      { source: "/old-bridtar-zee-bridge-in-new-york-undergoes-demolition", destination: "/insights", permanent: true },
      { source: "/proposing-cheap-apartment-projects-for-all-customers", destination: "/insights", permanent: true },
      { source: "/proposing-cheap-apartment-projects-for-all-customers-2", destination: "/insights", permanent: true },
      { source: "/the-strong-development-of-buildcos-impacts-the-regions-economy", destination: "/insights", permanent: true },
    ];
  },
};

export default withSerwist(nextConfig);
