import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import LenisProvider from "./components/client/layout/LenisProvider";
import NotFoundContent from "./components/client/common/NotFoundContent";

// 404 for unmatched URLs (root layout is inside a route group)
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Page Not Found | Z-Plus",
  description: "The page you are looking for does not exist or has been moved.",
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${montserrat.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <LenisProvider>
          <NotFoundContent />
        </LenisProvider>
      </body>
    </html>
  );
}
