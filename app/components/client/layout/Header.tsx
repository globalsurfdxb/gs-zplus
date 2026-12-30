"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import { cn } from "@/lib/utils";
import intro from "../home/sections/Intro.module.css";
import { press } from "../animations/press";
import PrimaryButton from "../common/PrimaryButton";
import { headerData as data } from "./headerData";
import { footerData } from "./footerData";

const ease = "ease-[cubic-bezier(0.76,0,0.24,1)]";

export default function Header() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastY = useRef(0);
  const lenis = useLenis();

  // hide on scroll down, show on scroll up; small moves are ignored so it never flickers
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - lastY.current;
        if (y < 80) setHidden(false);
        else if (delta > 4) setHidden(true);
        else if (delta < -4) setHidden(false);
        setScrolled(y > 0);
        lastY.current = y;
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  // page stays put behind the open menu; Escape closes it
  useEffect(() => {
    if (!menuOpen) return;
    // lenis covers wheel; overflow covers native touch scrolling
    lenis?.stop();
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen, lenis]);

  return (
    <>
      {/* dims the page behind the menu; tap to close */}
      <div
        aria-hidden
        onClick={closeMenu}
        className={cn(
          "fixed inset-0 z-40 bg-black/40 transition-opacity duration-500 xl:hidden",
          ease,
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />

      {/* sticky keeps the bar in the page flow above the hero; it slides up out of view while scrolling down */}
      <header
        className={cn(
          intro.header,
          "sticky top-0 z-50 bg-white will-change-transform transition-[translate,box-shadow] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]",
          scrolled && "shadow-[0_4px_20px_rgba(0,0,0,0.06)]",
          hidden && !menuOpen && "-translate-y-full shadow-none",
        )}
      >
        <div className="container relative flex h-(--header-h) items-center justify-between gap-20">
          <Link href="/" onClick={closeMenu} aria-label="ZPlus Equity home" className={cn(intro.drop, "shrink-0")}>
            <Image
              src="/assets/logos/header-logo.svg"
              alt="ZPlus Equity"
              width={205}
              height={53}
              loading="eager"
              className="h-auto w-[clamp(130px,130px+(100vw-390px)*75/1530,205px)] xl:w-[clamp(158px,158px+(100vw-1280px)*47/640,205px)]"
            />
          </Link>

          {/* between logo and button below 3xl; exact centre of the bar from 3xl up */}
          <nav aria-label="Main" className="hidden xl:block 3xl:absolute 3xl:inset-x-0 3xl:mx-auto 3xl:w-fit">
            <ul className="flex items-center gap-[clamp(10px,10px+(100vw-1280px)*18/160,28px)] min-[1900px]:gap-[30px]">
              {data.nav.map((item, i) => {
                const current = pathname === item.path;
                return (
                  <li key={item.label} className={intro.drop} style={{ "--i": i + 1 } as CSSProperties}>
                    <Link
                      href={item.link}
                      aria-current={current ? "page" : undefined}
                      className={cn(
                        "inline-block whitespace-nowrap text-16 leading-none uppercase transition-colors duration-300 hover:text-primary",
                        current ? "font-semibold text-primary underline" : "font-medium text-secondary",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className={cn(intro.drop, "flex items-center gap-[10px] [--i:8]")}>
            <PrimaryButton label={data.cta.label} link={data.cta.link} variant="solid" className="hidden xl:inline-flex" />

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              data-open={menuOpen}
              {...press}
              className="group/burger relative flex size-[38px] cursor-pointer items-center justify-center xl:hidden"
            >
              {/* opening: lines meet in the middle, then turn into an X; closing runs the other way */}
              {[-1, 1].map((dir) => (
                <span
                  key={dir}
                  style={{ "--dir": dir } as CSSProperties}
                  className={cn(
                    "absolute h-[1.5px] w-[18px] rounded-full bg-secondary",
                    "translate-y-[calc(var(--dir)*4px)] transition-[translate,rotate,background-color,width] duration-300",
                    ease,
                    "[transition-delay:250ms,0ms,0ms,0ms]",
                    "group-data-[open=true]/burger:translate-y-0 group-data-[open=true]/burger:rotate-[calc(var(--dir)*45deg)]",
                    "group-data-[open=true]/burger:[transition-delay:0ms,250ms,0ms,0ms]",
                    "last:w-[12px] last:translate-x-[3px] group-data-[open=true]/burger:last:w-[18px] group-data-[open=true]/burger:last:translate-x-0",
                    "first:bg-primary",
                  )}
                />
              ))}
            </button>
          </div>
        </div>

        {/* mobile menu: full-screen sheet that drops from under the bar */}
        <div className="pointer-events-none absolute inset-x-0 top-full xl:hidden">
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            data-open={menuOpen}
            className={cn(
              "group/menu invisible flex h-[calc(100svh-var(--header-h))] flex-col overflow-y-auto overscroll-contain border-t border-black/5 bg-white",
              "[clip-path:inset(0_0_100%_0)] transition-[clip-path,visibility] duration-700",
              ease,
              "data-[open=true]:pointer-events-auto data-[open=true]:visible data-[open=true]:[clip-path:inset(0)]",
            )}
          >
            <div className="container flex flex-1 flex-col pb-[16px]">
              <ul className="mb-30 pt-[clamp(10px,2vw,18px)]">
                {data.nav.map((item, i) => (
                  <li
                    key={item.label}
                    style={{ "--i": i } as CSSProperties}
                    className="relative after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-black/10 after:transition-transform after:duration-700 after:ease-[cubic-bezier(0.76,0,0.24,1)] group-data-[open=true]/menu:after:scale-x-100 group-data-[open=true]/menu:after:delay-[calc(200ms+var(--i)*45ms)] last:after:hidden"
                  >
                    <Link
                      href={item.link}
                      onClick={closeMenu}
                      tabIndex={menuOpen ? 0 : -1}
                      aria-current={pathname === item.path ? "page" : undefined}
                      className="group/item flex items-center justify-between gap-20 py-[clamp(12px,2.6vw,18px)]"
                    >
                      {/* label rises out of its own line */}
                      <span className="flex items-center gap-[12px] overflow-hidden">
                        <span
                          aria-hidden
                          className="block h-[0.9em] w-[2px] shrink-0 origin-bottom scale-y-0 bg-primary text-[clamp(17px,4.4vw,24px)] transition-[scale] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[open=true]/menu:scale-y-100 group-data-[open=true]/menu:duration-700 group-data-[open=true]/menu:delay-[calc(260ms+var(--i)*45ms)]"
                        />
                        <span
                          className={cn(
                            "block translate-y-full text-[clamp(17px,4.4vw,24px)] font-medium leading-[1.15] tracking-[-0.03em] transition-[translate,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/item:text-primary group-data-[open=true]/menu:translate-y-0 group-data-[open=true]/menu:duration-700 group-data-[open=true]/menu:delay-[calc(200ms+var(--i)*45ms),0ms]",
                            pathname === item.path ? "text-primary" : "text-secondary",
                          )}
                        >
                          {item.label}
                        </span>
                      </span>
                      <span className="flex size-[34px] shrink-0 scale-50 items-center justify-center rounded-full border border-black/10 opacity-0 transition-[scale,opacity,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/item:border-primary group-hover/item:bg-primary group-data-[open=true]/menu:scale-100 group-data-[open=true]/menu:opacity-100 group-data-[open=true]/menu:duration-600 group-data-[open=true]/menu:delay-[calc(300ms+var(--i)*45ms),calc(300ms+var(--i)*45ms),0ms,0ms]">
                        <Image
                          src="/assets/icons/arrow.svg"
                          alt=""
                          width={17}
                          height={17}
                          aria-hidden
                          className="size-[11px] brightness-0 transition-[rotate,filter] duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/item:rotate-45 group-hover/item:invert"
                        />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex translate-y-[16px] flex-wrap items-center justify-between gap-x-20 gap-y-[12px] rounded-[8px] bg-cream-background p-[clamp(14px,3.6vw,22px)] opacity-0 transition-[translate,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[open=true]/menu:translate-y-0 group-data-[open=true]/menu:opacity-100 group-data-[open=true]/menu:duration-700 group-data-[open=true]/menu:delay-[550ms]">
                <div className="grid gap-[2px] text-16 tracking-[-0.02em]">
                  <a href={`tel:${footerData.phone.replace(/\s/g, "")}`} tabIndex={menuOpen ? 0 : -1} className="font-medium text-secondary transition-colors duration-300 hover:text-primary">
                    {footerData.phone}
                  </a>
                  <a href={`mailto:${footerData.email}`} tabIndex={menuOpen ? 0 : -1} className="text-text-color/70 transition-colors duration-300 hover:text-primary">
                    {footerData.email}
                  </a>
                </div>
                <div onClick={closeMenu}>
                  <PrimaryButton label={data.cta.label} link={data.cta.link} variant="solid" />
                </div>
              </div>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
