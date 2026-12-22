import Image from "next/image";
import Link from "next/link";
import SectionTitle from "../../common/SectionTitle";
import PrimaryButton from "../../common/PrimaryButton";
import type { AboutData } from "../types";

export default function About({ data }: { data: AboutData }) {
  return (
    <section className="section-spacing">
      <div className="container flex flex-col gap-60 lg:flex-row lg:justify-between">
        <div className="flex flex-col gap-40 lg:max-w-[680px] lg:flex-1">
          <SectionTitle title={data.title} className="text-secondary" />
          <p className="text-subtitle text-secondary">{data.subtitle}</p>
        </div>

        <div className="flex flex-col items-start lg:w-1/2 3xl:w-fit min-[1900px]:min-w-[700px] lg:mt-[clamp(8px,8px+(100vw-390px)*6/1530,14px)]">
          {/* CMS editor HTML */}
          <div
            className="text-description max-w-[55ch] text-[#5C5C5C]"
            dangerouslySetInnerHTML={{ __html: data.description }}
          />

          <ul className="mt-50 flex flex-wrap gap-x-80 gap-y-30 min-[1900px]:gap-x-[79px]">
            {data.sectors.map((sector) => {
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
                <li key={sector.label}>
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

          <PrimaryButton label={data.button.label} link={data.button.link} className="mt-50" />
        </div>
      </div>
    </section>
  );
}
