import Link from "next/link";
import { GuidePage, H2 } from "@/components/GuideBits";
import { FISHABLE } from "@/lib/call";
import { RATING_STYLE } from "@/components/ui";
export const metadata = { title: "What the fishing score means", description: "How to read the score out of 10 on Salt Supply: Great, Good, So-so and Poor, and what each one tells you to do.", alternates: { canonical: "/guides/bite-score" } };
const ROWS = [
  { r: "great" as const, range: "7.5 to 10", does: "Go. Conditions line up well. This is the window to plan around." },
  { r: "good" as const, range: "6 to 7.4", does: "Go. A solid window. Worth the trip." },
  { r: "marginal" as const, range: `${FISHABLE} to 5.9`, does: "Best chance. Fishable, but not great. Go if it suits you, and keep your expectations modest." },
  { r: "poor" as const, range: `Under ${FISHABLE}`, does: "Stay home, or look at another day or spot. If every window is under " + FISHABLE + ", we say there is nothing worth going for." },
];
export default function Guide() {
  return (
    <GuidePage title="What the score out of 10 means" intro="Every spot and every fishing window gets a score from 0 to 10. It tells you how good the conditions are, in one number.">
      <H2>The scale</H2>
      <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-100">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr><th className="p-3">Rating</th><th className="p-3">Score</th><th className="p-3">What to do</th></tr></thead>
          <tbody className="divide-y divide-slate-100">
            {ROWS.map((x) => (
              <tr key={x.r}><td className="p-3 align-top"><span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold text-white ${RATING_STYLE[x.r].bg}`}>{RATING_STYLE[x.r].label}</span></td><td className="p-3 align-top whitespace-nowrap">{x.range}</td><td className="p-3">{x.does}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <H2>What goes into it</H2>
      <p>We score each hour for wind, sea, tide and light, then pick the best runs of hours as windows. The score on a badge is the score of one window, so the number and the time it quotes always match.</p>
      <H2>What it doesn’t tell you</H2>
      <p>The score is about conditions, not about whether fish are biting. A Great window means the weather, sea and tide are in your favour. It can’t promise a catch. Local knowledge, bait and luck still count.</p>
      <p>It also isn’t a safety rating. The safety check on each spot page is separate, and it can say stay home when the fishing score is high. Read both. See <Link href="/guides/how-to-read-a-forecast" className="text-ocean-700 underline">how to read a forecast</Link> for the rest of the page.</p>
    </GuidePage>
  );
}
