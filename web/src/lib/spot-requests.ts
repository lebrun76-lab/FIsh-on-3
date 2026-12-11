// "Request a spot": validation and storage. Server side only.
// Stored in Supabase table public.spot_requests (service role, no public read or write; see
// supabase/migrations/20261211120000_spot_requests.sql). With no Supabase (local mock) they are kept in memory.
import { serviceHeaders, serviceRole } from "./supabase/config";

export interface SpotRequest { spot_name: string; email: string; region: string | null; note: string | null }
const EMAIL = /^[^@\s]{1,64}@[^@\s]{1,255}\.[^@\s]{2,}$/;
const clean = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, max) : "");

/** Returns the cleaned request, or an error message for the visitor. */
export function parseSpotRequest(body: unknown): { ok: true; value: SpotRequest } | { ok: false; error: string } {
  const b = (body ?? {}) as Record<string, unknown>;
  const spot_name = clean(b.spot_name, 120), email = clean(b.email, 254).toLowerCase(), region = clean(b.region, 60), note = clean(b.note, 500);
  if (spot_name.length < 2) return { ok: false, error: "Tell us the name of the spot." };
  if (!EMAIL.test(email)) return { ok: false, error: "That email address doesn't look right." };
  return { ok: true, value: { spot_name, email, region: region || null, note: note || null } };
}

export const mockSpotRequests: SpotRequest[] = [];

export async function saveSpotRequest(r: SpotRequest): Promise<void> {
  const sr = serviceRole();
  if (!sr) { mockSpotRequests.push(r); return; }
  const res = await fetch(`${sr.url}/rest/v1/spot_requests`, {
    method: "POST", cache: "no-store",
    headers: { ...serviceHeaders(sr.key), "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify(r),
  });
  if (!res.ok) throw new Error(`spot_requests insert ${res.status}`);
}

/** Small per-instance limit (5 an hour per IP). Not a security control on its own: the database also caps field sizes. */
const hits = new Map<string, number[]>();
export function tooMany(ip: string, now = Date.now()): boolean {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 36e5);
  recent.push(now); hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 5;
}
