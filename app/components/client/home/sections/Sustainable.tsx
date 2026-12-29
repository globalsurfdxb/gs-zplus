"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { cn } from "@/lib/utils";
import Tagline from "../../common/Tagline";
import SectionTitle from "../../common/SectionTitle";
import type { SustainableData } from "../types";

/** seconds each pillar stays active */
const SLIDE_DURATION = 6;

export default function Sustainable({ data }: { data: SustainableData }) {
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);

  // the timer only runs while the pillar row itself is on screen (at least half of it)
  useEffect(() => {
    const el = pillarsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.5 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const next = () => setActive((i) => (i + 1) % data.pillars.length);

  // mobile swiper follows the active pillar (timer or tap)
  useEffect(() => {
    if (swiper && swiper.activeIndex !== active) swiper.slideTo(active);
  }, [swiper, active]);

  const renderPillar = (i: number) => {
    const pillar = data.pillars[i];
    return (
      <button
        type="button"
        onClick={() => setActive(i)}
        aria-pressed={i === active}
        className="relative flex w-full cursor-pointer items-center gap-30 border-t border-white/20 pt-30 text-left"
      >
        {/* white line fills over white/20 for SLIDE_DURATION, then the next pillar takes over */}
        {i === active && (
          <span
            key={active}
            aria-hidden
            onAnimationEnd={next}
            style={{ animationDuration: `${SLIDE_DURATION}s`, animationPlayState: inView ? "running" : "paused" }}
            className="absolute -top-px left-0 h-px w-full origin-left animate-progress bg-white motion-reduce:[animation-timing-function:steps(1,jump-start)]"
          />
        )}
        <Image
          src={pillar.icon}
          alt=""
          width={50}
          height={50}
          aria-hidden
          className="size-[clamp(38px,38px+(100vw-390px)*12/1530,50px)] shrink-0 object-contain object-left"
        />
        <span className="text-subtitle-2">{pillar.label}</span>
      </button>
    );
  };

  return (
    <section className="section-spacing relative overflow-hidden bg-black text-white">
      <div data-rv="media" className="absolute inset-0">
        {data.pillars.map((pillar, i) => (
          <Image
            key={pillar.image}
            src={pillar.image}
            alt=""
            fill
            sizes="100vw"
            className={cn(
              "object-cover transition-opacity duration-1000 ease-in-out",
              i === active ? "opacity-100" : "opacity-0",
            )}
          />
        ))}
      </div>
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(246.37deg,rgb(0_0_0/0)_34.78%,#000_100%),linear-gradient(180deg,rgb(0_0_0/0)_0%,rgb(0_0_0/0.6)_75.03%),linear-gradient(180deg,rgb(0_0_0/0)_0%,rgb(0_0_0/0.5)_100%)]"
      />

      <div className="container relative z-10">
        <Tagline text={data.tagline} variant="white" />

        <div className="mt-40 flex flex-col gap-40 lg:mt-60 lg:flex-row lg:justify-between lg:gap-50">
          <SectionTitle title={data.title} />
          <div className="flex flex-col gap-20 lg:w-1/2 3xl:w-[41%]">
            <p data-rv="up" className="text-subtitle [--d:1] max-2xl:[&_br]:hidden" dangerouslySetInnerHTML={{ __html: data.subtitle }} />
            <div
              data-rv="up"
              className="text-description text-white/70 [--d:2] max-2xl:[&_br]:hidden"
              dangerouslySetInnerHTML={{ __html: data.description }}
            />
          </div>
        </div>

        <div ref={pillarsRef} className="mt-140">
          {/* tablet and desktop: side by side */}
          <ul data-rv-group className="hidden gap-x-[80px] md:grid md:grid-cols-2 min-[1900px]:gap-x-[84px]">
            {data.pillars.map((pillar, i) => (
              <li key={pillar.label} data-rv-item style={{ "--i": i } as CSSProperties}>
                {renderPillar(i)}
              </li>
            ))}
          </ul>

          {/* mobile: swiper, kept in step with the active pillar */}
          <div data-rv-group className="md:hidden">
            <Swiper
              className="!overflow-visible"
              spaceBetween={16}
              slidesPerView={1.15}
              onSwiper={setSwiper}
              onSlideChange={(s) => setActive(s.activeIndex)}
            >
              {data.pillars.map((pillar, i) => (
                <SwiperSlide key={pillar.label} data-rv-item style={{ "--i": i } as CSSProperties}>
                  {renderPillar(i)}
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
}
