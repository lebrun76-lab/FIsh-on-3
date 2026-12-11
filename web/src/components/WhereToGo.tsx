"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { PublicRegionCall, RegionCall } from "@/lib/summaries";
import { useAuth, isPaid } from "@/lib/auth";
import { BRAND } from "@/lib/brand";
import { PRICE_LINE } from "@/lib/plans";
import { RatingBadge, MockTag } from "./ui";

export function CallCard({ c, rank, tactics }: { c: PublicRegionCall & { tactics?: string }; rank?: number; tactics?: boolean }) {
  return (
    <Link href={`/spots/${c.spotId}`} className="block rounded-2xl bg-white p-4 ring-1 ring-slate-100">
      <div className="flex items-center justify-between gap-2"><div className="font-semibold">{rank ? `${rank}. ` : ""}{c.region} <span className="text-xs font-normal text-slate-500">· {c.dayLabel}</span>{c.mock && <MockTag />}</div><RatingBadge rating={c.rating} score={c.score} /></div>
      <p className="mt-1 text-slate-800">{c.call}</p>
      {tactics && c.tactics && <p className="mt-1 text-sm text-slate-600">Try: {c.tactics}</p>}
    </Link>
  );
}

/** A locked row. It is only a grey shape: the region's name, score and call are never sent to the browser. */
function LockedRow({ rank }: { rank: number }) {
  return (
    <div className="rounded-2xl bg-white p-4 ring-1 ring-slate-100" data-locked-row>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2"><span className="font-semibold text-slate-400">{rank}.</span><span className="h-4 w-32 rounded bg-slate-200 blur-[2px]" /></div>
        <span className="rounded-full bg-ocean-900 px-2 py-0.5 text-[10px] font-bold uppercase text-white">Pro</span>
      </div>
      <div className="mt-2 space-y-1.5 blur-[2px]"><div className="h-3 w-full rounded bg-slate-100" /><div className="h-3 w-2/3 rounded bg-slate-100" /></div>
    </div>
  );
}

export const PRO_UNLOCKS = [
  "Every region ranked, not just the top 3",
  "Species and tactics for each region",
  "7–10 day outlook on every spot",
  "Email when a good window comes up",
];

export function ProUnlocks({ locked }: { locked: number }) {
  return (
    <div className="rounded-2xl border border-dashed border-ocean-500/40 bg-ocean-100/40 p-4">
      <div className="font-semibold text-ocean-900"><span className="mr-1.5 rounded bg-ocean-900 px-1.5 py-0.5 text-[10px] font-bold uppercase text-white align-middle">Pro</span>Pro unlocks{locked > 0 ? ` the other ${locked} regions and more` : ""}</div>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">{PRO_UNLOCKS.map((x) => <li key={x}>{x}</li>)}</ul>
      <p className="mt-2 text-sm text-slate-700">{PRICE_LINE}</p>
      <Link href="/pricing" className="mt-2 inline-block rounded-full bg-ocean-900 px-4 py-1.5 text-sm font-semibold text-white">See Pricing</Link>
      <span className="ml-2 text-xs text-slate-500">{BRAND.trialDays}-day trial, cancel any time</span>
    </div>
  );
}

/** `shown` is the free part, already in the page. Everything else comes from /api/where-to-go, which checks the plan on the server. */
export function WhereToGo({ shown, locked }: { shown: PublicRegionCall[]; locked: number }) {
  const { plan, ready } = useAuth();
  const pro = ready && isPaid(plan);
  const [full, setFull] = useState<RegionCall[] | null>(null);
  useEffect(() => {
    if (!pro) { setFull(null); return; }
    let live = true;
    fetch("/api/where-to-go", { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)).then((j) => { if (live && j?.calls) setFull(j.calls); }).catch(() => {});
    return () => { live = false; };
  }, [pro]);
  const rows: (PublicRegionCall & { tactics?: string })[] = pro && full ? full : shown;
  const stillLocked = pro && full ? 0 : locked;
  return (
    <div className="space-y-3">
      {rows.map((c, i) => <CallCard key={c.region} c={c} rank={i + 1} tactics={pro && !!full} />)}
      {stillLocked > 0 && (
        <>
          <div className="space-y-3" aria-label={`${stillLocked} more regions are in Pro`}>
            {Array.from({ length: Math.min(stillLocked, 4) }, (_, i) => <LockedRow key={i} rank={rows.length + i + 1} />)}
          </div>
          {pro ? <p className="text-sm text-slate-500">Loading the rest of the list…</p> : <ProUnlocks locked={stillLocked} />}
        </>
      )}
    </div>
  );
}
