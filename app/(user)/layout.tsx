import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "../globals.css";
import LenisProvider from "../components/client/layout/LenisProvider";
import Header from "../components/client/layout/Header";
import Footer from "../components/client/layout/Footer";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Z-Plus",
  description:
    "Zplus is a holding and investment company backing visionary founders and businesses across real estate, hospitality, healthtech, agentic AI, and deeptech.",
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${montserrat.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <LenisProvider>
          <Header />
          <main className="flex flex-1 flex-col">{children}</main>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}
