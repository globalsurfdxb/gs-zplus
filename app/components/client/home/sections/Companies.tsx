"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { cn } from "@/lib/utils";
import Tagline from "../../common/Tagline";
import SectionTitle from "../../common/SectionTitle";
import PrimaryButton from "../../common/PrimaryButton";
import SliderButton from "../../common/SliderButton";
import type { CompaniesData, Company } from "../types";

function Card({ company, index }: { company: Company; index: number }) {
  return (
    <article data-rv-item="card" style={{ "--i": index } as CSSProperties} className="group/card flex flex-col">
      <div className="relative aspect-[547/361] overflow-hidden rounded-[5px]">
        <Image
          src={company.image}
          alt=""
          fill
          sizes="(min-width: 1280px) 33vw, (min-width: 1024px) 40vw, (min-width: 768px) 45vw, 85vw"
          // slow zoom on card hover
          className="object-cover transition-[scale] duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover/card:scale-106"
        />
        <div className="absolute bottom-30 left-30 flex h-[clamp(48px,48px+(100vw-390px)*15/1530,63px)] w-[clamp(106px,106px+(100vw-390px)*33/1530,139px)] items-center justify-center rounded-[4px] bg-black/20 backdrop-blur-[10px]">
          <Image src={company.logo} alt={company.name} width={114} height={36} className="h-auto w-[clamp(87px,87px+(100vw-390px)*27/1530,114px)]" />
        </div>
      </div>

      <div className="rounded-[5px] bg-cream-background px-20 pt-20 pb-30 sm:px-30 sm:pt-30 sm:pb-40 3xl:px-[35px] 3xl:pt-[35px] 3xl:pb-[44px]">
        <p className="text-18 leading-none font-medium uppercase text-[#5C5C5C]">{company.category}</p>
        <h3 className="mt-20 text-32 sm:mt-30 leading-none tracking-[-0.06em] text-secondary">{company.name}</h3>
        <PrimaryButton label="Read More" srLabel={company.name} link={company.link} className="mt-30 sm:mt-40" />
      </div>
    </article>
  );
}

export default function Companies({ data }: { data: CompaniesData }) {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const updateEdges = (s: SwiperType) => setEdges({ start: s.isBeginning, end: s.isEnd });

  return (
    <section className="section-spacing overflow-hidden">
      <div className="container">
        <Tagline text={data.tagline} />
        <div className="mt-40 flex flex-col items-start gap-x-30 gap-y-20 md:flex-row md:items-end md:justify-between lg:mt-60">
          <SectionTitle title={data.title} className="text-secondary" />
          <div data-rv="up" className="flex gap-[10px] [--d:2]">
            <SliderButton direction="prev" onClick={() => swiper?.slidePrev()} disabled={edges.start} />
            <SliderButton direction="next" onClick={() => swiper?.slideNext()} disabled={edges.end} />
          </div>
        </div>

        <div data-rv-group className="mt-50">
          <Swiper
            // the next card peeks in below 1280; from 1280 the three cards end at the container edge
            className="!overflow-visible xl:!overflow-hidden"
            spaceBetween={16}
            slidesPerView={1.2}
            breakpoints={{
              640: { slidesPerView: 1.8 },
              768: { slidesPerView: 2.2, spaceBetween: 24 },
              1024: { slidesPerView: 2.5, spaceBetween: 40 },
              1280: { slidesPerView: 3, spaceBetween: 40 },
            }}
            onSwiper={(s) => {
              setSwiper(s);
              updateEdges(s);
            }}
            onProgress={updateEdges}
            onResize={updateEdges}
            onBreakpoint={updateEdges}
          >
            {data.companies.map((company, i) => (
              <SwiperSlide
                key={`${company.name}-${i}`}
                className={cn(
                  "w-[calc((100%-3.2px)/1.2)] sm:w-[calc((100%-12.8px)/1.8)] md:w-[calc((100%-28.8px)/2.2)] lg:w-[calc((100%-60px)/2.5)] xl:w-[calc((100%-80px)/3)]",
                  // every second card sits lower, offsetting both its top and bottom
                  i % 2 === 1 && "pt-[clamp(24px,24px+(100vw-390px)*26/1510,50px)] min-[1900px]:pt-[52px]",
                )}
              >
                <Card company={company} index={i} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
