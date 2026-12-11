import type { MetadataRoute } from "next";
import { BRAND } from "@/lib/brand";
import { SPOTS } from "@/lib/mock";
import { REGIONS } from "@/lib/regions";
import { GUIDES } from "@/components/GuideBits";
// /sitemap.xml: every public page. Spot and region pages are read from the data, so new ones appear on their own.
export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => `${BRAND.url}${p}`;
  const now = new Date();
  const fixed = ["/", "/about", "/where-to-go", "/spots", "/regions", "/rules", "/species", "/pricing", "/guides", "/credits", "/terms", "/privacy"];
  return [
    ...fixed.map((p) => ({ url: u(p), lastModified: now, changeFrequency: (p === "/" || p === "/where-to-go" ? "daily" : "monthly") as "daily" | "monthly", priority: p === "/" ? 1 : 0.8 })),
    ...GUIDES.map((g) => ({ url: u(`/guides/${g.slug}`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...REGIONS.map((r) => ({ url: u(`/regions/${r.slug}`), lastModified: now, changeFrequency: "daily" as const, priority: 0.7 })),
    ...SPOTS.map((s) => ({ url: u(`/spots/${s.id}`), lastModified: now, changeFrequency: "daily" as const, priority: 0.7 })),
  ];
}
