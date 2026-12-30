import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/company";

const DISALLOW_PATHS = ["/api/", "/admin/", "/offline", "/*?wc-ajax="];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: DISALLOW_PATHS,
      },
      { userAgent: "Googlebot", allow: "/", disallow: DISALLOW_PATHS },
      { userAgent: "Bingbot", allow: "/", disallow: DISALLOW_PATHS },
      { userAgent: "OAI-SearchBot", allow: "/", disallow: DISALLOW_PATHS },
      { userAgent: "ChatGPT-User", allow: "/", disallow: DISALLOW_PATHS },
      { userAgent: "Claude-SearchBot", allow: "/", disallow: DISALLOW_PATHS },
      { userAgent: "Claude-User", allow: "/", disallow: DISALLOW_PATHS },
      { userAgent: "PerplexityBot", allow: "/", disallow: DISALLOW_PATHS },
      { userAgent: "Applebot", allow: "/", disallow: DISALLOW_PATHS },
      { userAgent: "Google-Extended", allow: "/", disallow: DISALLOW_PATHS },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
