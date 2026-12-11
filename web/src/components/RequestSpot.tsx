"use client";
import { useState } from "react";
import { BRAND } from "@/lib/brand";

/** "Is your spot missing?" A short form: spot name, email, and (optionally) the region. Goes to /api/spot-requests. */
export function RequestSpot({ regions }: { regions: string[] }) {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [err, setErr] = useState<string | null>(null);
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("busy"); setErr(null);
    try {
      const r = await fetch("/api/spot-requests", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(f)) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j?.error?.message ?? "Couldn't send that.");
      setState("done");
    } catch (x) { setErr((x as Error).message); setState("idle"); }
  };
  const input = "w-full rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-base outline-none focus:ring-2 focus:ring-ocean-500";
  return (
    <section id="request-a-spot" className="scroll-mt-20 rounded-2xl bg-salt-bone p-4 ring-1 ring-salt-navy/10">
      <h2 className="text-lg font-bold text-salt-navy">Can’t find your spot?</h2>
      {state === "done" ? (
        <p role="status" className="mt-1 text-sm text-slate-700">Thanks, we’ve got it. We add spots where the most people ask, and we’ll use your email to let you know if yours goes in.</p>
      ) : !open ? (
        <>
          <p className="mt-1 text-sm text-slate-700">Tell us where you fish and we’ll look at adding it.</p>
          <button type="button" onClick={() => setOpen(true)} className="mt-3 rounded-full bg-salt-navy px-5 py-2.5 text-sm font-semibold text-white">Request a spot</button>
        </>
      ) : (
        <form onSubmit={submit} className="mt-2 space-y-2">
          <label className="block text-sm">Spot name<input name="spot_name" required maxLength={120} autoComplete="off" placeholder="e.g. Kawhia Harbour" className={`mt-1 ${input}`} /></label>
          <label className="block text-sm">Region <span className="text-slate-500">(optional)</span>
            <select name="region" defaultValue="" className={`mt-1 ${input}`}><option value="">Not sure</option>{regions.map((r) => <option key={r} value={r}>{r}</option>)}</select>
          </label>
          <label className="block text-sm">Your email<input name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@email.com" className={`mt-1 ${input}`} /></label>
          <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
          <button disabled={state === "busy"} className="rounded-full bg-salt-navy px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-60">{state === "busy" ? "Sending..." : "Send request"}</button>
          <p className="text-xs text-slate-500">We only use your email to reply about this spot. Or email <a className="underline" href={`mailto:${BRAND.emails.contact}`}>{BRAND.emails.contact}</a>.</p>
          {err && <p role="alert" className="text-sm text-rose-600">{err}</p>}
        </form>
      )}
    </section>
  );
}
