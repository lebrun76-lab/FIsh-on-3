import { NextResponse } from "next/server";
import { handleStripeEvent, type StripeEventLike } from "@/lib/billing";
import { stripeMode, verifySignature, webhookSecret } from "@/lib/stripe";
// POST /api/stripe/webhook. Verifies Stripe-Signature on the raw body, then keeps subscriptions and
// profiles (plan, trial_ends_at, paused_until) in step with Stripe. Events: checkout.session.completed,
// customer.subscription.created/updated/deleted/trial_will_end, invoice.paid, invoice.payment_failed.
// Handlers are idempotent (upserts, email idempotency keys), so Stripe's retries are safe.
// Live: the endpoint https://saltsupply.co.nz/api/stripe/webhook in the live Dashboard, its signing secret in
// STRIPE_WEBHOOK_SECRET on Production. stripeMode() throws on a misplaced key: that is a 500, so Stripe retries.
export async function POST(req: Request) {
  let secret: string | null;
  try { secret = webhookSecret(); } catch (e) { return NextResponse.json({ error: (e as Error).message }, { status: 500 }); }
  if (!secret) return NextResponse.json({ error: "webhook secret not set" }, { status: 500 });
  const raw = await req.text();
  let mode: ReturnType<typeof stripeMode>;
  try { mode = stripeMode(); } catch (e) { return NextResponse.json({ error: (e as Error).message }, { status: 500 }); }
  if (!verifySignature(raw, req.headers.get("stripe-signature"), secret)) return NextResponse.json({ error: "bad signature" }, { status: 400 });
  const event = JSON.parse(raw) as StripeEventLike & { livemode?: boolean };
  // A live event on a test copy (or the reverse) means an endpoint points at the wrong deployment. Ack it so
  // Stripe stops retrying, but change nothing. Mock mode (no key) skips the check.
  if (mode !== "mock" && typeof event.livemode === "boolean" && event.livemode !== (mode === "live")) return NextResponse.json({ received: true, ignored: `${event.livemode ? "live" : "test"} event on a ${mode} deployment` });
  try {
    const r = await handleStripeEvent(event);
    if (r.ignored && r.handled === "none") return NextResponse.json({ received: true, ignored: event.type });
    return NextResponse.json({ received: true, type: event.type, saved: r.saved, plan: r.sync?.profile.plan, status: r.sync?.subscription.status, paused_until: r.sync?.profile.paused_until ?? null, email: r.email ? { subject: r.email.subject, hasCard: r.email.hasCard } : undefined, invoice: r.invoice, note: r.ignored });
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 500 }); // 5xx so Stripe retries
  }
}
