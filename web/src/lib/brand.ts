// Brand: Salt Supply Co. The only domain is saltsupply.co.nz.
// contact is a real mailbox (admin@). hello and alerts are still EXAMPLE placeholders.
export const BRAND = {
  name: "Salt Supply Co.",
  shortName: "Salt Supply",
  domain: "saltsupply.co.nz",
  url: "https://saltsupply.co.nz",
  emails: { contact: "admin@saltsupply.co.nz", hello: "hello@saltsupply.co.nz", alerts: "alerts@saltsupply.co.nz" }, // hello, alerts: examples only
  tagline: "Is it worth going out?",
  description: "Know when to fish. New Zealand fishing forecasts: whether it's worth going, when, and where. Wind, swell, tides and local rules.",
  // Pricing. Stripe prices: lookup_keys pro_monthly_nzd, pro_yearly_nzd.
  proPriceNzd: 7.99,
  proAnnualNzd: 79.99,
  trialDays: 30, // no card needed; Stripe cancels at trial end if no card was added
  /** How long an emailed sign-in link or code lasts. This is Supabase Auth's default (OTP expiry 3600 s). If the
   *  project's Auth setting "Email OTP expiration" is changed in the Supabase dashboard, change this to match. */
  signInLinkMinutes: 60,
};
