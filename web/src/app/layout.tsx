import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AuthProvider } from "@/lib/auth";
import { TopBar, BottomTabs } from "@/components/Nav";
import { demoMode } from "@/lib/demo";
import { BRAND } from "@/lib/brand";
import { SWRegister, OfflineIndicator } from "@/components/Offline";

/** Before paint: last known sign-in state (guest | free | paid), so CSS shows the right home straight away. */
const AUTH_HINT_JS = `try{var a=localStorage.getItem("saltsupply-auth-hint");if(a==="free"||a==="paid")document.documentElement.dataset.auth=a}catch(e){}`;

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.url),
  applicationName: BRAND.name,
  title: { default: `${BRAND.name} · Know when to fish`, template: `%s · ${BRAND.name}` },
  description: BRAND.description,
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32" },
      { url: "/icons/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/icons/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website", siteName: BRAND.name, url: BRAND.url, title: `${BRAND.name} · Know when to fish`, description: BRAND.description, locale: "en_NZ",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: BRAND.name }],
  },
  twitter: { card: "summary_large_image", title: BRAND.name, description: BRAND.description, images: ["/og.png"] },
  appleWebApp: { title: BRAND.shortName },
  // Not the live Production site (previews, test keys): keep it out of search results (also robots.txt and the X-Robots-Tag header in proxy.ts).
  ...(demoMode() ? { robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } } } : {}),
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#1B2541" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NZ" data-auth="guest" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: AUTH_HINT_JS }} /></head>
      <body className="min-h-screen antialiased font-sans">
        <AuthProvider>
          <SWRegister />
          <OfflineIndicator />
          <TopBar />
          <main className="mx-auto max-w-5xl px-4 pb-8 md:pb-12">{children}</main>
          <footer className="mx-auto max-w-5xl px-4 pt-2 pb-[calc(5rem+env(safe-area-inset-bottom))] md:pb-8 text-[11px] leading-5 text-slate-500">
            © {BRAND.name} · <a href="/about#guidance" className="underline">Guidance only</a> · <a href="/pricing" className="underline">Pricing</a> · <a href="/guides" className="underline">Guides</a> · <a href="/about" className="underline">About</a> · <a href="/credits" className="underline">Credits</a> · <a href="/terms" className="underline">Terms</a> · <a href="/privacy" className="underline">Privacy</a> · <a href={`mailto:${BRAND.emails.contact}`} className="underline">{BRAND.emails.contact}</a>
          </footer>
          <BottomTabs />
        </AuthProvider>
      </body>
    </html>
  );
}
