import { regionCalls, splitRegionCalls } from "@/lib/summaries";
import { RequestSpot } from "@/components/RequestSpot";
import { REGIONS, COVERAGE_TEXT } from "@/lib/regions";
import { WhereToGo } from "@/components/WhereToGo";
import { SstMap } from "@/components/SstMap";
import { loadSst, nzCaption } from "@/lib/sst";
export const metadata = { title: "Where to go" };
export const revalidate = 1800;
export default async function Page() {
  const [sst, calls] = await Promise.all([loadSst(), regionCalls()]);
  // Only the free part goes into the page. The locked rows are a count; the rest is fetched from /api/where-to-go by paid plans.
  const { shown, locked } = splitRegionCalls(calls);
  return (
    <div className="pt-6 space-y-4">
      <h1 className="text-2xl md:text-3xl font-bold">Where to go next</h1>
      <p className="text-slate-600">Our regions ranked, with one straight call each: the best window left in the next 3 days, where and what to target. The top 3 are free. The score on each card is that window’s score.</p>
      <WhereToGo shown={shown} locked={locked} />
      <p className="text-sm text-slate-600">{COVERAGE_TEXT}</p>
      <RequestSpot regions={REGIONS.map((r) => r.name)} />
      <section className="space-y-2">
        <h2 className="text-lg font-bold">Where the warm water is</h2>
        {sst ? <SstMap m={sst} title="Sea temperature around New Zealand" caption={[...nzCaption(sst), "Warm-water species (snapper, kingfish, tuna) follow the warmer water; temperature breaks are worth a look because bait gathers along them."]} />
          : <p className="rounded-2xl bg-white p-4 text-sm text-slate-600 ring-1 ring-slate-100">Sea-temperature map not available yet (the scheduled job hasn’t produced one).</p>}
      </section>
    </div>
  );
}
