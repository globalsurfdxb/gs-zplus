"use client";

import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { press } from "../animations/press";

export type ButtonData = { label: string; link: string };

type Variant = "primary" | "secondary" | "solid";

type Props = {
  label: string;
  link?: string;
  /** extra context for screen readers and crawlers, e.g. the article title */
  srLabel?: string;
  /** primary: light bg · secondary: dark bg · solid: filled */
  variant?: Variant;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
};

const ease = "duration-350 ease-[cubic-bezier(0.65,0,0.35,1)]";

const variants: Record<Variant, { button: string; icon: string }> = {
  primary: {
    button: "border-primary/50 text-secondary before:bg-primary hover:border-primary hover:text-white focus-visible:outline-primary",
    icon: "group-hover/btn:brightness-0 group-hover/btn:invert",
  },
  secondary: {
    button: "border-white text-white before:bg-white hover:text-secondary focus-visible:outline-white",
    icon: "brightness-0 invert group-hover/btn:brightness-100 group-hover/btn:invert-0",
  },
  // hover: the primary (outline) look blooms over the fill
  solid: {
    button: "border-primary bg-primary text-white before:bg-white hover:border-primary/50 hover:text-secondary focus-visible:outline-primary",
    icon: "brightness-0 invert group-hover/btn:brightness-100 group-hover/btn:invert-0",
  },
};

export default function PrimaryButton({ label, srLabel, link, variant = "primary", onClick, type = "button", className }: Props) {
  const v = variants[variant];
  const classes = cn(
    "group/btn relative isolate inline-flex h-[clamp(44px,44px+(100vw-390px)*16/1510,60px)] w-fit items-center gap-20 overflow-hidden rounded-full border px-30",
    "text-14 leading-[1.21428571] font-medium uppercase whitespace-nowrap",
    "transition-colors focus-visible:outline-2 focus-visible:outline-offset-4",
    // hover fill rises from the bottom with a curved surface, like liquid, and drains back down
    "before:absolute before:inset-0 before:-z-1 before:transition-[clip-path] before:duration-450 before:ease-[cubic-bezier(0.65,0,0.35,1)] before:content-['']",
    "before:[clip-path:ellipse(75%_0%_at_50%_100%)] hover:before:[clip-path:ellipse(75%_160%_at_50%_100%)] focus-visible:before:[clip-path:ellipse(75%_160%_at_50%_100%)]",
    ease,
    v.button,
    className,
  );

  const content = (
    <>
      <span>
        {label}
        {srLabel && <span className="sr-only">: {srLabel}</span>}
      </span>
      <Image
        src="/assets/icons/arrow-primary-icon.svg"
        alt=""
        width={12}
        height={12}
        aria-hidden
        className={cn(
          "size-[10px] shrink-0 transition-[filter,rotate] duration-400 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover/btn:rotate-45 3xl:size-[12px]",
          v.icon,
        )}
      />
    </>
  );

  if (link) {
    return (
      <Link href={link} {...press} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} {...press} className={cn(classes, "cursor-pointer")}>
      {content}
    </button>
  );
}
