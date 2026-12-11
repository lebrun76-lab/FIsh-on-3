import { allSummaries } from "@/lib/summaries";
import Link from "next/link";
import { SpotsBrowser } from "@/components/SpotsBrowser";
import { RequestSpot } from "@/components/RequestSpot";
import { REGIONS, COVERAGE_TEXT } from "@/lib/regions";
export const metadata = { title: "Spots" };
export default async function SpotsPage() {
  return (
    <div className="pt-6 space-y-3">
      <h1 className="text-2xl font-bold">Find a spot</h1>
      <p className="text-sm text-slate-600">{COVERAGE_TEXT} Not here? <Link href="#request-a-spot" className="font-semibold text-ocean-700 underline">Request a spot</Link>.</p>
      <SpotsBrowser spots={await allSummaries()} />
      <RequestSpot regions={REGIONS.map((r) => r.name)} />
    </div>
  );
}

export const revalidate = 1800; // ISR: refresh forecasts every 30 min
