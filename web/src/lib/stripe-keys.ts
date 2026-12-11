// Which Stripe key the site runs on. No imports, so the proxy and robots can ask cheaply.
// Key values are never logged or returned; errors name the variable only.
//
// - STRIPE_LIVE_SECRET_KEY (sk_live_ or rk_live_): real payments. Only used on the Vercel
//   Production deployment (VERCEL_ENV=production). On a preview, a local copy or the box it is
//   refused and payments are switched off, so a live key can't take money from a test copy.
// - STRIPE_TEST_SECRET_KEY, then STRIPE_SECRET_KEY (sk_test_ or rk_test_): test mode.
//   A live key in either of these is refused (the old rk_live_ key in STRIPE_SECRET_KEY is dead).
// - No key: mock mode, nothing leaves the server.
export const LIVE_KEY_VAR = "STRIPE_LIVE_SECRET_KEY" as const;
export const KEY_VARS = ["STRIPE_TEST_SECRET_KEY", "STRIPE_SECRET_KEY"] as const;
export type StripeMode = "mock" | "test" | "live";
export type ResolvedKey = { mode: "mock" } | { mode: "test"; key: string; from: (typeof KEY_VARS)[number] } | { mode: "live"; key: string; from: typeof LIVE_KEY_VAR };
export const isLiveKey = (k: string) => /(^|[^a-z])(sk|rk|pk)_live_/i.test(k.trim());
type Env = Record<string, string | undefined>;
export const isProductionDeploy = (env: Env = process.env) => env.VERCEL_ENV === "production";

/** Which key to use. Throws (payments off) on a misplaced or malformed key. */
export function resolveStripeKey(env: Env = process.env): ResolvedKey {
  for (const name of KEY_VARS) {
    const k = env[name];
    if (k && isLiveKey(k)) throw new Error(`Refusing the live Stripe key in ${name}. Live keys go in ${LIVE_KEY_VAR} on the Production environment only. Remove it and roll it in the Stripe Dashboard.`);
  }
  const live = env[LIVE_KEY_VAR]?.trim();
  if (live) {
    if (!/^(sk|rk)_live_/.test(live)) throw new Error(`${LIVE_KEY_VAR} is not a Stripe live secret key (sk_live_ or rk_live_)`);
    if (!isProductionDeploy(env)) throw new Error(`Refusing ${LIVE_KEY_VAR} outside the Production deployment. Payments are off on this copy.`);
    return { mode: "live", key: live, from: LIVE_KEY_VAR };
  }
  for (const name of KEY_VARS) {
    const k = env[name]?.trim();
    if (!k) continue;
    if (!/^(sk|rk)_test_/.test(k)) throw new Error(`${name} is not a Stripe test-mode secret key (sk_test_ or rk_test_)`);
    return { mode: "test", key: k, from: name };
  }
  return { mode: "mock" };
}

/** "refused": a key is set but can't be used here, so no payment runs (and nothing is charged). */
export type PaymentMode = StripeMode | "refused";
export function paymentMode(env: Env = process.env): PaymentMode {
  try { return resolveStripeKey(env).mode; } catch { return "refused"; }
}
