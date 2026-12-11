import Link from "next/link";
import { GUIDES } from "@/components/GuideBits";
export const metadata = { title: "Guides for new anglers", description: "Short guides for first-time anglers: how to read a fishing forecast and what the score means.", alternates: { canonical: "/guides" } };
export default function Guides() {
  return (
    <div className="max-w-2xl space-y-4 pt-6">
      <h1 className="text-2xl font-bold md:text-3xl">Guides</h1>
      <p className="text-slate-600">Short guides for anyone new to fishing, or new to reading a forecast.</p>
      <ul className="space-y-3">
        {GUIDES.map((g) => (
          <li key={g.slug}><Link href={`/guides/${g.slug}`} className="block rounded-2xl bg-white p-4 ring-1 ring-slate-100"><div className="font-semibold text-ocean-900">{g.title}</div><div className="text-sm text-slate-600">{g.blurb}</div></Link></li>
        ))}
      </ul>
    </div>
  );
}
