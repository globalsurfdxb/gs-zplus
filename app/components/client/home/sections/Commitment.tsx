import Tagline from "../../common/Tagline";
import SectionTitle from "../../common/SectionTitle";
import VideoBackground from "../../common/VideoBackground";
import type { CommitmentData } from "../types";

export default function Commitment({ data }: { data: CommitmentData }) {
  return (
    <section className="relative flex flex-col justify-center overflow-hidden bg-black py-160 text-white min-[1900px]:min-h-[750px]">
      <VideoBackground poster={data.poster} video={data.video} />
      <div aria-hidden className="absolute inset-0 bg-linear-[146.25deg] from-black/0 from-[42.31%] to-black/70 to-[94.54%]" />
      <div aria-hidden className="absolute inset-0 bg-black/50" />

      <div className="container relative z-10 flex flex-col gap-60">
        <Tagline text={data.tagline} variant="white" />
        <div className="flex flex-col gap-50 lg:flex-row lg:justify-between">
          <SectionTitle title={data.title} />
          <div className="flex flex-col gap-20 lg:w-1/2 3xl:w-[42%] lg:mt-[clamp(8px,8px+(100vw-390px)*5/1530,13px)]">
            <p className="text-subtitle" dangerouslySetInnerHTML={{ __html: data.subtitle }} />
            {/* CMS editor HTML */}
            <div
              className="text-description text-white/70"
              dangerouslySetInnerHTML={{ __html: data.description }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
