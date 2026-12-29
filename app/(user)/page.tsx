import type { Metadata } from "next";
import Index from "@/app/components/client/home/Index";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const page = () => {
  return <Index />;
};

export default page;
