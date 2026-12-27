import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/blog";
import { services, site } from "@/lib/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/services", "/work", "/about", "/blog", "/pricing", "/contact", "/faq", "/privacy", "/terms", ...services.map((s) => `/services/${s.slug}`)];
  return [...pages.map((p) => ({ url: site.url + p })), ...getPosts().map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: p.date }))];
}
