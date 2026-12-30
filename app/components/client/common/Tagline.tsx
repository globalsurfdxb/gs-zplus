"use client";

import { cn } from "@/lib/utils";
import { useInView } from "../animations/useInView";

type Props = {
  text: string;
  /** white: for dark backgrounds */
  variant?: "primary" | "white";
  as?: "p" | "span" | "div" | "h2" | "h3";
  className?: string;
};

// reveal on scroll: the plus draws in, then a light beam wipes the text in (app/styles/reveal.css)
export default function Tagline({ text, variant = "primary", as: Tag = "p", className }: Props) {
  // typed so the ref fits whichever tag "as" picks
  const [ref, inView] = useInView<HTMLParagraphElement & HTMLDivElement & HTMLHeadingElement & HTMLSpanElement>();

  return (
    <Tag
      ref={ref}
      data-reveal="tagline"
      data-inview={inView || undefined}
      className={cn(
        "flex items-center gap-[clamp(12px,12px+(100vw-390px)*7.25/1530,19.25px)] text-20 leading-[1.2] font-medium uppercase",
        // tagline text is only ever white or #4C555C
        variant === "white" ? "text-white" : "text-[#4C555C]",
        className,
      )}
    >
      {/* inline so each stroke can be drawn; same geometry as plus.svg */}
      <svg
        aria-hidden
        viewBox="0 0 22.32 22.32"
        fill="none"
        className={cn("tagline-icon size-[clamp(16px,16px+(100vw-390px)*6.32/1530,22.32px)] shrink-0", variant === "white" ? "text-white" : "text-primary")}
      >
        <path d="M1.16 11.16H21.16" pathLength={1} strokeDasharray={1} stroke="currentColor" strokeWidth={2.32} strokeLinecap="round" />
        <path d="M11.16 1.16V21.16" pathLength={1} strokeDasharray={1} stroke="currentColor" strokeWidth={2.32} strokeLinecap="round" />
      </svg>
      <span className="relative">
        <span className="tagline-text block">{text}</span>
        {/* beam: soft trail ending in a bright edge */}
        <span
          aria-hidden
          className="tagline-beam pointer-events-none absolute inset-y-[-0.2em] left-0 w-full opacity-0 after:absolute after:inset-y-0 after:right-0 after:w-[3em] after:border-r-2 after:border-primary after:bg-linear-90 after:from-primary/0 after:to-primary/28 after:shadow-[4px_0_12px_-2px_rgb(0_136_255/0.7)] after:content-['']"
        />
      </span>
    </Tag>
  );
}
