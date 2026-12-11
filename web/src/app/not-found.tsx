import Link from "next/link";
import { allSummaries } from "@/lib/summaries";
import { SpotCard } from "@/components/SpotCard";
import { REGIONS } from "@/lib/regions";
export const metadata = { title: "Page not found", robots: { index: false } };
export default async function NotFound() {
  const top = [...(await allSummaries())].sort((a, b) => b.score - a.score).slice(0, 4);
  return (
    <div className="max-w-3xl space-y-5 pt-8">
      <h1 className="text-2xl font-bold md:text-3xl">We can’t find that page</h1>
      <p className="text-slate-600">The link may be old or mistyped. Search for a spot, or pick one below.</p>
      <form action="/spots" method="get" role="search" className="flex gap-2">
        <input name="q" type="search" aria-label="Search for a spot, region or fish" placeholder="Search a spot, region or fish (e.g. snapper)" className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base outline-none focus:ring-2 focus:ring-ocean-500" />
        <button className="rounded-full bg-ocean-900 px-5 py-3 font-semibold text-white">Search</button>
      </form>
      <section>
        <h2 className="mb-2 text-lg font-bold">Spots with the best call right now</h2>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">{top.map((s) => <SpotCard key={s.id} s={s} />)}</div>
      </section>
      <p className="text-sm leading-7"><b>Regions:</b> {REGIONS.map((r, i) => <span key={r.slug}>{i > 0 && " · "}<Link href={`/regions/${r.slug}`} className="text-ocean-700 underline">{r.name}</Link></span>)}</p>
      <p className="text-sm"><Link href="/" className="font-semibold text-ocean-700 underline">Home</Link> · <Link href="/where-to-go" className="font-semibold text-ocean-700 underline">Where to go</Link> · <Link href="/pricing" className="font-semibold text-ocean-700 underline">Pricing</Link> · <Link href="/guides" className="font-semibold text-ocean-700 underline">Guides</Link></p>
    </div>
  );
}
