"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import Tagline from "../../common/Tagline";
import SectionTitle from "../../common/SectionTitle";
import PrimaryButton from "../../common/PrimaryButton";
import type { NewsData, NewsItem } from "../types";

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
const ease = "duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]";

/** 2026-09-12 → 12 SEP 2026 */
function formatDate(iso: string) {
  const [year, month, day] = iso.split("-");
  return `${day} ${MONTHS[Number(month) - 1]} ${year}`;
}

/** rows expand on hover from 1024px up: background, larger image, description */
function Row({ item, active, onActivate }: { item: NewsItem; active: boolean; onActivate: () => void }) {
  return (
    <article
      onMouseEnter={onActivate}
      onFocus={onActivate}
      className={cn(
        "relative flex flex-col gap-30 py-30 md:flex-row md:items-center md:gap-60 lg:py-[30px] lg:pr-[clamp(30px,30px+(100vw-1024px)*85.67/876,115.67px)]",
        "transition-[padding,gap]",
        ease,
        active ? "lg:gap-[60px] lg:pl-[30px] min-[1900px]:gap-[64px]" : "lg:gap-[100px]",
      )}
    >
      {/* gradients can't transition, so the background fades in as a layer */}
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 hidden rounded-[5px] bg-[linear-gradient(90deg,rgb(0_136_255/0.7)_0%,rgb(0_136_255/0.2)_100%)] transition-opacity lg:block",
          ease,
          // Figma layer opacity 20%
          active ? "opacity-20" : "opacity-0",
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

      <div className="relative flex flex-1 flex-col items-start gap-30 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-[720px]">
          <p className="flex gap-[12px] text-14 leading-none font-medium uppercase text-[#7F858A]">
            <time dateTime={item.date}>[{formatDate(item.date)}]</time>
            <span aria-hidden>|</span>
            <span>{item.category}</span>
          </p>
          <h3 className={cn("text-32 leading-[1.3125] tracking-[-0.06em] text-secondary transition-[margin]", ease, active ? "mt-30 lg:mt-50" : "mt-30 lg:mt-[30px]")}>
            {item.title}
          </h3>
          {item.description && (
            <div className={cn("hidden transition-[grid-template-rows,opacity] lg:grid", ease, active ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
              <div className="overflow-hidden">
                <p className="text-description max-w-[655px] pt-20 text-[#7F858A]">{item.description}</p>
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

  return (
    <section className="section-bottom-spacing">
      <div className="container">
        {/* separator from the section above, spanning the content width */}
        <div className="section-top-spacing border-t border-black/20">
          <Tagline text={data.tagline} />
          <div className="mt-60 flex flex-wrap items-center justify-between gap-30">
            <SectionTitle title={data.title} className="text-secondary" />
            <PrimaryButton label={data.button.label} link={data.button.link} />
          </div>

          <div className="mt-50">
            {data.items.map((item, i) => (
              <div
                key={item.title}
                className={cn(
                  "border-t transition-colors",
                  ease,
                  // no divider on top of the list, or next to the expanded row
                  i === 0 || active === i || active === i - 1 ? "border-transparent" : "border-[#4C555C1A]",
                )}
              >
                <Row item={item} active={active === i} onActivate={() => setActive(i)} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
