import Image from "next/image";
import type { ElementType } from "react";
import { cn } from "@/lib/utils";

type Props = {
  text: string;
  /** white: for dark backgrounds */
  variant?: "primary" | "white";
  as?: ElementType;
  className?: string;
};

export default function Tagline({ text, variant = "primary", as: Tag = "p", className }: Props) {
  return (
    <Tag
      className={cn(
        "flex items-center gap-[clamp(12px,12px+(100vw-390px)*7.25/1530,19.25px)] text-20 leading-[1.2] font-medium uppercase",
        variant === "white" ? "text-white" : "text-secondary",
        className,
      )}
    >
      <Image
        src="/assets/icons/plus.svg"
        alt=""
        width={23}
        height={23}
        aria-hidden
        className={cn(
          "size-[clamp(16px,16px+(100vw-390px)*6.32/1530,22.32px)] shrink-0",
          variant === "white" && "brightness-0 invert",
        )}
      />
      <span>{text}</span>
    </Tag>
  );
}
