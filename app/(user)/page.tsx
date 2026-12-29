import type { Metadata } from "next";
import Index from "@/app/components/client/home/Index";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// tells search engines who the site belongs to
const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "ZPlus Equity",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://zplusequity.com",
  logo: `${process.env.NEXT_PUBLIC_SITE_URL ?? "https://zplusequity.com"}/assets/logos/header-logo.svg`,
  description:
    "Holding and investment company backing visionary founders and businesses across real estate, hospitality, healthtech, agentic AI, and deeptech.",
  email: "director@zplusequity.com",
};

const page = () => {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }}
      />
      <Index />
    </>
  );
};

export default page;
