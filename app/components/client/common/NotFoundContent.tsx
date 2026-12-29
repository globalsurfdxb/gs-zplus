import Image from "next/image";
import Link from "next/link";
import HeroTitle from "./HeroTitle";
import Tagline from "./Tagline";
import PrimaryButton from "./PrimaryButton";
import { headerData } from "../layout/headerData";

const links = headerData.nav.filter((item) => item.link !== "/" && item.link !== "/contact");

// same building blocks as the home hero: dark image, overlay stack, tagline, title, pill buttons
export default function NotFoundContent() {
  return (
    <section className="relative flex min-h-[calc(100svh-var(--header-h))] flex-1 flex-col overflow-hidden bg-secondary text-white">
      <Image src="/assets/images/home/hero/hero-poster.webp" alt="" fill preload fetchPriority="high" sizes="100vw" className="object-cover" />
      <div aria-hidden className="absolute inset-0 bg-linear-180/srgb from-black/80 from-0% to-black/60 to-[80.54%]" />
      <div aria-hidden className="absolute inset-0 bg-linear-180/srgb from-black/0 from-[47.23%] to-black/80 to-100%" />
      <div aria-hidden className="absolute inset-0 bg-linear-180/srgb from-primary/0 from-[52.51%] to-primary/20 to-100%" />

      <div className="container relative z-10 flex flex-1 flex-col items-center justify-center pt-100 text-center">
        <div className="relative flex flex-col items-center">
          {/* large outlined numeral sits behind the copy without taking up height */}
          <span
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none text-[clamp(180px,180px+(100vw-390px)*240/1530,420px)] leading-none font-medium tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_rgb(255_255_255/0.18)]"
          >
            404
          </span>
          <Tagline text="Page Not Found" variant="white" className="relative" />
          <HeroTitle title='This page has <span class="text-primary">moved on.</span>' className="relative mt-40 max-w-[14ch]" />
        </div>
        <p className="text-description mt-30 max-w-[560px] text-white/70">
          The page you are looking for does not exist or may have been moved. Let&rsquo;s get you back on track.
        </p>

        <div className="mt-50 flex flex-wrap justify-center gap-[10px]">
          <PrimaryButton label="Back to Home" link="/" variant="solid" />
          <PrimaryButton label={headerData.cta.label} link={headerData.cta.link} variant="secondary" />
        </div>
      </div>

      {/* quick routes back into the site */}
      <nav aria-label="Helpful links" className="container relative z-10 pt-80 pb-60 lg:pt-[100px] lg:pb-[80px]">
        <ul className="grid gap-x-40 gap-y-20 sm:grid-cols-2 lg:grid-cols-5 lg:gap-x-[40px] min-[1900px]:gap-x-[60px]">
          {links.map((item) => (
            <li key={item.label}>
              <Link
                href={item.link}
                className="group relative flex items-center justify-between gap-20 border-t border-white/20 pt-30 text-subtitle-2 text-white/70 transition-colors duration-300 hover:text-white"
              >
                {/* white line fills over white/20 on hover */}
                <span
                  aria-hidden
                  className="absolute -top-px left-0 h-px w-full origin-left scale-x-0 bg-white transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
                />
                <span>{item.label}</span>
                <Image
                  src="/assets/icons/arrow.svg"
                  alt=""
                  width={17}
                  height={17}
                  aria-hidden
                  className="size-[clamp(12px,12px+(100vw-390px)*5/1530,17px)] opacity-50 transition-[opacity,rotate] duration-300 group-hover:rotate-45 group-hover:opacity-100"
                />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
