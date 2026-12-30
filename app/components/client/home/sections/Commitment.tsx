import Tagline from "../../common/Tagline";
import SectionTitle from "../../common/SectionTitle";
import VideoBackground from "../../common/VideoBackground";
import type { CommitmentData } from "../types";

export default function Commitment({ data }: { data: CommitmentData }) {
  return (
    <section data-rv="expand" className="[--rv-gutter:16px] lg:[--rv-gutter:50px] min-[1900px]:[--rv-gutter:calc((100%-1750px)/2)] relative flex flex-col justify-center overflow-hidden bg-black py-(--section-space) text-white lg:py-160 min-[1900px]:min-h-[750px]">
      <div data-rv="media" className="absolute inset-0">
        <VideoBackground poster={data.poster} video={data.video} />
      </div>
      <div aria-hidden className="absolute inset-0 bg-linear-[146.25deg] from-black/0 from-[42.31%] to-black/70 to-[94.54%]" />
      <div aria-hidden className="absolute inset-0 bg-black/50" />

      <div className="container relative z-10 flex flex-col gap-40 lg:gap-60">
        <Tagline text={data.tagline} variant="white" />
        <div className="flex flex-col gap-40 lg:flex-row lg:justify-between lg:gap-50">
          <SectionTitle title={data.title} />
          <div className="flex flex-col gap-20 lg:w-1/2 3xl:w-[42%] lg:mt-[clamp(8px,8px+(100vw-390px)*5/1530,13px)] min-[1900px]:mt-[13px] min-[1900px]:-mr-[25px]">
            <p data-rv="up" className="text-subtitle [--d:1] max-2xl:[&_br]:hidden" dangerouslySetInnerHTML={{ __html: data.subtitle }} />
            <div
              data-rv="up"
              className="text-description text-white/70 [--d:2] max-2xl:[&_br]:hidden"
              dangerouslySetInnerHTML={{ __html: data.description }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
