import { NextResponse } from "next/server";
import { parseSpotRequest, saveSpotRequest, tooMany } from "@/lib/spot-requests";
// POST /api/spot-requests {spot_name, email, region?, note?, website?}. "website" is a honeypot: real people leave it empty.
export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (b && typeof b === "object" && (b as { website?: unknown }).website) return NextResponse.json({ ok: true }); // bots: pretend it worked
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (tooMany(ip)) return NextResponse.json({ error: { code: "slow_down", message: "A few requests already. Try again later." } }, { status: 429 });
  const p = parseSpotRequest(b);
  if (!p.ok) return NextResponse.json({ error: { code: "bad_request", message: p.error } }, { status: 400 });
  try { await saveSpotRequest(p.value); } catch { return NextResponse.json({ error: { code: "save_failed", message: "Couldn't save that. Please try again, or email us." } }, { status: 502 }); }
  return NextResponse.json({ ok: true });
}
