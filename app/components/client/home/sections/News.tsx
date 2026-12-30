"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { cn } from "@/lib/utils";
import Tagline from "../../common/Tagline";
import SectionTitle from "../../common/SectionTitle";
import PrimaryButton from "../../common/PrimaryButton";
import SliderButton from "../../common/SliderButton";
import type { NewsData, NewsItem } from "../types";

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
// one long ease-in-out for every part of the row: the closing and opening rows trade height in step
const ease = "duration-800 ease-[cubic-bezier(0.76,0,0.24,1)]";

/** 2026-09-12 → 12 SEP 2026 */
function formatDate(iso: string) {
  const [year, month, day] = iso.split("-");
  return `${day} ${MONTHS[Number(month) - 1]} ${year}`;
}

/** rows expand on hover from 1024px up: background, larger image, description (the Figma states; only the motion is
 *  styled: the tint sweeps in from the left and the description rises in once the row has opened) */
function Row({ item, active, onActivate, onHover, onLeave }: { item: NewsItem; active: boolean; onActivate: () => void; onHover: () => void; onLeave: () => void }) {
  return (
    <article
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onFocus={onActivate}
      className={cn(
        "relative flex flex-col gap-20 py-30 md:flex-row md:items-center md:gap-60 lg:py-[30px] lg:pr-[clamp(30px,30px+(100vw-1024px)*85.67/876,115.67px)]",
        "transition-[padding,gap]",
        ease,
        active ? "lg:gap-[60px] lg:pl-[30px] min-[1900px]:gap-[64px]" : "lg:gap-[100px]",
      )}
    >
      {/* gradients can't transition, so the tint is a layer that sweeps in from the left */}
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 hidden rounded-[5px] bg-[linear-gradient(90deg,rgb(0_136_255/0.7)_0%,rgb(0_136_255/0.2)_100%)] transition-[clip-path,opacity] lg:block",
          ease,
          // Figma layer opacity 20%
          active ? "opacity-20 [clip-path:inset(0_0_0_0_round_5px)]" : "opacity-0 [clip-path:inset(0_100%_0_0_round_5px)]",
        )}
      />

      <div
        className={cn(
          "relative aspect-[292/168] w-full shrink-0 overflow-hidden rounded-[5px] md:w-[30%] lg:aspect-auto",
          "transition-[width,height]",
          ease,
          active ? "lg:h-[min(15.99vw,307px)] lg:w-[min(28.49vw,547px)]" : "lg:h-[min(8.75vw,168px)] lg:w-[min(15.21vw,292px)]",
        )}
      >
        <Image src={item.image} alt="" fill sizes="(min-width: 1024px) 547px, (min-width: 768px) 30vw, 100vw" className="object-cover" />
      </div>

      <div className="relative flex flex-1 flex-col items-start gap-20 lg:flex-row lg:gap-30 lg:items-center lg:justify-between">
        <div className="max-w-[720px]">
          <p className="flex gap-[12px] text-14 leading-none font-medium uppercase text-[#7F858A]">
            <time dateTime={item.date}>[{formatDate(item.date)}]</time>
            <span aria-hidden>|</span>
            <span>{item.category}</span>
          </p>
          {/* 1024+: wraps at its open-row width in both states (row − padding − open image − gaps − button), so it never re-wraps mid-animation */}
          <h3
            className={cn(
              "text-32 leading-[1.3125] tracking-[-0.06em] text-secondary transition-[margin]",
              "lg:max-w-[min(655px,calc(100cqw-clamp(30px,30px+(100vw-1024px)*85.67/876,115.67px)-min(28.49vw,547px)-310px))]",
              ease,
              active ? "mt-[15px] lg:mt-50" : "mt-[15px] lg:mt-[30px]",
            )}
          >
            {item.title}
          </h3>
          {item.description && (
            <div className={cn("hidden transition-[grid-template-rows,opacity] lg:grid", ease, active ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
              <div className="overflow-hidden">
                <p
                  className={cn(
                    "text-description max-w-[655px] pt-20 text-[#7F858A] transition-[translate,opacity]",
                    ease,
                    // rises in once the row is opening; fades out quickly as it closes
                    active ? "translate-y-0 opacity-100 delay-250" : "translate-y-3 opacity-0 duration-300",
                  )}
                >
                  {item.description}
                </p>
              </div>
            </div>
          )}
        </div>
        <PrimaryButton label="Read More" srLabel={item.title} link={item.link} className="shrink-0" />
      </div>
    </article>
  );
}

export default function News({ data }: { data: NewsData }) {
  // the last hovered row stays expanded; the first starts expanded
  const [active, setActive] = useState(0);
  // hover intent: a row opens only once the pointer settles, so sweeping across the list doesn't open every row
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const hover = (i: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setActive(i), 120);
  };
  const leave = () => clearTimeout(timer.current);

  // slider (below 1280) and its arrows
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const updateEdges = (s: SwiperType) => setEdges({ start: s.isBeginning, end: s.isEnd });
  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <section className="section-bottom-spacing overflow-x-clip">
      <div className="container">
        {/* separator from the section above, spanning the content width */}
        <div className="section-top-spacing relative">
          <span aria-hidden data-rv="line" className="absolute inset-x-0 top-0 h-px bg-black/20" />
          <Tagline text={data.tagline} />
          <div className="mt-40 flex flex-wrap items-center justify-between gap-x-30 gap-y-20 lg:mt-60">
            <SectionTitle title={data.title} className="text-secondary" />
            {/* below 1280: arrows at the left end, All Updates at the right; from 1280 only the button, beside the title */}
            <div data-rv="up" className="flex w-full items-center justify-between gap-[10px] [--d:2] xl:w-auto">
              <div className="flex gap-[10px] xl:hidden">
                <SliderButton direction="prev" onClick={() => swiper?.slidePrev()} disabled={edges.start} />
                <SliderButton direction="next" onClick={() => swiper?.slideNext()} disabled={edges.end} />
              </div>
              <PrimaryButton label={data.button.label} link={data.button.link} />
            </div>
          </div>

          {/* below 1280: a swiper of cards */}
          <div data-rv-group className="mt-40 xl:hidden">
            <Swiper
              onSwiper={(s) => {
                setSwiper(s);
                updateEdges(s);
              }}
              onProgress={updateEdges}
              onResize={updateEdges}
              onBreakpoint={updateEdges}
              className="!overflow-visible"
              spaceBetween={12}
              slidesPerView={1.15}
              breakpoints={{
                640: { slidesPerView: 1.6, spaceBetween: 14 },
                768: { slidesPerView: 2.2, spaceBetween: 16 },
                1024: { slidesPerView: 2.6, spaceBetween: 18 },
              }}
            >
              {data.items.map((item, i) => (
                <SwiperSlide
                  key={item.title}
                  // widths before Swiper loads, matching its gaps
                  className="w-[calc((100%-1.8px)/1.15)] sm:w-[calc((100%-8.4px)/1.6)] md:w-[calc((100%-19.2px)/2.2)] lg:w-[calc((100%-28.8px)/2.6)]"
                >
                  <article data-rv-item="card" style={{ "--i": i } as CSSProperties} className="flex flex-col items-start">
                    <div className="relative aspect-[292/168] w-full overflow-hidden rounded-[5px]">
                      <Image src={item.image} alt="" fill sizes="(min-width: 1024px) 38vw, (min-width: 768px) 45vw, 85vw" className="object-cover" />
                    </div>
                    <p className="mt-20 flex gap-[12px] text-14 leading-none font-medium uppercase text-[#7F858A]">
                      <time dateTime={item.date}>[{formatDate(item.date)}]</time>
                      <span aria-hidden>|</span>
                      <span>{item.category}</span>
                    </p>
                    <h3 className="mt-[15px] text-32 leading-[1.3125] tracking-[-0.06em] text-secondary">{item.title}</h3>
                    <PrimaryButton label="Read More" srLabel={item.title} link={item.link} className="mt-20" />
                  </article>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* 1280+: rows that open on hover */}
          <div data-rv-group className="mt-50 hidden xl:block">
            {data.items.map((item, i) => (
              <div
                key={item.title}
                data-rv-item
                style={{ "--i": i } as CSSProperties}
                className={cn(
                  "@container border-t transition-colors",
                  ease,
                  // no divider on top of the list, or next to the expanded row
                  i === 0 || active === i || active === i - 1 ? "border-transparent" : "border-[#4C555C33]",
                )}
              >
                <Row item={item} active={active === i} onActivate={() => setActive(i)} onHover={() => hover(i)} onLeave={leave} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
