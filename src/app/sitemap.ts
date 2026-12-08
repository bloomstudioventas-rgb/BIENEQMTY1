import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { POSTS } from "@/lib/posts";
import { privacyReady } from "@/lib/privacy";
import { COURSES, PRODUCTS, courseUrl, productUrl } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, number][] = [["", 1], ["/clinicas", 0.9], ["/citas", 0.9], ["/tienda", 0.8], ["/casos", 0.7], ["/test", 0.7], ["/nosotros", 0.6], ["/academia", 0.8], ["/ebooks", 0.7], ["/blog", 0.7], ...(privacyReady() ? [["/privacidad", 0.2] as [string, number]] : [])];
  return [
    ...pages.map(([p, priority]) => ({ url: SITE.url + p, lastModified: new Date(), changeFrequency: "weekly" as const, priority })),
    ...PRODUCTS.map(p => ({ url: SITE.url + productUrl(p), lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.8 })),
    ...COURSES.map(c => ({ url: SITE.url + courseUrl(c), lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.8 })),
    ...POSTS.map(p => ({ url: `${SITE.url}/blog/${p.slug}`, lastModified: new Date(p.date), changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
