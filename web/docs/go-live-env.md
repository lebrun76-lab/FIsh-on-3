# Go-live: Vercel environment variables (names only)

Project `saltsupply` (prj_6LIogwfE9cVqYFVZY5DjayaBVkDs). Vercel > Settings > Environment Variables.
No values in this file, ever. Alex enters the values himself in the Vercel dashboard.

## New or changed for live payments

| Name | Environment | What goes in it |
| --- | --- | --- |
| `STRIPE_LIVE_SECRET_KEY` | **Production only** | Live secret key from the Stripe Dashboard (live mode), `sk_live_...`. A restricted `rk_live_...` key also works if it can write Checkout Sessions, Subscriptions and Customer portal sessions, and read Customers and Prices. |
| `STRIPE_WEBHOOK_SECRET` | Production: the **live** value. Preview: keep the test value | Signing secret (`whsec_...`) of the live webhook endpoint below. Today one entry covers Production and Preview, so split it: edit the Production value, keep Preview on the test secret. |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Production only (optional) | Live publishable key, `pk_live_...`. The code doesn't read it yet: Checkout is created on the server and the browser is sent to Stripe's page. Fine to add now for later. |
| `OPEN_METEO_API_KEY` | Production (Preview optional) | API key from the Open-Meteo Standard plan. |

Remove `STRIPE_TEST_SECRET_KEY` from Production once the live key is in (keep it on Preview). The live key wins on Production anyway, so this is tidy-up, not a must.

Never put a live key in `STRIPE_TEST_SECRET_KEY` or `STRIPE_SECRET_KEY`: the site refuses it and switches payments off.

## How the code uses them

- `src/lib/stripe-keys.ts` picks the mode:
  - **live**: `STRIPE_LIVE_SECRET_KEY` is set and this is the Production deployment (`VERCEL_ENV=production`, set by Vercel). On a preview, a local copy or the box, a live key is refused and payments are off, so a test copy can't take real money.
  - **test**: `STRIPE_TEST_SECRET_KEY`, then `STRIPE_SECRET_KEY`, must be `sk_test_` or `rk_test_`.
  - **mock**: no key. **On Production this means the Pro button turns Pro on for free**, so the live key must be in before launch.
  - **refused**: a key is set in the wrong place or is malformed. Checkout returns an error and nothing is charged.
- Live mode uses the live objects from the handover, hard-coded in `src/lib/stripe.ts`:
  - Monthly `price_1UUxn1CuajdRSWMV2O1bPHkY` (NZ$7.99), yearly `price_1UUxn2CuajdRSWMV1XXj42uE` (NZ$79.99). Checkout checks the amount and currency before it uses them.
  - Customer portal configuration `bpc_1UUxnICuajdRSWMV0WNQkkbp`.
- With the live key on Production the yellow demo banner, the test-card notes and `noindex` go away (`src/lib/demo.ts`). Search engines can then index the site.
- One trial per person in live mode: `subscriptions.trial_end` in Supabase, plus any earlier Stripe subscription on the customer that had a trial.
- Live billing needs `SUPABASE_SERVICE_ROLE_KEY` (already set). Without it the webhook returns 500 so Stripe retries, rather than losing the state.
- The test-clock hooks `STRIPE_TEST_CUSTOMER_ID` and `STRIPE_TEST_SUBSCRIPTION_ID` are ignored outside test mode.

## Live webhook (Alex, Stripe Dashboard, live mode)

Developers > Webhooks > Add endpoint:

- URL: `https://saltsupply.co.nz/api/stripe/webhook`
- API version: `2026-09-30.endive` (the version the code is pinned to)
- Events (7): `checkout.session.completed`, `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`, `customer.subscription.trial_will_end`, `invoice.paid`, `invoice.payment_failed`
- Copy its signing secret into `STRIPE_WEBHOOK_SECRET` (Production).

The webhook ignores, with a 200, an event from the other mode (a test event reaching the live site or the reverse), so a mis-pointed endpoint changes nothing.

## Open-Meteo commercial plan

- The forecast engine (`web/pyjob/fishon_engine`, run by `api/refresh_forecasts.py` on Vercel and `jobs/run_forecasts.py` locally) reads `OPEN_METEO_API_KEY`. When it is set, every forecast, marine and sea temperature map request goes to `https://customer-api.open-meteo.com/v1/forecast` and `https://customer-marine-api.open-meteo.com/v1/marine` with `&apikey=<key>` added. Without it, the free hosts (non-commercial) are used.
- The key is never logged or stored: the HTTP cache keys mask it, and error text from the refresh is scrubbed of `apikey=` before it is printed, stored in Supabase or returned.
- To check it took: call `/api/refresh_forecasts?dry=1` with `Authorization: Bearer <CRON_SECRET>`. It answers `"open_meteo_tier": "customer (API key set)"`. Each full run's `forecast_runs` manifest says the same.
- The site itself never calls Open-Meteo. It reads the stored forecasts.
- Known gap: the 5 small model-run checks per refresh (`fetch_model_runs`, `/data/<model>/static/meta.json`) still go to the free hosts. They are metadata, not forecast data. Moving them is an engine change (re-vendor after).

## Not set yet, and needed for emails

- `RESEND_API_KEY`: not on Vercel, and there is no Resend account yet. Without it the trial-ending email, alert emails, pause reminders and "How'd it go?" follow-ups are not sent (mock outbox). Needs a Resend account and the domain verified with DNS records at GoDaddy. Every app email now carries `Reply-To: admin@saltsupply.co.nz`.

## Still Alex's jobs in Stripe before launch

Roll the old `rk_live_` key, payouts to Westpac, branding, statement descriptor, public details and support email (admin@saltsupply.co.nz).
