import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = siteConfig.url.replace(/\/$/, "");

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/blog", "/ankieta", "/logowanie", "/rejestracja", "/ulubione", "/auth"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
