// Demo mode: the yellow banner, noindex (robots meta, robots.txt, X-Robots-Tag) and the test-payment notes.
// On for every copy except the Production deployment running a live Stripe key (see stripe-keys.ts),
// so a test-mode copy can never go out without the banner.
import { paymentMode } from "./stripe-keys";
export const demoMode = (): boolean => paymentMode() !== "live";
