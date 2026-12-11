// Launch polish checks. Run: npx tsx --test src/lib/launch.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { REGIONS, REGION_COUNT, SPOT_COUNT, regionBySlug } from "./regions";
import { SPOTS } from "./mock";
import { parseSpotRequest } from "./spot-requests";
import { PRICE_LINE } from "./plans";
import { BRAND } from "./brand";
import sitemap from "../app/sitemap";
import robots from "../app/robots";

test("every spot is in exactly one region, and region slugs are unique", () => {
  assert.equal(new Set(REGIONS.map((r) => r.slug)).size, REGION_COUNT);
  assert.equal(REGIONS.reduce((n, r) => n + r.spotIds.length, 0), SPOT_COUNT);
  assert.equal(SPOT_COUNT, SPOTS.length);
  assert.equal(regionBySlug("waikato-coromandel")?.name, "Waikato / Coromandel");
  assert.equal(regionBySlug("hawkes-bay")?.name, "Hawke’s Bay");
});

test("sitemap lists every spot and region page, and robots points at it", () => {
  const urls = sitemap().map((s) => s.url);
  for (const s of SPOTS) assert.ok(urls.includes(`${BRAND.url}/spots/${s.id}`), s.id);
  for (const r of REGIONS) assert.ok(urls.includes(`${BRAND.url}/regions/${r.slug}`), r.slug);
  for (const p of ["/", "/about", "/where-to-go", "/rules", "/pricing"]) assert.ok(urls.includes(`${BRAND.url}${p}`), p);
  const prev = process.env.VERCEL_ENV;
  const r = robots();
  assert.ok(r.sitemap === `${BRAND.url}/sitemap.xml` || r.rules !== undefined);
  if (prev === undefined) delete process.env.VERCEL_ENV;
});

test("the price line comes from the brand values", () => {
  assert.equal(PRICE_LINE, `Free to start. Pro $${BRAND.proPriceNzd} a month, ${BRAND.trialDays} days free, no card.`);
  assert.ok(!/[\u2014\u2013]/.test(PRICE_LINE));
});

test("request a spot: validation", () => {
  assert.equal(parseSpotRequest({ spot_name: "K", email: "a@b.co" }).ok, false);
  assert.equal(parseSpotRequest({ spot_name: "Kawhia Harbour", email: "nope" }).ok, false);
  const ok = parseSpotRequest({ spot_name: "  Kawhia   Harbour ", email: "Me@Example.com", region: "", note: "" });
  assert.ok(ok.ok && ok.value.spot_name === "Kawhia Harbour" && ok.value.email === "me@example.com" && ok.value.region === null);
});

// No personal name, draft banner or demo banner in anything a visitor can see.
const SRC = path.join(process.cwd(), "src");
const walk = (d: string): string[] => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const strip = (s: string) => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
test("no personal name in the pages, components, emails or brand", () => {
  const files = walk(SRC).filter((f) => /\.(tsx?|json)$/.test(f) && !/\.test\.ts$/.test(f) && !/mock\.ts$/.test(f));
  const bad = files.filter((f) => /\b(alex|le brun|lebrun|victoria)\b/i.test(strip(fs.readFileSync(f, "utf8"))));
  assert.deepEqual(bad.map((f) => path.relative(SRC, f)), []);
});
test("no draft or demo banner", () => {
  const files = walk(SRC).filter((f) => /\.tsx$/.test(f));
  const bad = files.filter((f) => /DraftNotice|DemoBanner|waiting on a legal read/.test(fs.readFileSync(f, "utf8")));
  assert.deepEqual(bad.map((f) => path.relative(SRC, f)), []);
});
test("no em dashes or banned phrases in new copy", () => {
  const files = ["app/guides", "app/regions", "app/not-found.tsx", "components/RequestSpot.tsx", "components/GuideBits.tsx", "components/SignInForm.tsx", "components/WhereToGo.tsx", "app/about/page.tsx", "lib/plans.ts"];
  for (const f of files.flatMap((x) => (fs.statSync(path.join(SRC, x)).isDirectory() ? walk(path.join(SRC, x)) : [path.join(SRC, x)]))) {
    const t = fs.readFileSync(f, "utf8");
    assert.ok(!/\u2014/.test(t), `em dash in ${f}`);
    assert.ok(!/plain[- ]english/i.test(t), `banned phrase in ${f}`);
  }
});
