import { Fragment, type CSSProperties } from "react";
import Image from "next/image";
import Tagline from "../../common/Tagline";
import SectionTitle from "../../common/SectionTitle";
import PrimaryButton from "../../common/PrimaryButton";
import type { PartnerData } from "../types";

// strip: border lines from Figma (border-partner.svg) over a fill that fades out at both ends
const strip =
  "bg-[url(/assets/images/home/partner/border-partner.svg),linear-gradient(90deg,rgb(255_255_255/0)_0%,rgb(255_255_255/0.1)_50%,rgb(255_255_255/0)_100%)] bg-size-[100%_100%] bg-no-repeat";

function Check() {
  return (
    <span aria-hidden className="flex size-[clamp(16px,16px+(100vw-390px)*4/1530,20px)] shrink-0 items-center justify-center rounded-full bg-primary">
      <Image src="/assets/icons/tick.svg" alt="" width={7} height={5} className="w-[clamp(5.4px,5.4px+(100vw-390px)*1.35/1530,6.75px)]" />
    </span>
  );
}

export default function Partner({ data }: { data: PartnerData }) {
  return (
    <section className="relative overflow-hidden bg-black py-130 text-white">
      <Image src={data.image} alt="" fill sizes="100vw" data-rv="media" className="object-cover" />
      <div aria-hidden className="absolute inset-0 bg-black/70" />
      <div aria-hidden className="absolute inset-0 bg-linear-180 from-primary/0 to-primary/20" />

      <div className="container relative z-10 flex flex-col items-center text-center">
        <Tagline text={data.tagline} variant="white" />
        <SectionTitle title={data.title} className="mt-40 lg:mt-50" />

        <ul data-rv="wipe" data-rv-group className={`mt-30 flex w-full max-w-[1458px] flex-col items-center gap-20 py-30 lg:gap-[15px] lg:min-h-[89px] min-[1900px]:max-h-[89px] lg:flex-row lg:justify-center lg:py-[20px] ${strip}`}>
          {data.points.map((point, i) => (
            <Fragment key={point}>
              {i > 0 && <li aria-hidden className="hidden h-[34px] w-px bg-white/10 lg:block" />}
              <li data-rv-item style={{ "--i": i + 2 } as CSSProperties} className="flex items-center gap-[10px] text-18 leading-[1.55555556] font-medium text-white/90">
                <Check />
                <span>{point}</span>
              </li>
            </Fragment>
          ))}
        </ul>

        <p data-rv="up" className="text-description mt-20 text-white/70 [--d:2] max-2xl:[&_br]:hidden" dangerouslySetInnerHTML={{ __html: data.description }} />
        <div data-rv="up" className="mt-[26px] [--d:3]">
          <PrimaryButton label={data.button.label} link={data.button.link} variant="secondary" />
        </div>
      </div>
    </section>
  );
}
