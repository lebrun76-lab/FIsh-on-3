// What each plan includes, and the one-line price and trial wording used around the site.
// Prices and trial length come from BRAND so a change there shows up everywhere.
import { BRAND } from "./brand";

export const FREE_FEATURES = ["Today’s call and best window for every spot", "Save 2 spots", "Tides, basic wind & swell", "Wind + swell safety check", "All fishing rules, sizes & closures (map)", "Species guide", "No intrusive ads"];
export const PRO_FEATURES = ["Everything in Free", "7–10 day outlook for every spot", "Ranked “where to go” list with species & tactics", "Sea temperature and temperature breaks", "Email when a good window comes up", "Save up to 5 spots, plus a catch log", "Offline mode for the boat ramp", "No ads at all"];

const price = (n: number) => `$${n}`;
/** "Free to start. Pro $7.99 a month, 30 days free, no card." */
export const PRICE_LINE = `Free to start. Pro ${price(BRAND.proPriceNzd)} a month, ${BRAND.trialDays} days free, no card.`;
/** Where the trial button sends a signed-out visitor, and where they land after sign-in to start checkout. */
export const TRIAL_SIGNIN_HREF = "/signin?intent=trial&next=" + encodeURIComponent("/pricing?start=trial");
export const START_TRIAL_NEXT = "/pricing?start=trial";
