// The Where to go paywall must not send locked names or scores to free or signed-out visitors.
// Run: npx tsx --test src/lib/paywall.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { FREE_REGION_COUNT, regionCalls, splitRegionCalls } from "./summaries";
import { isPaidProfile } from "./entitlement";

test("the free part is the top 3 regions, with no tactics", async () => {
  const calls = await regionCalls();
  const { shown, locked, total } = splitRegionCalls(calls);
  assert.equal(shown.length, FREE_REGION_COUNT);
  assert.equal(locked, calls.length - FREE_REGION_COUNT);
  assert.equal(total, calls.length);
  assert.ok(locked > 0);
  for (const c of shown) assert.ok(!("tactics" in c), "tactics are a Pro extra");
});

test("nothing about regions 4 and up is in what a free visitor is sent", async () => {
  const calls = await regionCalls();
  const sent = JSON.stringify(splitRegionCalls(calls));
  const topRegions = new Set(calls.slice(0, FREE_REGION_COUNT).map((c) => c.region));
  for (const c of calls.slice(FREE_REGION_COUNT)) {
    if (!topRegions.has(c.region)) assert.ok(!sent.includes(c.region), `region name leaked: ${c.region}`);
    assert.ok(!sent.includes(c.call), `call text leaked: ${c.region}`);
    assert.ok(!sent.includes(`"spotId":"${c.spotId}"`), `spot id leaked: ${c.spotId}`);
    assert.ok(!sent.includes(c.spotName) || calls.slice(0, FREE_REGION_COUNT).some((t) => t.spotName === c.spotName), `spot name leaked: ${c.spotName}`);
  }
});

test("/api/where-to-go refuses a signed-out visitor and sends no data", async () => {
  const save = { v: process.env.VERCEL_ENV, u: process.env.NEXT_PUBLIC_SUPABASE_URL, k: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY };
  process.env.VERCEL_ENV = "production"; delete process.env.NEXT_PUBLIC_SUPABASE_URL; delete process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  try {
    const { GET } = await import("../app/api/where-to-go/route");
    const r = await GET();
    assert.equal(r.status, 402);
    const body = await r.text();
    assert.ok(!body.includes("calls"), "no list in the refusal");
    assert.equal(r.headers.get("cache-control"), "private, no-store");
  } finally {
    for (const [k, v] of [["VERCEL_ENV", save.v], ["NEXT_PUBLIC_SUPABASE_URL", save.u], ["NEXT_PUBLIC_SUPABASE_ANON_KEY", save.k]] as const) { if (v === undefined) delete process.env[k]; else process.env[k] = v; }
  }
});

test("which plans count as paid", () => {
  const now = Date.parse("2026-12-11T00:00:00Z");
  assert.equal(isPaidProfile(null, now), false);
  assert.equal(isPaidProfile({ plan: "free" }, now), false);
  assert.equal(isPaidProfile({ plan: "trial" }, now), true);
  assert.equal(isPaidProfile({ plan: "pro" }, now), true);
  assert.equal(isPaidProfile({ plan: "pro_annual" }, now), true);
  assert.equal(isPaidProfile({ plan: "pro", paused_until: "2027-02-01" }, now), false, "paused counts as Free");
  assert.equal(isPaidProfile({ plan: "pro", paused_until: "2026-12-01" }, now), true, "a pause that has ended is over");
});
