"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import { cn } from "@/lib/utils";
import { footerData as data } from "./footerData";
import { press } from "../animations/press";
import { liquidFill } from "../animations/liquid";

const ease = "duration-300 ease-[cubic-bezier(0.65,0,0.35,1)]";

export default function Footer() {
  const pathname = usePathname();
  const lenis = useLenis();

  const scrollToTop = () => (lenis ? lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: "smooth" }));

  return (
    <footer className="relative overflow-hidden bg-[#191C19] pt-140 text-white">
      <div className="container relative">
        {/* one grid, so the socials line up with the nav column, which sizes to its links */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto]">
          <Link href="/" aria-label="ZPlus Equity home" data-rv="up" className="w-fit lg:self-end">
            <Image
              src="/assets/logos/logo-footer.svg"
              alt="ZPlus Equity"
              width={301}
              height={77}
              className="h-auto w-[clamp(180px,180px+(100vw-390px)*121/1530,301px)]"
            />
          </Link>

          <ul data-rv-group className="mt-40 flex gap-[10px] lg:mt-0 lg:self-end">
            {data.socials.map((social, i) => (
              <li key={social.label} data-rv-item style={{ "--i": i } as CSSProperties}>
                <a
                  href={social.link}
                  {...(social.link !== "#" && { target: "_blank", rel: "noopener noreferrer" })}
                  aria-label={social.label}
                  {...press}
                  className={cn(liquidFill, "flex size-[clamp(36px,36px+(100vw-390px)*4/1530,40px)] items-center justify-center rounded-full bg-white/10 before:bg-primary")}
                >
                  <Image src={social.icon} alt="" width={20} height={20} aria-hidden className="size-[clamp(16px,16px+(100vw-390px)*4/1530,20px)]" />
                </a>
              </li>
            ))}
          </ul>

          <div aria-hidden data-rv="line" className="col-span-full mt-80 h-px bg-[#FFFFFF1A] lg:mt-[80px]" />

          <address data-rv-group className="flex flex-col gap-30 pt-80 text-20 not-italic lg:gap-[30px] lg:pt-[80px]">
            <p data-rv-item className="leading-[1.4]" dangerouslySetInnerHTML={{ __html: data.address }} />
            <a href={`tel:${data.phone.replace(/\s/g, "")}`} data-rv-item style={{ "--i": 1 } as CSSProperties} className="w-fit leading-[1.2] tracking-[-0.02em] text-[#ECEEEC] transition-colors hover:text-primary">
              {data.phone}
            </a>
            <a href={`mailto:${data.email}`} data-rv-item style={{ "--i": 2 } as CSSProperties} className="w-fit leading-[1.4] underline decoration-1 underline-offset-[0.2em] [text-decoration-skip-ink:none] transition-colors hover:text-primary">
              {data.email}
            </a>
          </address>

          <nav aria-label="Footer" className="mt-60 lg:mt-0 lg:pt-[80px] lg:pr-[80px] min-[1900px]:pr-[85px]">
            <ul data-rv-group className="grid w-fit grid-flow-col grid-cols-[auto_auto] grid-rows-4 gap-x-140 gap-y-[25px] text-24 leading-[1.2] tracking-[-0.02em]">
              {data.nav.map((item, i) => {
                const current = pathname === item.path;
                return (
                  <li key={item.label} data-rv-item style={{ "--i": i } as CSSProperties}>
                    <Link
                      href={item.link}
                      aria-current={current ? "page" : undefined}
                      className={cn("transition-colors hover:text-white", ease, current ? "text-white" : "text-white/50")}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* watermark logo from 1024px up, with the legal bar over it; below that a divider above the legal bar */}
        <div data-rv-group className="relative mt-80 lg:mt-[80px]">
          {/* SVG carries 20% opacity; 85% on top matches how Figma renders it (Chrome shows #0088FF slightly brighter) */}
          <Image src="/assets/logos/logo-watermark-footer.svg" alt="" width={1713} height={307} aria-hidden data-rv-item="rise" className="h-auto w-full opacity-85 max-lg:hidden" />

          <div data-rv-item style={{ "--i": 4 } as CSSProperties} className="relative z-10 flex flex-col gap-30 py-40 max-lg:border-t max-lg:border-[#FFFFFF1A] lg:absolute lg:inset-x-0 lg:bottom-[120px] min-[1900px]:bottom-[121px] lg:flex-row lg:items-end lg:justify-between lg:py-0">
            <div className="flex flex-wrap items-center gap-x-50 gap-y-20 lg:gap-x-[50px] text-[12px] leading-[1.3] font-medium text-white/40">
              {data.legal.map((item) => (
                <Link key={item.label} href={item.link} className="transition-colors hover:text-white">
                  {item.label}
                </Link>
              ))}
              <p>{data.copyright}</p>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              {...press}
              aria-label="Back to top"
              className={cn(
                liquidFill,
                "flex h-[38px] w-[50.67px] shrink-0 md:h-[44px] md:w-[58.67px] cursor-pointer items-center justify-center self-end rounded-full border border-white/50 transition-colors before:bg-primary hover:border-primary lg:self-auto",
                ease,
              )}
            >
              {/* 13.5 × 15.81 including its rounded stroke, per Figma */}
              <svg viewBox="0 0 13.5 15.81" fill="none" aria-hidden className="w-[13.5px]">
                <path d="M6.75 14.91V.9M.9 6.75L6.75.9l5.85 5.85" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* fades the lower watermark into the background */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[min(11.26vw,216.2px)] max-lg:hidden bg-[linear-gradient(180deg,rgb(25_28_25/0)_0%,#191C19_100%)]" />
    </footer>
  );
}
