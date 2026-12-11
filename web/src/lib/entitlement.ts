// Server-side check for "is this visitor on a paid plan right now?". Server only.
// Supabase: the signed-in user's profile (RLS: they can only read their own). Trial, Pro and annual Pro count;
// a winter pause counts as Free, the same as the browser (lib/pause.ts effectivePlan).
// Without Supabase there are no real accounts (the plan lives in the visitor's own browser), so this is
// open outside Production. On Production it is always false without Supabase.
import { authMode } from "./supabase/config";
import { serverSupabase } from "./supabase/server";
import { isPaused } from "./pause";

export const PAID_PLANS = ["trial", "pro", "pro_annual"];
export const isPaidProfile = (p: { plan?: string | null; paused_until?: string | null } | null | undefined, now = Date.now()) =>
  !!p && PAID_PLANS.includes(p.plan ?? "") && !isPaused(p.paused_until, now);

export async function serverPaid(): Promise<boolean> {
  if (authMode() !== "supabase") return process.env.VERCEL_ENV !== "production";
  const sb = await serverSupabase();
  if (!sb) return false;
  const { data: u } = await sb.auth.getUser();
  if (!u.user) return false;
  const { data } = await sb.from("profiles").select("plan, paused_until").eq("id", u.user.id).maybeSingle();
  return isPaidProfile(data);
}
