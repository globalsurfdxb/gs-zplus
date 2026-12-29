import Image from "next/image";
import HeroTitle from "./HeroTitle";
import Tagline from "./Tagline";
import PrimaryButton from "./PrimaryButton";
import { headerData } from "../layout/headerData";

// light page for readability; the blue card reuses the sectors panel (gradient + brand mark)
export default function NotFoundContent() {
  return (
    <section className="flex min-h-[calc(100svh-var(--header-h))] flex-1 flex-col bg-white py-80 lg:py-[80px]">
      <div className="container flex flex-1 flex-col">
        <div className="grid flex-1 content-center items-center gap-60 lg:content-stretch lg:grid-cols-[1fr_minmax(0,46%)] lg:gap-[80px]">
          <div className="flex flex-col items-start">
            <Tagline text="Error 404" />
            <HeroTitle title='Lost the <span class="text-primary">trail?</span>' className="mt-40 text-secondary" />
            <p className="text-description mt-30 max-w-[520px] text-[#5C5C5C]">
              The page you are looking for does not exist or may have been moved. Let&rsquo;s get you back to what we are building.
            </p>
            <div className="mt-50 flex flex-wrap gap-[10px]">
              <PrimaryButton label="Back to Home" link="/" variant="solid" />
              <PrimaryButton label={headerData.cta.label} link={headerData.cta.link} />
            </div>
          </div>

          <div
            aria-hidden
            className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[10px] bg-linear-[225.9deg] from-primary from-0% to-[#003563] to-100% lg:aspect-auto lg:h-full lg:max-h-[560px] lg:min-h-[420px]"
          >
            <Image src="/assets/icons/z.svg" alt="" width={410} height={339} className="absolute -right-[8%] -bottom-[12%] h-auto w-[78%] opacity-90" />
            <span className="relative text-[clamp(120px,120px+(100vw-390px)*140/1530,260px)] leading-none font-medium tracking-[-0.06em] text-white">
              404
            </span>
            <span className="absolute top-30 left-30 text-14 leading-none font-medium uppercase tracking-[0.08em] text-white/60">Page not found</span>
          </div>
        </div>
      </div>
    </section>
  );
}
