import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "../globals.css";
import LenisProvider from "../components/client/layout/LenisProvider";
import Header from "../components/client/layout/Header";
import Footer from "../components/client/layout/Footer";
import IntroScrollLock from "../components/client/layout/IntroScrollLock";
import RevealObserver from "../components/client/animations/RevealObserver";
import { INTRO_ENABLED, introScript } from "@/lib/intro";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

// TODO: set NEXT_PUBLIC_SITE_URL to the live domain
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://zplusequity.com";
const description =
  "Zplus is a holding and investment company backing visionary founders and businesses across real estate, hospitality, healthtech, agentic AI, and deeptech.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "ZPlus Equity | Holding and Investment Company", template: "%s | ZPlus Equity" },
  description,
  applicationName: "ZPlus Equity",
  openGraph: { type: "website", siteName: "ZPlus Equity", locale: "en_US", url: "/", description },
  twitter: { card: "summary_large_image", description },
  // site is not public yet: keep it out of search engines (also sent as X-Robots-Tag in next.config)
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // the intro script sets data-intro on <html> before React loads
    <html lang="en" className={`${montserrat.variable} h-full antialiased`} suppressHydrationWarning>
      {INTRO_ENABLED && (
        <head>
          <script dangerouslySetInnerHTML={{ __html: introScript }} />
        </head>
      )}
      <body className="min-h-full flex flex-col">
        <LenisProvider>
          {INTRO_ENABLED && <IntroScrollLock />}
          <RevealObserver />
          <Header />
          <main className="flex flex-1 flex-col">{children}</main>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}
