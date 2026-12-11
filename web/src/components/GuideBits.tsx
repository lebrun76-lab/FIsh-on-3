import Link from "next/link";
import type { ReactNode } from "react";

export const GUIDES = [
  { slug: "how-to-read-a-forecast", title: "How to read a Salt Supply forecast", blurb: "What each part of a spot page tells you, and what to do with it." },
  { slug: "bite-score", title: "What the score out of 10 means", blurb: "Great, Good, So-so and Poor, and when to go, wait or stay home." },
];

export function GuidePage({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <article className="max-w-2xl space-y-4 pt-6 text-slate-700">
      <p className="text-sm"><Link href="/guides" className="text-ocean-700 underline">Guides</Link></p>
      <h1 className="text-2xl font-bold text-ocean-950 md:text-3xl">{title}</h1>
      <p className="text-lg text-slate-600">{intro}</p>
      {children}
      <div className="rounded-2xl bg-salt-bone p-4 ring-1 ring-salt-navy/10">
        <p className="text-sm">Ready to try it? <Link href="/spots" className="font-semibold text-ocean-700 underline">Check a spot</Link> or see <Link href="/where-to-go" className="font-semibold text-ocean-700 underline">where to go</Link>. Forecasts are a guide, not a guarantee, so always check the MetService marine forecast and what you can see on the day.</p>
      </div>
    </article>
  );
}
export const H2 = ({ children }: { children: ReactNode }) => <h2 className="pt-2 text-xl font-bold text-ocean-950">{children}</h2>;
