import Link from "next/link";
import { GuidePage, H2 } from "@/components/GuideBits";
export const metadata = { title: "How to read a fishing forecast", description: "A first-time angler's guide to a Salt Supply spot page: the call, the best window, tides, the safety check and the rules.", alternates: { canonical: "/guides/how-to-read-a-forecast" } };
export default function Guide() {
  return (
    <GuidePage title="How to read a Salt Supply forecast" intro="You don’t need to know what a swell period is. Every spot page leads with an answer, and the detail sits underneath for when you want it.">
      <H2>1. Start with the call</H2>
      <p>At the top of each spot page is a badge, a score and a short line such as “Go Wed 5–8am” or “Best chance today 6–9pm”. That is the call. It picks the best few hours still to come and tells you when they are. If nothing is worth going for, it says so, and you can stay home. <Link href="/guides/bite-score" className="text-ocean-700 underline">What the score means</Link>.</p>
      <H2>2. Check the window</H2>
      <p>A window is a run of hours when wind, sea, tide and light line up best. Each window has its own score out of 10, so a day can have a good window even when the rest of the day is poor. Pick the window that suits you. If you can only fish on a Saturday morning, look at that morning’s score, not the day’s best.</p>
      <H2>3. Look at the safety check</H2>
      <p>The safety check reads wind and waves together and gives one of three answers: fine, take care, or stay home. It is separate from the fishing score. A spot can score well for fishing and still be a day to stay ashore, and the safety check wins. You make the final call, so wear a lifejacket and tell someone your plans.</p>
      <H2>4. Tides and sea temperature</H2>
      <p>Tides show high and low water for the spot. Many people fish an hour or two either side of a tide change, when the water is moving. Sea temperature matters for species that like it warm, such as kingfish and snapper. Pro adds the temperature breaks, where warm and cool water meet and bait tends to gather.</p>
      <H2>5. Species and rules</H2>
      <p>Each spot lists the fish worth targeting and when they are best. Before you fish, read the rules for the spot: size limits, bag limits and closures. The <Link href="/rules" className="text-ocean-700 underline">Rules map</Link> shows marine reserves and closures, and it is free. Rules change, so check the official MPI and DOC pages as well.</p>
      <H2>6. When the models disagree</H2>
      <p>We use public weather and ocean models. When they disagree, the page says the confidence is lower. Treat those windows as maybes and look again closer to the day.</p>
      <H2>Where our data comes from</H2>
      <p>Weather and sea data come from Open-Meteo (CC BY 4.0) and tide predictions from LINZ. We score each hour for wind, sea, tide and light, then pick the best windows.</p>
    </GuidePage>
  );
}
