"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import Tagline from "../../common/Tagline";
import SectionTitle from "../../common/SectionTitle";
import type { SectorsData } from "../types";

const fade = "transition-opacity duration-700 ease-[cubic-bezier(0.45,0,0.55,1)]";

export default function Sectors({ data }: { data: SectorsData }) {
  const [active, setActive] = useState(0);

  return (
    <section className="section-spacing">
      <div className="container">
        <div className="flex flex-col lg:h-[clamp(640px,47.76vw,917px)] lg:flex-row">
          {/* left: intro + sector tabs */}
          <div className="relative flex flex-col overflow-hidden rounded-[10px] bg-linear-[225.9deg] from-primary from-0% to-[#003563] to-100% pl-80 pr-40 pt-140 text-white lg:w-[40.7%] lg:max-w-[699px] lg:shrink-0">
            <Tagline text={data.tagline} variant="white" />
            <SectionTitle title={data.title} className="mt-60" />

            <div role="tablist" aria-label={data.tagline} className="mt-50 grid w-fit grid-flow-col grid-rows-3 gap-x-[clamp(44px,44px+(100vw-390px)*44/1530,88px)] gap-y-[clamp(16px,16px+(100vw-390px)*9/1530,25px)]">
              {data.sectors.map((sector, i) => (
                <button
                  key={sector.name}
                  type="button"
                  role="tab"
                  id={`sector-tab-${i}`}
                  aria-selected={active === i}
                  aria-controls={`sector-panel-${i}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className={cn(
                    "flex w-fit cursor-pointer items-center gap-30 text-left text-subtitle-2 transition-colors duration-300",
                    active === i ? "text-white" : "text-white/50 hover:text-white",
                  )}
                >
                  {/* an invisible medium-weight copy reserves the active width, so the columns don't shift when the weight changes */}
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
                    className={cn("mt-[2px] size-[clamp(12px,12px+(100vw-390px)*5/1530,17px)] transition-opacity duration-300", active === i ? "opacity-100" : "opacity-0")}
                  />
                </button>
              ))}
            </div>

            {/* decorative brand mark: pinned to the panel's bottom-left from lg, below the content on smaller screens */}
            <Image
              src="/assets/icons/z.svg"
              alt=""
              width={410}
              height={339}
              aria-hidden
              className="mt-60 h-auto w-[clamp(220px,21.35vw,410px)] shrink-0 lg:absolute lg:bottom-0 lg:left-80 lg:mt-0"
            />
          </div>

          {/* right: sector image + details */}
          <div className="relative grid min-h-[600px] flex-1 items-end overflow-hidden rounded-[10px] bg-secondary text-white">
            {data.sectors.map((sector, i) => (
              <Image
                key={sector.image}
                src={sector.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                className={cn("object-cover", fade, active === i ? "opacity-100" : "opacity-0")}
              />
            ))}
            <div aria-hidden className="absolute inset-0 bg-linear-[197.13deg] from-black/20 from-[33.12%] to-black to-[78.23%]" />

            {/* panels share one grid cell so the height never jumps between sectors */}
            <div className="relative z-10 grid px-60 pb-110 pt-120">
              {data.sectors.map((sector, i) => (
                <div
                  key={sector.name}
                  role="tabpanel"
                  id={`sector-panel-${i}`}
                  aria-labelledby={`sector-tab-${i}`}
                  inert={active !== i}
                  className={cn("col-start-1 row-start-1 self-end", fade, active === i ? "opacity-100" : "opacity-0")}
                >
                  <h3 className="section-title">{sector.name}</h3>
                  <p className="text-subtitle-2 mt-40">{sector.subtitle}</p>
                  <p className="text-description mt-[15px] text-white/70">{sector.description}</p>
                  <div className="mt-20 border-t border-white/20 pt-20">
                    <p className="text-subtitle-2">Investment interests</p>
                    <ul className="mt-[15px] flex flex-wrap gap-[10px]">
                      {sector.interests.map((interest) => (
                        <li key={interest} className="rounded-full border border-white/20 bg-white/5 px-[15px] py-2 text-18 leading-[1.55555556] font-medium text-white/70">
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
    </section>
  );
}
