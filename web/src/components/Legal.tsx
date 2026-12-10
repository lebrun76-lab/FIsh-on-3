// Shared bits for /terms and /privacy.
import type { ReactNode } from "react";

/** Both pages are drafts until Alex has had them read. Remove this once they are final. */
export const LEGAL_DRAFT = true;
export const LEGAL_UPDATED = "11 December 2026";

export function DraftNotice() {
  if (!LEGAL_DRAFT) return null;
  return (
    <p role="note" className="rounded-2xl bg-amber-50 p-3 text-sm text-amber-900 ring-1 ring-amber-200">
      <b>Draft.</b> This page is waiting on a legal read and may change before launch.
    </p>
  );
}

export function Section({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 space-y-2">
      <h2 className="text-lg font-bold">{title}</h2>
      <div className="space-y-2 text-slate-700">{children}</div>
    </section>
  );
}
