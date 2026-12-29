"use client";

import { useEffect, useRef, useState, type CSSProperties, type TouchEvent } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import s from "./Sectors.module.css";
import Tagline from "../../common/Tagline";
import SectionTitle from "../../common/SectionTitle";
import type { SectorsData } from "../types";

export default function Sectors({ data }: { data: SectorsData }) {
  // prev: the photo being pushed out while the new one comes in
  const [[active, prev], setPair] = useState<[number, number]>([0, -1]);
  const setActive = (i: number) => setPair(([a, p]) => (i === a ? [a, p] : [i, a]));
  const tabsRef = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const count = data.sectors.length;

  // below 1280 the tabs are a scrolling chip row: keep the active chip centred
  useEffect(() => {
    const list = tabsRef.current;
    const chip = list?.children[active] as HTMLElement | undefined;
    if (!list || !chip || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({ left: chip.offsetLeft - (list.clientWidth - chip.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  // swipe the panel to change sector (touch screens)
  const onTouchStart = (e: TouchEvent) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY });
  const onTouchEnd = (e: TouchEvent) => {
    if (!touch.current) return;
    const dx = e.changedTouches[0].clientX - touch.current.x;
    const dy = e.changedTouches[0].clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy)) return;
    setActive((active + (dx < 0 ? 1 : -1) + count) % count);
  };

  return (
    <section className="overflow-x-clip xl:section-spacing">
      {/* below 1280: one full-width card (title, chip row, panel right under it), content on the page grid;
          from 1280: two panels side by side that settle into the container on scroll, still 917px at 1920 */}
      <div className="container max-xl:max-w-none! max-xl:px-0!">
        <div
          data-rv="fit"
          className="flex flex-col overflow-hidden bg-linear-[225.9deg] from-primary to-[#003563] [view-timeline-name:--rv-fit] [--rv-fit:1.12] xl:h-[clamp(665px,47.76vw+25px,917px)] xl:flex-row xl:overflow-visible xl:bg-none"
        >
          <div className="relative flex flex-col pt-(--section-space) text-white xl:w-[40.7%] xl:max-w-[699px] xl:shrink-0 xl:overflow-hidden xl:rounded-[10px] xl:bg-linear-[225.9deg] xl:from-primary xl:to-[#003563] xl:pt-140 xl:pr-40 xl:pl-80">
            <div className="container xl:contents">
              <Tagline text={data.tagline} variant="white" />
              <SectionTitle title={data.title} className="mt-40 lg:mt-60" />

              <div
                ref={tabsRef}
                role="tablist"
                aria-label={data.tagline}
                data-rv-group
                className={cn(
                  "relative -mx-[16px] mt-40 flex snap-x gap-[10px] overflow-x-auto px-[16px] [scrollbar-width:none]",
                  "xl:mx-0 xl:mt-50 xl:grid xl:w-fit xl:grid-flow-col xl:grid-rows-3 xl:gap-x-[clamp(44px,44px+(100vw-390px)*44/1530,88px)] xl:gap-y-[clamp(16px,16px+(100vw-390px)*9/1530,25px)] xl:overflow-visible xl:px-0",
                )}
              >
                {data.sectors.map((sector, i) => (
                  <button
                    key={sector.name}
                    type="button"
                    role="tab"
                    id={`sector-tab-${i}`}
                    aria-selected={active === i}
                    aria-controls={`sector-panel-${i}`}
                    data-rv-item
                    style={{ "--i": i } as CSSProperties}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className={cn(
                      // chip below 1280, plain text link from 1280
                      "flex w-fit shrink-0 cursor-pointer snap-center items-center whitespace-nowrap rounded-full border px-[16px] py-[8px] text-16 leading-[1.2] transition-colors duration-300",
                      "xl:gap-30 xl:whitespace-normal xl:rounded-none xl:border-0 xl:bg-transparent xl:p-0 xl:text-left xl:text-subtitle-2",
                      active === i ? "border-white bg-white text-primary xl:text-white" : "border-white/25 text-white/80 hover:text-white xl:text-white/50",
                    )}
                  >
                    {/* hidden medium copy keeps the width fixed */}
                    <span className="grid">
                      <span className={cn("col-start-1 row-start-1", active === i && "font-medium")}>{sector.name}</span>
                      <span aria-hidden className="invisible col-start-1 row-start-1 font-medium">
                        {sector.name}
                      </span>
                    </span>
                    <Image
                      src="/assets/icons/arrow.svg"
                      alt=""
                      width={17}
                      height={17}
                      aria-hidden
                      className={cn("mt-[2px] hidden size-[clamp(12px,12px+(100vw-390px)*5/1530,17px)] transition-opacity duration-300 xl:block", active === i ? "opacity-100" : "opacity-0")}
                    />
                  </button>
                ))}
            </div>

            <Image
              src="/assets/icons/z.svg"
              alt=""
              width={410}
              height={339}
              aria-hidden
              data-rv="up"
              style={{ "--d": 3 } as CSSProperties}
              className="absolute bottom-0 left-80 hidden h-auto w-[clamp(220px,21.35vw,410px)] xl:block"
            />
            </div>
          </div>

          <div className="xl:contents">
            <div
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
              className="relative mt-30 grid items-end overflow-hidden bg-secondary text-white xl:m-0 xl:min-h-[600px] xl:flex-1 xl:rounded-[10px]"
            >
              <div data-rv="media" className="absolute inset-0 isolate">
                {data.sectors.map((sector, i) => (
                  <Image
                    key={sector.image}
                    src={sector.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 60vw, 100vw"
                    data-state={active === i ? "active" : prev === i ? "prev" : undefined}
                    className={cn(s.img, "object-cover")}
                  />
                ))}
              </div>
              <div aria-hidden className="absolute inset-0 bg-linear-[197.13deg] from-black/45 from-[0%] to-black to-[60%] xl:from-black/20 xl:from-[33.12%] xl:to-[78.23%]" />

              {/* below 1280: a thin blue light line separates the panel from the dark section after it */}
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-0 z-10 h-px bg-linear-90 from-primary/0 via-primary to-primary/0 shadow-[0_0_12px_1px_rgb(0_136_255/0.55)] xl:hidden"
              />

              {/* stacked so the height stays fixed; below 1280 the text sits on the page grid */}
              <div className="container relative z-10 grid pt-60 pb-(--section-space) xl:max-w-none! xl:px-60! xl:pt-120 xl:pb-110">
                {data.sectors.map((sector, i) => (
                  <div
                    key={sector.name}
                    role="tabpanel"
                    id={`sector-panel-${i}`}
                    aria-labelledby={`sector-tab-${i}`}
                    inert={active !== i}
                    data-active={active === i}
                    className={cn(s.panel, "col-start-1 row-start-1 self-end")}
                  >
                    <h3 className={cn(s.item, "section-title [--s:0]")}>{sector.name}</h3>
                    <p className={cn(s.item, "text-subtitle-2 mt-40 [--s:1]")}>{sector.subtitle}</p>
                    <p className={cn(s.item, "text-description mt-[15px] text-white/70 [--s:2]")}>{sector.description}</p>
                    <div className={cn(s.item, "mt-20 border-t border-white/20 pt-20 [--s:3]")}>
                      <p className="text-subtitle-2">Investment interests</p>
                      <ul className="mt-[15px] flex flex-wrap gap-[6px] sm:gap-[8px] xl:gap-[10px]">
                        {sector.interests.map((interest, j) => (
                          <li
                            key={interest}
                            style={{ "--c": j } as CSSProperties}
                            className={cn(
                              s.chip,
                              "rounded-full border border-white/20 bg-white/5 px-[10px] py-[4px] text-[13px] leading-[1.5] font-medium text-white/70 sm:px-[12px] sm:py-[5px] sm:text-14 xl:px-[15px] xl:py-2 xl:text-18 xl:leading-[1.55555556]",
                            )}
                          >
                            {interest}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
