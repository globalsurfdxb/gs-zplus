"use client";

import { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { cn } from "@/lib/utils";
import Tagline from "../../common/Tagline";
import SectionTitle from "../../common/SectionTitle";
import PrimaryButton from "../../common/PrimaryButton";
import SliderButton from "../../common/SliderButton";
import type { CompaniesData, Company } from "../types";

function Card({ company }: { company: Company }) {
  return (
    <article className="flex flex-col">
      <div className="relative aspect-[547/361] overflow-hidden rounded-[5px]">
        <Image
          src={company.image}
          alt=""
          fill
          sizes="(min-width: 1280px) 33vw, (min-width: 1024px) 40vw, (min-width: 768px) 45vw, 85vw"
          className="object-cover"
        />
        <div className="absolute bottom-30 left-30 flex h-[clamp(48px,48px+(100vw-390px)*15/1530,63px)] w-[clamp(106px,106px+(100vw-390px)*33/1530,139px)] items-center justify-center rounded-[4px] bg-black/20 backdrop-blur-[10px]">
          <Image src={company.logo} alt={company.name} width={114} height={36} className="h-auto w-[clamp(87px,87px+(100vw-390px)*27/1530,114px)]" />
        </div>
      </div>

      <div className="rounded-[5px] bg-cream-background px-30 pt-30 pb-40 3xl:px-[35px] 3xl:pt-[35px] 3xl:pb-[44px]">
        <p className="text-18 leading-none font-medium uppercase text-[#5C5C5C]">{company.category}</p>
        <h3 className="mt-30 text-32 leading-none tracking-[-0.06em] text-secondary">{company.name}</h3>
        <PrimaryButton label="Read More" srLabel={company.name} link={company.link} className="mt-40" />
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
        <div className="mt-60 flex items-end justify-between gap-30">
          <SectionTitle title={data.title} className="text-secondary" />
          <div className="flex gap-[10px]">
            <SliderButton direction="prev" onClick={() => swiper?.slidePrev()} disabled={edges.start} />
            <SliderButton direction="next" onClick={() => swiper?.slideNext()} disabled={edges.end} />
          </div>
        </div>

        <Swiper
          className="mt-50 !overflow-visible"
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
          onSlideChange={updateEdges}
          onResize={updateEdges}
          onBreakpoint={updateEdges}
        >
          {data.companies.map((company, i) => (
            <SwiperSlide
              key={company.name}
              className={cn(
                "w-[calc((100%-3.2px)/1.2)] sm:w-[calc((100%-12.8px)/1.8)] md:w-[calc((100%-28.8px)/2.2)] lg:w-[calc((100%-60px)/2.5)] xl:w-[calc((100%-80px)/3)]",
                // every second card sits lower, offsetting both its top and bottom
                i % 2 === 1 && "pt-[50px] min-[1900px]:pt-[52px]",
              )}
            >
              <Card company={company} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
