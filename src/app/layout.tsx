import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";
import { SITE } from "@/lib/data";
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
import { SITE_URL } from "@/lib/site-url";
import { SiteLoader } from "@/components/site/site-loader";

const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const cond = Barlow_Condensed({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-condensed", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: SITE_URL,
  title: { default: `${SITE.name} | Homes from India’s leading developers`, template: `%s | ${SITE.name}` },
  description: "Explore residential projects in Noida, Greater Noida, Ghaziabad, Yamuna Expressway and Mohali. Compare homes and enquire about visits.",
  applicationName: SITE.name,
  keywords: ["real estate", "premium homes", "apartments", "Noida", "Greater Noida", "Ghaziabad", "Yamuna Expressway", "Mohali"],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE.name,
    title: `${SITE.name} | Homes from India’s leading developers`,
    description: "Discover, compare and shortlist landmark residences from India’s leading developers.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} | Homes from India’s leading developers`,
    description: "Discover, compare and shortlist landmark residences from India’s leading developers.",
  },
};
export const viewport: Viewport = { themeColor: "#14302a", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${cond.variable}`}>
      <body>
        <SiteLoader />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[999] focus:rounded-[8px] focus:bg-forest focus:px-5 focus:py-3 focus:text-ivory">Skip to content</a>
        <ShortlistProvider>
        <CompareProvider>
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
        <Toaster position="bottom-center" toastOptions={{ classNames: { toast: "!rounded-[14px] !font-sans" } }} />
      </body>
    </html>
  );
}
