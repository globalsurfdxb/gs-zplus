import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import SectionTitle from "../../common/SectionTitle";
import PrimaryButton from "../../common/PrimaryButton";
import type { AboutData } from "../types";

export default function About({ data }: { data: AboutData }) {
  return (
    <section className="section-spacing">
      <div className="container flex flex-col gap-20 lg:flex-row lg:justify-between lg:gap-60">
        {/* fixed share instead of flex-1, so laptops keep a clear gap to the right column (1920 still hits the 680px cap) */}
        <div className="flex flex-col gap-40 lg:w-[42%] lg:max-w-[680px] lg:shrink-0">
          <SectionTitle title={data.title} className="text-secondary" />
          <p data-rv="up" className="text-subtitle text-secondary [--d:1]">{data.subtitle}</p>
        </div>

        <div className="flex flex-col items-start lg:w-1/2 3xl:w-fit min-[1900px]:min-w-[700px] lg:mt-[clamp(8px,8px+(100vw-390px)*6/1530,14px)]">
          <div
            data-rv="up"
            className="text-description max-w-[55ch] text-[#5C5C5C] [--d:1] max-2xl:[&_br]:hidden"
            dangerouslySetInnerHTML={{ __html: data.description }}
          />

          <ul data-rv-group className="mt-50 flex flex-wrap gap-x-80 gap-y-30 min-[1900px]:gap-x-[79px]">
            {data.sectors.map((sector, i) => {
              const content = (
                <>
                  <Image src={sector.icon} alt="" width={30} height={30} aria-hidden className="size-[clamp(24px,24px+(100vw-390px)*6/1510,30px)]" />
                  <span className="w-fit whitespace-nowrap text-subtitle-2 text-black">
                    {sector.label}
                  </span>
                </>
              );
              const classes = "relative flex flex-col gap-20 pl-[15px] before:absolute before:bottom-0 before:left-0 before:h-full before:max-h-[74px] before:w-px before:bg-black/10";
              return (
                <li key={sector.label} data-rv-item style={{ "--i": i } as CSSProperties}>
                  {sector.link ? (
                    <Link href={sector.link} className={classes}>
                      {content}
                    </Link>
                  ) : (
                    <div className={classes}>{content}</div>
                  )}
                </li>
              );
            })}
          </ul>

          <div data-rv="up" className="mt-50 [--d:2]">
            <PrimaryButton label={data.button.label} link={data.button.link} />
          </div>
        </div>
      </div>
    </section>
  );
}
