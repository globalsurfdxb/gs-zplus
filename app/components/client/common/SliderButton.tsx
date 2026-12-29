"use client";

import { cn } from "@/lib/utils";
import { press } from "../animations/press";

type Props = {
  direction: "prev" | "next";
  onClick: () => void;
  disabled?: boolean;
  className?: string;
};

const ease = "duration-300 ease-[cubic-bezier(0.65,0,0.35,1)]";

/** circular outline arrow button for sliders */
export default function SliderButton({ direction, onClick, disabled, className }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      {...press}
      aria-label={direction === "prev" ? "Previous slide" : "Next slide"}
      className={cn(
        "flex size-[38px] md:size-[clamp(38px,38px+(100vw-768px)*22/1132,60px)] shrink-0 cursor-pointer items-center justify-center rounded-full border border-primary text-primary",
        "transition-colors hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary",
        // end of the slider: grey outline and arrow, no hover
        "disabled:cursor-default disabled:border-secondary/15 disabled:text-secondary/25 disabled:hover:bg-transparent disabled:hover:text-secondary/25",
        ease,
        className,
      )}
    >
      <svg
        viewBox="0 0 18 14"
        fill="none"
        aria-hidden
        className={cn("w-[clamp(14px,14px+(100vw-390px)*4/1510,18px)]", direction === "prev" && "rotate-180")}
      >
        <path d="M1 7h16M11 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
