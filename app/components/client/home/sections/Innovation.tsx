import Image from "next/image";
import Tagline from "../../common/Tagline";
import SectionTitle from "../../common/SectionTitle";
import type { InnovationData } from "../types";

export default function Innovation({ data }: { data: InnovationData }) {
  return (
    <section className="relative flex flex-col justify-center overflow-hidden bg-black py-200 text-white min-[1900px]:min-h-[819px]">
      <Image src={data.image} alt="" fill quality={80} sizes="100vw" className="object-cover" />

      <div aria-hidden className="absolute inset-0 bg-linear-180/srgb from-black/20 from-0% via-black/93 via-50% to-black/20 to-100%" />
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgb(0_53_99/0.8)_-30.5%,rgb(0_74_138/0.6)_-3.45%,rgb(0_94_177/0.4)_23.6%,rgb(0_115_216/0.2)_50.65%,rgb(0_136_255/0)_77.7%)]" />

      <div className="container relative z-10 flex flex-col items-center text-center">
        <Tagline text={data.tagline} variant="white" />
        <SectionTitle title={data.title} className="mt-60" />
        <p className="text-subtitle mt-30">{data.subtitle}</p>
        {/* CMS editor HTML */}
        <div
          className="text-description mt-20 max-w-[960px] space-y-30 text-white/70"
          dangerouslySetInnerHTML={{ __html: data.description }}
        />
      </div>
    </section>
  );
}
