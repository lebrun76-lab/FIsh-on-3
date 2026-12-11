// Shared bits for /terms and /privacy.
import type { ReactNode } from "react";

export const LEGAL_UPDATED = "11 December 2026";

export function Section({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 space-y-2">
      <h2 className="text-lg font-bold">{title}</h2>
      <div className="space-y-2 text-slate-700">{children}</div>
    </section>
  );
}
