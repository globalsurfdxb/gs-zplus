import Image from "next/image";
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import s from "./Intro.module.css";

// window corners: direction from the centre
const corners = [
  [-1, -1],
  [1, -1],
  [1, 1],
  [-1, 1],
];

// anchored to the window centre (--win-cy, set in Intro.module.css)
const atCentre = "absolute left-1/2 top-(--win-cy)";
const word = "absolute overflow-hidden whitespace-nowrap py-[0.12em] text-[clamp(24px,24px+(100vw-390px)*32/1530,56px)] leading-[1.1] tracking-[-0.06em] text-secondary";

type Props = {
  /** words either side of the window, e.g. the hero sentence split in two */
  words: [string, string];
};

// home intro, layered over the hero; shown only while <html data-intro="play">
export default function Intro({ words }: Props) {
  return (
    <div aria-hidden className={cn(s.root, "pointer-events-none absolute inset-0 z-5 hidden")}>
      {/* its animationend marks the end of the intro (lib/intro.ts) */}
      <span data-intro-clock className={cn(s.clock, "absolute")} />

      {/* a spark with a dome of light splits in two and draws the line the window opens from */}
      <span className={cn(s.dome, atCentre, "h-[calc(var(--win-w)*0.5)] w-[calc(var(--win-w)*1.5)] origin-bottom -translate-x-1/2 -translate-y-full bg-[radial-gradient(50%_100%_at_50%_100%,rgb(0_136_255/0.18)_0%,rgb(0_136_255/0.07)_45%,transparent_100%)]")} />
      <span className={cn(s.line, atCentre, "-ml-[calc(var(--win-w)/2)] -mt-px h-[2px] w-(--win-w) rounded-[2px] bg-linear-90 from-primary via-[#7cc4ff] to-primary shadow-[0_0_6px_rgb(0_136_255/0.5),0_0_14px_rgb(0_136_255/0.2)]")} />
      {[-1, 1].map((dir) => (
        <span
          key={dir}
          style={{ "--dir": dir } as CSSProperties}
          className={cn(s.spark, atCentre, "-ml-[2.5px] -mt-[2.5px] size-[5px] rounded-full bg-white shadow-[0_0_0_1.5px_rgb(0_136_255/0.45),0_0_8px_2px_rgb(0_136_255/0.55),0_0_20px_5px_rgb(0_136_255/0.2)]")}
        />
      ))}

      {/* white logo on the blue window, then gives way to the footage */}
      <div className={cn(s.logo, atCentre, "w-[calc(var(--win-w)*0.56)] -translate-1/2")}>
        <Image src="/assets/logos/logo-white.svg" alt="" width={205} height={53} loading="eager" className="h-auto w-full" />
      </div>

      {corners.map(([dx, dy], i) => (
        <svg
          key={i}
          viewBox="0 0 22.32 22.32"
          fill="none"
          style={{ "--dx": dx, "--dy": dy, "--i": i } as CSSProperties}
          className={cn(s.corner, "absolute left-[calc(50%+var(--dx)*(var(--win-w)/2+18px))] top-[calc(var(--win-cy)+var(--dy)*(var(--win-h)/2+18px))] -ml-[7px] -mt-[7px] size-[14px] text-primary")}
        >
          <path d="M1.16 11.16H21.16M11.16 1.16V21.16" stroke="currentColor" strokeWidth={2.32} strokeLinecap="round" />
        </svg>
      ))}

      {/* the hero sentence either side of the window (above and below it on small screens); --ex/--ey: exit direction */}
      <span
        className={cn(
          s.word,
          word,
          "bottom-[calc(100%-var(--win-cy)+var(--win-h)/2+var(--win-gap))] left-1/2 -translate-x-1/2 [--ex:0] [--ey:-1]",
          "lg:bottom-auto lg:left-auto lg:right-[calc(50%+var(--win-w)/2+var(--win-gap))] lg:top-(--win-cy) lg:translate-x-0 lg:-translate-y-1/2 lg:[--ex:-1] lg:[--ey:0]",
        )}
      >
        <span className={cn(s.wordInner, "block")}>{words[0]}</span>
      </span>
      <span
        className={cn(
          s.word,
          word,
          "left-1/2 top-[calc(var(--win-cy)+var(--win-h)/2+var(--win-gap))] -translate-x-1/2 [--ex:0] [--ey:1]",
          "lg:left-[calc(50%+var(--win-w)/2+var(--win-gap))] lg:top-(--win-cy) lg:translate-x-0 lg:-translate-y-1/2 lg:[--ex:1] lg:[--ey:0]",
        )}
      >
        <span className={cn(s.wordInner, "block [--delay:770ms]")}>{words[1]}</span>
      </span>
    </div>
  );
}
