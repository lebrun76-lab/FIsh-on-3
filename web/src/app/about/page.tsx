import Link from "next/link";
import { BRAND } from "@/lib/brand";
import { Photo } from "@/components/ui";
import { ABOUT_INSET, ABOUT_MAIN } from "@/lib/photos";
export const metadata = { title: "About" };
export default function About() {
  return (
    <div className="pt-6 space-y-4 max-w-2xl">
      <h1 className="text-2xl md:text-3xl font-bold">About {BRAND.name}</h1>
      <Photo p={ABOUT_MAIN} ratio="3 / 2" preload sizes="(min-width: 704px) 672px, 100vw" />
      <Photo p={ABOUT_INSET} className="float-right ml-4 mb-2 w-36 md:w-52" sizes="(min-width: 768px) 208px, 144px" />
      <section aria-labelledby="story-h" className="space-y-2">
        <h2 id="story-h" className="text-lg font-bold">Why we built it</h2>
        <p className="text-slate-700">{BRAND.name} started on D’Urville Island. We were tired of guessing from separate weather, sea, tide and moon apps to work out whether it was worth heading out. So we put it in one place and made it give a straight answer: go, maybe, or stay home, and which few hours are best.</p>
        <p className="text-slate-700">We’re a small New Zealand outfit. If something looks wrong, <a href={`mailto:${BRAND.emails.contact}`} className="text-ocean-700 underline">tell us</a>. We also add spots where people ask for them, so <Link href="/spots#request-a-spot" className="text-ocean-700 underline">request yours</Link> if it isn’t covered.</p>
        {/* Testimonials, catch reports and user numbers go here once we have real ones, with names and places as given. Never invent them. */}
      </section>
      <p className="text-slate-700">Most forecasts give you numbers and leave the call to you. We make the call. For each spot we look at wind, waves, swell, tide and water temp, and tell you whether it’s worth going and which few hours are best.</p>
      <p className="text-slate-700">The forecasts come from public weather and ocean models (Open-Meteo, CC BY 4.0) and LINZ tide predictions. When the models disagree, we say so. When nothing’s worth going for, we say that too.</p>
      <section id="guidance" className="scroll-mt-20 space-y-1">
        <h2 className="text-lg font-bold">Guidance only</h2>
        <p className="text-slate-700">Forecasts are a guide, not a guarantee. Always check the MetService marine forecast and local conditions before heading out, and tell someone your plans. Tides, maps and rules on this site are not for navigation.</p>
      </section>
      <p className="text-sm text-slate-500">Contact: <a href={`mailto:${BRAND.emails.contact}`} className="text-ocean-700 underline">{BRAND.emails.contact}</a> · <Link href="/spots" className="text-ocean-700 underline">Check a spot</Link></p>
    </div>
  );
}
