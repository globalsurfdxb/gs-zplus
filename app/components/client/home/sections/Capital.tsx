"use client";

import { useState, useSyncExternalStore, type CSSProperties } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { cn } from "@/lib/utils";
import Tagline from "../../common/Tagline";
import SectionTitle from "../../common/SectionTitle";
import SliderButton from "../../common/SliderButton";
import type { CapitalCard, CapitalData } from "../types";

const ease = "duration-700 ease-[cubic-bezier(0.76,0,0.24,1)]";

function Card({ card, index, active, onActivate }: { card: CapitalCard; index: number; active: boolean; onActivate: () => void }) {
  return (
    <div
      onMouseEnter={onActivate}
      onClick={onActivate}
      data-rv-item="card"
      style={{ "--i": index } as CSSProperties}
      // the body sizes to its text and the image takes what's left; taller where cards are narrow (1024–1600) so the text fits
      className="@container-[size] flex aspect-[408/504] select-none flex-col lg:aspect-[408/630] 2xl:aspect-[408/560] 3xl:aspect-[408/504]"
    >
      <div className="relative min-h-[110px] flex-1 overflow-hidden rounded-[5px]">
        {/* fixed-height photo: the box crops it as the card opens, so it never rescales mid-animation */}
        <div className="absolute inset-x-0 top-0 h-[max(100%,65cqh)]">
          <Image src={card.image} alt="" fill sizes="(min-width: 1280px) 25vw, (min-width: 768px) 45vw, 85vw" className="object-cover object-top" />
        </div>
        <div aria-hidden className="absolute inset-0 bg-linear-180/srgb from-black/0 from-50% to-black/50 to-100%" />
      </div>

      <div className={cn("flex shrink-0 flex-col rounded-[5px] border p-30 transition-colors", ease, active ? "border-transparent bg-primary text-white" : "border-secondary/2 bg-cream-background text-secondary")}>
        <span
          className={cn(
            "flex size-[clamp(40px,40px+(100vw-390px)*10/1530,50px)] shrink-0 items-center justify-center rounded-[4px] border transition-colors",
            ease,
            active ? "border-white/10 bg-white/20" : "border-primary/10 bg-primary/5",
          )}
        >
          <Image
            src={card.icon}
            alt=""
            width={32}
            height={32}
            aria-hidden
            className={cn("size-[clamp(24px,24px+(100vw-390px)*8/1530,32px)]", active && "brightness-0 invert")}
          />
        </span>

        <h3 className={cn("text-subtitle-2 transition-[margin]", ease, active ? "mt-[clamp(18px,18px+(100vw-390px)*7/1530,25px)]" : "mt-20")}>{card.title}</h3>

        <div className={cn("grid transition-[grid-template-rows,opacity]", ease, active ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100")}>
          <div className="overflow-hidden">
            <p className="pt-[10px] text-14 leading-[1.2] text-[#5C5C5C]">{card.subtitle}</p>
          </div>
        </div>
        <div className={cn("grid transition-[grid-template-rows,opacity]", ease, active ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
          <div className="overflow-hidden">
            <p className="pt-[10px] text-18 leading-[1.6] text-white/70">
              {card.subtitle} {card.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

const PHONE = "(max-width: 767px)";
const isPhone = () => window.matchMedia(PHONE).matches;
function onPhoneChange(callback: () => void) {
  const query = window.matchMedia(PHONE);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

export default function Capital({ data }: { data: CapitalData }) {
  // until a card is picked: the 2nd is open, or the 1st below 768, where only the first card is fully in view
  const phone = useSyncExternalStore(onPhoneChange, isPhone, () => false);
  const [picked, setActive] = useState<number | null>(null);
  const active = picked ?? (phone ? 0 : 1);

  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const updateEdges = (s: SwiperType) => setEdges({ start: s.isBeginning, end: s.isEnd });

  return (
    <section className="section-spacing overflow-hidden">
      <div className="container">
        <Tagline text={data.tagline} />
        {/* arrows under the title on phones, beside it from 768; all four cards fit from 1280, so none there */}
        <div className="mt-40 flex flex-col items-start gap-x-30 gap-y-20 md:flex-row md:items-end md:justify-between lg:mt-60">
          <SectionTitle title={data.title} className="text-secondary" />
          <div data-rv="up" className="flex gap-[10px] [--d:2] xl:hidden">
            <SliderButton direction="prev" onClick={() => swiper?.slidePrev()} disabled={edges.start} />
            <SliderButton direction="next" onClick={() => swiper?.slideNext()} disabled={edges.end} />
          </div>
        </div>

        <div data-rv-group className="mt-50">
          <Swiper
            onSwiper={(s) => {
              setSwiper(s);
              updateEdges(s);
            }}
            onSlideChange={updateEdges}
            onResize={updateEdges}
            onBreakpoint={updateEdges}
            className="!overflow-visible"
            spaceBetween={12}
            slidesPerView={1.2}
            breakpoints={{
              640: { slidesPerView: 1.8, spaceBetween: 14 },
              768: { slidesPerView: 2.2, spaceBetween: 16 },
              1024: { slidesPerView: 3.2, spaceBetween: 18 },
              1280: { slidesPerView: 4, spaceBetween: 20 },
              1440: { slidesPerView: 4, spaceBetween: 24 },
              1601: { slidesPerView: 4, spaceBetween: 26 },
              1900: { slidesPerView: 4, spaceBetween: 29 },
            }}
          >
            {data.cards.map((card, i) => (
              <SwiperSlide
                key={card.title}
                className={cn(
                  // widths before Swiper loads, matching its gaps: (100% - gap × (slides − 1)) / slides
                  "w-[calc((100%-2.4px)/1.2)] sm:w-[calc((100%-11.2px)/1.8)] md:w-[calc((100%-19.2px)/2.2)] lg:w-[calc((100%-39.6px)/3.2)]",
                  "xl:w-[calc((100%-60px)/4)] 2xl:w-[calc((100%-72px)/4)] 3xl:w-[calc((100%-78px)/4)] min-[1900px]:w-[calc((100%-87px)/4)]",
                  i % 2 === 1 && "pt-[clamp(18px,18px+(100vw-390px)*19/1530,37px)]",
                )}
              >
                <Card card={card} index={i} active={active === i} onActivate={() => setActive(i)} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
