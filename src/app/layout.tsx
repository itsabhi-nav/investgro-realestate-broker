import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Suspense } from "react";
import { Barlow_Condensed, Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";
import { ScrollManager } from "@/components/site/scroll-manager";
import { Deferred } from "@/components/site/deferred";
import { ShortlistProvider } from "@/components/site/shortlist";
import { CompareBar, CompareProvider } from "@/components/site/compare";
import { ChromeGate } from "@/components/site/chrome-gate";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { LeadProvider } from "@/components/site/lead";
import { MobileBar } from "@/components/site/mobile-bar";
import { RouteProgress } from "@/components/site/route-progress";
import { BackToTop } from "@/components/site/back-to-top";
import { ContactDock } from "@/components/site/contact-dock";
import { getSiteUrl } from "@/lib/site-url";
import { SiteLoader } from "@/components/site/site-loader";
import { MetaPixelPageViews } from "@/components/site/meta-pixel";
import { SiteDataProvider } from "@/components/site/site-data";
import { getBuilders, getCities, getListings, getMeta, getSite, getTypes } from "@/lib/store";

const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const cond = Barlow_Condensed({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-condensed", display: "swap", preload: false });

// DB-backed site data: render per request (same approach as Samvad v1; no ISR cache backend yet).
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return {
    metadataBase: getSiteUrl(),
    title: { default: `${site.name} | Homes from India’s leading developers`, template: `%s | ${site.name}` },
    description: "Explore residential projects in Noida, Greater Noida, Ghaziabad, Yamuna Expressway and Mohali. Compare homes and enquire about visits.",
    applicationName: site.name,
    keywords: ["real estate", "premium homes", "apartments", "Noida", "Greater Noida", "Ghaziabad", "Yamuna Expressway", "Mohali"],
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: site.name,
      title: `${site.name} | Homes from India’s leading developers`,
      description: "Discover, compare and shortlist landmark residences from India’s leading developers.",
    },
    twitter: {
      card: "summary_large_image",
      title: `${site.name} | Homes from India’s leading developers`,
      description: "Discover, compare and shortlist landmark residences from India’s leading developers.",
    },
  };
}
export const viewport: Viewport = { themeColor: "#14302a", width: "device-width", initialScale: 1 };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [site, meta, listings, cities, builders, types] = await Promise.all([getSite(), getMeta(), getListings(), getCities(), getBuilders(), getTypes()]);
  // Defense in depth: only render the trackers when the stored IDs match their strict formats.
  const pixelId = /^\d{10,20}$/.test(meta.pixelId.trim()) ? meta.pixelId.trim() : "";
  const gtmId = /^GTM-[A-Z0-9]{4,12}$/i.test(meta.gtmId.trim()) ? meta.gtmId.trim().toUpperCase() : "";
  return (
    <html lang="en" className={`${sans.variable} ${cond.variable}`}>
      <body>
        {pixelId ? (
          <>
            <Script id="meta-pixel" strategy="beforeInteractive">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(s);t.async=!0;t.src=v;s=b.getElementsByTagName(s)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${pixelId}');fbq('track','PageView');`}</Script>
            <noscript><img height="1" width="1" style={{ display: "none" }} alt="" src={`https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1`} /></noscript>
          </>
        ) : null}
        {gtmId ? (
          <>
            <Script id="gtm" strategy="afterInteractive">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}</Script>
            <noscript><iframe src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} /></noscript>
          </>
        ) : null}
        <Suspense fallback={null}><MetaPixelPageViews /></Suspense>
        <SiteLoader />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[999] focus:rounded-[8px] focus:bg-forest focus:px-5 focus:py-3 focus:text-ivory">Skip to content</a>
        <SiteDataProvider value={{ site, listings, cities, builders, types }}>
        <ShortlistProvider catalog={listings}>
        <CompareProvider catalog={listings}>
          <LeadProvider>
          <RouteProgress />
          <ScrollManager />
          <ChromeGate><Header /></ChromeGate>
          <main id="main" className="pb-16 md:pb-0">{children}</main>
          <ChromeGate><Footer /></ChromeGate>
          <Deferred />
          <ChromeGate><MobileBar /></ChromeGate>
          <ChromeGate><BackToTop /></ChromeGate>
          <ChromeGate><ContactDock /></ChromeGate>
          <ChromeGate><CompareBar /></ChromeGate>
          </LeadProvider>
        </CompareProvider>
        </ShortlistProvider>
        </SiteDataProvider>
        <Toaster position="bottom-center" toastOptions={{ classNames: { toast: "!rounded-[14px] !font-sans" } }} />
      </body>
    </html>
  );
}
