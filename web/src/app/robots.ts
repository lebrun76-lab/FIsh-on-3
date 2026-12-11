import type { MetadataRoute } from "next";
import { demoMode } from "@/lib/demo";
import { BRAND } from "@/lib/brand";
// /robots.txt. Anywhere but the live site: keep every crawler out (with the noindex meta tag and X-Robots-Tag header).
export default function robots(): MetadataRoute.Robots {
  if (demoMode()) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/account", "/welcome", "/signin", "/auth/"] }, sitemap: `${BRAND.url}/sitemap.xml`, host: BRAND.url };
}
