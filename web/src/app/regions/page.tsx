import Link from "next/link";
import { REGIONS, COVERAGE_TEXT } from "@/lib/regions";
import { getSpot } from "@/lib/mock";
export const metadata = { title: "Fishing regions", description: "Fishing forecasts by region around New Zealand: every region we cover and the spots in it.", alternates: { canonical: "/regions" } };
export default function Regions() {
  const group = (island: string) => REGIONS.filter((r) => r.island === island);
  return (
    <div className="max-w-3xl space-y-4 pt-6">
      <h1 className="text-2xl font-bold md:text-3xl">Fishing regions</h1>
      <p className="text-slate-600">{COVERAGE_TEXT}</p>
      {(["North", "South"] as const).map((isl) => (
        <section key={isl} className="space-y-2">
          <h2 className="text-lg font-bold">{isl} Island</h2>
          <ul className="grid grid-cols-1 gap-2 md:grid-cols-2">
            {group(isl).map((r) => (
              <li key={r.slug}><Link href={`/regions/${r.slug}`} className="block rounded-2xl bg-white p-3 ring-1 ring-slate-100"><div className="font-semibold text-ocean-900">{r.name}</div><div className="text-sm text-slate-600">{r.spotIds.map((id) => getSpot(id)?.name.split(" (")[0]).join(", ")}</div></Link></li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
