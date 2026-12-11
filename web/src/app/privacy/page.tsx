import Link from "next/link";
import { BRAND } from "@/lib/brand";
import { DraftNotice, LEGAL_UPDATED, Section } from "@/components/Legal";
export const metadata = { title: "Privacy" };

const ext = { rel: "noopener noreferrer", target: "_blank" } as const;

export default function Privacy() {
  const mail = <a href={`mailto:${BRAND.emails.contact}`} className="text-ocean-700 underline">{BRAND.emails.contact}</a>;
  return (
    <div className="pt-6 space-y-5 max-w-2xl">
      <h1 className="text-2xl md:text-3xl font-bold">Privacy policy</h1>
      <DraftNotice />
      <p className="text-sm text-slate-500">Last updated {LEGAL_UPDATED}.</p>

      <Section title="Who we are">
        <p>{BRAND.name} is run by Alex Le Brun, a sole trader in New Zealand. We follow the Privacy Act 2020. Alex is our privacy officer, and you can reach him at {mail}.</p>
      </Section>

      <Section title="What we collect">
        <ul className="list-disc space-y-1 pl-5">
          <li><b>Account:</b> your email address, and your name if you sign in with Google.</li>
          <li><b>Your settings:</b> saved spots, the times you like to fish, alert settings, a winter pause if you set one.</li>
          <li><b>Phone alerts:</b> if you turn them on, the push address your browser gives us for this device.</li>
          <li><b>What you tell us:</b> &quot;How&apos;d it go?&quot; answers, catch log entries and photos, and any email you send us.</li>
          <li><b>Billing:</b> your plan, trial dates and payment status. Stripe holds your card details. We never see or store your full card number.</li>
          <li><b>Technical:</b> a sign-in cookie to keep you signed in, and the standard server logs our host keeps (such as IP address and browser type). We don&apos;t use advertising or tracking cookies.</li>
        </ul>
      </Section>

      <Section title="Why we collect it">
        <p>To run your account, show your spots, send the alerts and emails you asked for, take payments, answer your emails, keep the site secure, and check how good the forecasts are. We only send marketing email if you have agreed to it, and every email has a way to stop it.</p>
      </Section>

      <Section title="Who we share it with">
        <p>We don&apos;t sell your information. We share it only with the services that run the site for us, and only what each one needs:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li><a href="https://supabase.com/privacy" {...ext} className="underline">Supabase</a>: accounts and the database.</li>
          <li><a href="https://vercel.com/legal/privacy-policy" {...ext} className="underline">Vercel</a>: hosting the site.</li>
          <li><a href="https://stripe.com/nz/privacy" {...ext} className="underline">Stripe</a>: payments and the billing page.</li>
          <li>Our email provider, to send alerts and account emails.</li>
          <li>Google, only if you choose to sign in with Google.</li>
        </ul>
        <p>Some of these services store information outside New Zealand, for example in Australia or the United States. We use services that protect it to a standard comparable to the Privacy Act. We may also share information if the law requires it.</p>
      </Section>

      <Section title="How long we keep it">
        <p>We keep your account information while your account is open. If you delete your account, we remove your details within 30 days, except billing records, which New Zealand tax law requires us to keep for 7 years. Answers and catch reports with your details removed may be kept for forecast checks.</p>
      </Section>

      <Section title="Keeping it safe">
        <p>Your information sits behind sign-in, and each person can only see their own. If a privacy breach is likely to cause serious harm, we will tell you and the Privacy Commissioner as the Privacy Act requires.</p>
      </Section>

      <Section title="Your rights">
        <p>You can ask to see the information we hold about you, and ask us to correct or delete it. Email {mail} and we will reply within 20 working days. You can change most settings yourself on the <Link href="/account" className="text-ocean-700 underline">account page</Link>.</p>
        <p>If you are not happy with how we have handled your information, tell us first. You can also complain to the <a href="https://www.privacy.org.nz" {...ext} className="text-ocean-700 underline">Office of the Privacy Commissioner</a>.</p>
      </Section>

      <Section title="Changes">
        <p>If we change this policy in a way that matters, we will put the new date at the top and email account holders.</p>
      </Section>
    </div>
  );
}
