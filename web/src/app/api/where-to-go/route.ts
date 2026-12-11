import { NextResponse } from "next/server";
import { regionCalls } from "@/lib/summaries";
import { serverPaid } from "@/lib/entitlement";
// GET /api/where-to-go: the full ranked list, with tactics, for paid plans only.
// Free and signed-out visitors get 402 and no data; the first three regions are already in the page itself.
export const dynamic = "force-dynamic";
export async function GET() {
  const headers = { "Cache-Control": "private, no-store" };
  if (!(await serverPaid())) return NextResponse.json({ error: { code: "pro_only", message: "Pro plan needed" } }, { status: 402, headers });
  return NextResponse.json({ calls: await regionCalls() }, { headers });
}
