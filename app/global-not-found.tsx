import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import LenisProvider from "./components/client/layout/LenisProvider";
import Header from "./components/client/layout/Header";
import Footer from "./components/client/layout/Footer";
import NotFoundContent from "./components/client/common/NotFoundContent";

// 404 for URLs outside the (user) group
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Page Not Found | ZPlus Equity",
  description: "The page you are looking for does not exist or has been moved.",
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${montserrat.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <LenisProvider>
          <Header />
          <main className="flex flex-1 flex-col">
            <NotFoundContent />
          </main>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}
