import Link from "next/link";
import { BRAND } from "@/lib/brand";
import { DraftNotice, LEGAL_UPDATED, Section } from "@/components/Legal";
export const metadata = { title: "Terms" };

const nzd = (n: number) => `NZ$${n.toFixed(2)}`;

export default function Terms() {
  const mail = <a href={`mailto:${BRAND.emails.contact}`} className="text-ocean-700 underline">{BRAND.emails.contact}</a>;
  return (
    <div className="pt-6 space-y-5 max-w-2xl">
      <h1 className="text-2xl md:text-3xl font-bold">Terms of use</h1>
      <DraftNotice />
      <p className="text-sm text-slate-500">Last updated {LEGAL_UPDATED}.</p>

      <Section title="Who we are">
        <p>{BRAND.name} ({BRAND.domain}) is run by Alex Le Brun, a sole trader in New Zealand. In these terms &quot;we&quot; and &quot;us&quot; means Alex trading as {BRAND.name}, and &quot;you&quot; means the person using the site. Questions go to {mail}.</p>
        <p>By using the site or signing up you agree to these terms and our <Link href="/privacy" className="text-ocean-700 underline">privacy policy</Link>.</p>
      </Section>

      <Section id="guidance" title="Guidance only, not for navigation">
        <p>Our fishing calls, scores, windows, safety checks, species times, sea temperature and tide run lines are forecasts worked out from public weather, ocean and tide data. Forecasts can be wrong, and conditions on the water can change fast.</p>
        <p>Use the site as a guide, not a guarantee. Check the MetService marine forecast and what you can see on the day, wear a lifejacket, and tell someone your plans. You decide whether it is safe to go, and that call is yours.</p>
        <p>Tides, maps, reserve outlines and rules on this site are not for navigation. Size and bag limits and closures are a guide only. Check the current rules with Fisheries New Zealand (MPI) and the Department of Conservation before you fish.</p>
      </Section>

      <Section title="Your account">
        <p>You need an account to save spots, get alerts or use Pro. Keep your sign-in to yourself, and tell us if you think someone else has used it. You must be 16 or older to sign up, or have a parent or guardian agree for you.</p>
        <p>Do not misuse the site: no scraping or reselling the forecasts, no trying to get round the Pro limits, and nothing unlawful. We can suspend an account that breaks these terms.</p>
      </Section>

      <Section title="Free and Pro">
        <p>Free is free. Pro costs {nzd(BRAND.proPriceNzd)} a month or {nzd(BRAND.proAnnualNzd)} a year. Prices are in New Zealand dollars. We are not registered for GST, so no GST is charged.</p>
        <p><b>Free trial.</b> The first time you start Pro you get {BRAND.trialDays} days free, with no card needed. One trial per person. If you have not added a card by the end of the trial, you go back to Free and nothing is charged. If you have added a card, your plan starts when the trial ends and the first payment is taken then.</p>
        <p><b>Renewal.</b> Pro renews automatically each month or year, on the card you gave, until you cancel. Payments are handled by Stripe. We never see or store your full card number.</p>
        <p><b>Cancelling.</b> Cancel any time from your <Link href="/account" className="text-ocean-700 underline">account page</Link> (&quot;Card and cancelling&quot;), which opens the Stripe billing page. You keep Pro until the end of the month or year you have paid for, then go back to Free. We don&apos;t refund part months or part years, except where the law says we must.</p>
        <p><b>Pausing.</b> Pro subscribers can pause for winter for 1 to 6 months. You are not charged while paused, and we email a reminder 7 days before it ends.</p>
        <p><b>Price changes.</b> If we change the price, we will email you at least 30 days before it applies to you, so you can cancel first.</p>
        <p><b>Failed payments.</b> If a payment fails, Stripe tries again for a while. If it keeps failing, your account goes back to Free.</p>
      </Section>

      <Section title="Your rights under New Zealand law">
        <p>If you use the site for personal use, you have rights under the Consumer Guarantees Act 1993 and the Fair Trading Act 1986, including that the service is supplied with reasonable care and skill. Nothing in these terms takes those rights away.</p>
        <p>If you use the site for a business, the Consumer Guarantees Act does not apply, to the extent the law allows.</p>
      </Section>

      <Section title="Limits on our liability">
        <p>Fishing and boating carry real risks. To the extent the law allows, we are not liable for any loss, injury or damage that comes from relying on a forecast, a safety check, a map, a tide or a rule shown on the site, or from the site being unavailable.</p>
        <p>Where we are liable and the law lets us limit it, our total liability to you is limited to what you paid us in the 12 months before the claim.</p>
      </Section>

      <Section title="What you send us">
        <p>If you send us catch reports, &quot;How&apos;d it go?&quot; answers or photos, they stay yours. You let us store them to run your account, and use them without your name or details to check and improve the forecasts, for example a published hit rate for a region.</p>
      </Section>

      <Section title="Data and credits">
        <p>Weather and marine data come from Open-Meteo (CC BY 4.0). Tide predictions come from Land Information New Zealand (CC BY 4.0). More on the <Link href="/credits" className="text-ocean-700 underline">credits page</Link>.</p>
      </Section>

      <Section title="Changes and ending">
        <p>We may change the site or these terms. If a change matters to paying subscribers, we will email you before it applies. You can stop using the site and delete your account at any time by emailing {mail}.</p>
        <p>These terms are governed by New Zealand law, and New Zealand courts can hear any dispute.</p>
      </Section>
    </div>
  );
}
