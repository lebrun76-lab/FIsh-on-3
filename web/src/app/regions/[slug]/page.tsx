import Link from "next/link";
import { notFound } from "next/navigation";
import { allSummaries, regionCalls, publicCall } from "@/lib/summaries";
import { REGIONS, regionBySlug, closuresFor } from "@/lib/regions";
import { SpotCard } from "@/components/SpotCard";
import { CallCard } from "@/components/WhereToGo";
export const revalidate = 1800;
export const dynamicParams = false;
export function generateStaticParams() { return REGIONS.map((r) => ({ slug: r.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const r = regionBySlug((await params).slug);
  if (!r) return {};
  const title = `Fishing in ${r.name}: forecast and rules`;
  return { title, description: `When to fish in ${r.name}: today's call, the best window, tides, species and local rules for ${r.spotIds.length === 1 ? "the spot" : `${r.spotIds.length} spots`} we cover.`, alternates: { canonical: `/regions/${r.slug}` } };
}
const list = (a: string[]) => (a.length <= 1 ? a.join("") : `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}`);

export default async function RegionPage({ params }: { params: Promise<{ slug: string }> }) {
  const r = regionBySlug((await params).slug);
  if (!r) notFound();
  const [all, calls] = await Promise.all([allSummaries(), regionCalls()]);
  const spots = all.filter((s) => r.spotIds.includes(s.id)).sort((a, b) => b.score - a.score);
  const call = calls.find((c) => c.region === r.name);
  const closures = closuresFor(r);
  const others = REGIONS.filter((x) => x.slug !== r.slug);
  return (
    <div className="max-w-3xl space-y-5 pt-6">
      <p className="text-sm text-slate-500"><Link href="/regions" className="text-ocean-700 underline">All regions</Link></p>
      <h1 className="text-2xl font-bold text-ocean-950 md:text-3xl">Fishing in {r.name}</h1>
      <p className="text-slate-700">{r.spotIds.length === 1 ? "We cover one spot here" : `We cover ${r.spotIds.length} spots here`} on the {r.island} Island: {list(spots.map((s) => s.name.split(" (")[0]))}. Fish we track here include {list(r.species.slice(0, 6).map((x) => x.toLowerCase()))}. Each spot has a call, the best window for the next few days, tides and the local rules.</p>
      {call && <section><h2 className="mb-2 text-lg font-bold">Best call right now</h2><CallCard c={publicCall(call)} /></section>}
      <section>
        <h2 className="mb-2 text-lg font-bold">{r.spotIds.length === 1 ? "The spot" : "The spots"}</h2>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">{spots.map((s) => <SpotCard key={s.id} s={s} />)}</div>
      </section>
      <section className="space-y-2">
        <h2 className="text-lg font-bold">Rules in {r.name}</h2>
        {closures.length > 0 ? (
          <ul className="space-y-2">{closures.map((c) => <li key={c.id} className="rounded-2xl bg-white p-3 text-sm ring-1 ring-slate-100"><b>{c.name}</b> <span className="text-slate-500">({c.type})</span><br />{c.rule}</li>)}</ul>
        ) : <p className="text-sm text-slate-700">We have no reserves or area closures on our map near these spots. That is not a promise that none exist, so check the rules before you fish.</p>}
        <p className="text-sm text-slate-700">See the <Link href="/rules" className="text-ocean-700 underline">Rules map</Link> for every reserve and closure we show, and <Link href="/species" className="text-ocean-700 underline">sizes and bag limits</Link> for each species. Rules change, so check the official MPI and DOC pages too.</p>
      </section>
      <section className="rounded-2xl bg-salt-bone p-4 ring-1 ring-salt-navy/10"><p className="text-sm text-slate-700">Fish somewhere else in {r.name}? <Link href="/spots#request-a-spot" className="font-semibold text-ocean-700 underline">Request a spot</Link>.</p></section>
      <section>
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-500">Other regions</h2>
        <p className="text-sm leading-7">{others.map((x, i) => <span key={x.slug}>{i > 0 && " · "}<Link href={`/regions/${x.slug}`} className="text-ocean-700 underline">{x.name}</Link></span>)}</p>
      </section>
    </div>
  );
}
