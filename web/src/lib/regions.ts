// The regions the spots are grouped into (from spots.json), with a URL slug for each.
// Counts are read from the data, never typed in, so the site always quotes what is live.
import { SPOTS } from "./mock";
import { CLOSURES, type Closure } from "./rules";

export interface RegionInfo { name: string; slug: string; island: string; spotIds: string[]; species: string[] }

export const regionSlug = (name: string) =>
  name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const REGIONS: RegionInfo[] = (() => {
  const by = new Map<string, RegionInfo>();
  for (const s of SPOTS) {
    const r = by.get(s.region) ?? { name: s.region, slug: regionSlug(s.region), island: s.island, spotIds: [], species: [] };
    r.spotIds.push(s.id);
    for (const sp of s.species) if (!r.species.includes(sp)) r.species.push(sp);
    by.set(s.region, r);
  }
  return [...by.values()].sort((a, b) => a.name.localeCompare(b.name, "en-NZ"));
})();

export const regionBySlug = (slug: string) => REGIONS.find((r) => r.slug === slug);
export const SPOT_COUNT = SPOTS.length;
export const REGION_COUNT = REGIONS.length;

const km = (a: [number, number], b: [number, number]) => {
  const R = 6371, rad = Math.PI / 180, dLat = (b[0] - a[0]) * rad, dLon = (b[1] - a[1]) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * rad) * Math.cos(b[0] * rad) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
};
/** Closures and area rules from the Rules map that sit within `within` km of any spot in the region. */
export function closuresFor(r: RegionInfo, within = 60): Closure[] {
  const pts = SPOTS.filter((s) => r.spotIds.includes(s.id)).map((s) => [s.lat, s.lon] as [number, number]);
  return CLOSURES.filter((c) => pts.some((p) => km(p, [c.lat, c.lon]) <= within));
}

/** "23 spots in 17 regions" explainer, used wherever the counts appear. */
export const COVERAGE_TEXT = `We cover ${SPOT_COUNT} fishing spots, grouped into ${REGION_COUNT} regions. A region is a stretch of coast or inland water, and most have one or two spots. Spot pages give the full forecast. Where to go ranks the regions, using the best spot in each.`;
