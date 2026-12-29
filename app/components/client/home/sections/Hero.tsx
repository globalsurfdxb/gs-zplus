import HeroTitle from "../../common/HeroTitle";
import Tagline from "../../common/Tagline";
import PrimaryButton from "../../common/PrimaryButton";
import VideoBackground from "../../common/VideoBackground";
import Intro from "./Intro";
import intro from "./Intro.module.css";
import { cn } from "@/lib/utils";
import { INTRO_ENABLED } from "@/lib/intro";
import type { HeroData } from "../types";

export default function Hero({ data }: { data: HeroData }) {
  // fills the screen below the header
  return (
    <section className="relative h-[calc(100svh-var(--header-h))] min-h-[560px] overflow-hidden text-white">
      {/* media and overlays; during the intro this opens as a framed window, then fills the hero */}
      <div className={cn(intro.window, "absolute inset-0 bg-secondary")}>
        <div className={cn(intro.media, "absolute inset-0")}>
          <VideoBackground poster={data.poster} posterBlur={data.posterBlur} video={data.video} priority />
        </div>
        {/* overlay: later layers paint on top */}
        <div aria-hidden className="absolute inset-0 bg-linear-180/srgb from-black/80 from-0% to-black/32 to-[80.54%]" />
        <div aria-hidden className="absolute inset-0 bg-linear-180/srgb from-black/0 from-[47.23%] to-black/80 to-100%" />
        <div aria-hidden className="absolute inset-0 bg-linear-180/srgb from-primary/0 from-[52.51%] to-primary/20 to-100%" />
        {INTRO_ENABLED && <div aria-hidden className={cn(intro.tint, "absolute inset-0 hidden bg-primary")} />}
      </div>

      {INTRO_ENABLED && <Intro words={data.introWords} />}

      <div data-intro-hero className="container section-bottom-spacing relative z-10 flex h-full flex-col items-center justify-end gap-50 text-center">
        <Tagline text={data.tagline} variant="white" />
        <HeroTitle title={data.title} />
        <PrimaryButton label={data.button.label} link={data.button.link} variant="secondary" className={cn(intro.rise, "[--i:1]")} />
      </div>
    </section>
  );
}
