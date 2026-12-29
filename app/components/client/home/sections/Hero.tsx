import HeroTitle from "../../common/HeroTitle";
import Tagline from "../../common/Tagline";
import PrimaryButton from "../../common/PrimaryButton";
import VideoBackground from "../../common/VideoBackground";
import type { HeroData } from "../types";

export default function Hero({ data }: { data: HeroData }) {
  // fills the screen below the header
  return (
    <section className="relative h-[calc(100svh-var(--header-h))] min-h-[560px] overflow-hidden bg-secondary text-white">
      <VideoBackground poster={data.poster} video={data.video} priority />
      {/* overlay: later layers paint on top */}
      <div aria-hidden className="absolute inset-0 bg-linear-180/srgb from-black/80 from-0% to-black/32 to-[80.54%]" />
      <div aria-hidden className="absolute inset-0 bg-linear-180/srgb from-black/0 from-[47.23%] to-black/80 to-100%" />
      <div aria-hidden className="absolute inset-0 bg-linear-180/srgb from-primary/0 from-[52.51%] to-primary/20 to-100%" />

      <div className="container section-bottom-spacing relative z-10 flex h-full flex-col items-center justify-end gap-50 text-center">
        <Tagline text={data.tagline} variant="white" />
        <HeroTitle title={data.title} />
        <PrimaryButton label={data.button.label} link={data.button.link} variant="secondary" />
      </div>
    </section>
  );
}
