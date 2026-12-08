import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: ["/aula", "/api/", "/academia/admin", "/academia/gracias"] }, sitemap: `${SITE.url}/sitemap.xml`, host: SITE.url };
}
