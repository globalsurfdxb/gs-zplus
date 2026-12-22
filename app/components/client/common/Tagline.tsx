import Image from "next/image";
import type { ElementType } from "react";
import { cn } from "@/lib/utils";

type Props = {
  text: string;
  /** primary: blue plus, dark text on light backgrounds; white: on dark backgrounds / media */
  variant?: "primary" | "white";
  as?: ElementType;
  className?: string;
};

// "+ LABEL" eyebrow shown above titles
export default function Tagline({ text, variant = "primary", as: Tag = "p", className }: Props) {
  return (
    <Tag
      className={cn(
        "flex items-center gap-20 text-20 leading-[1.2] font-medium uppercase",
        variant === "white" ? "text-white" : "text-secondary",
        className,
      )}
    >
      <Image
        src="/assets/icons/plus.svg"
        alt=""
        width={22}
        height={22}
        aria-hidden
        // 16px on phones → 21.5px at 1900px+
        className={cn(
          "size-[clamp(16px,16px+(100vw-390px)*5.5/1510,21.5px)] shrink-0",
          variant === "white" && "brightness-0 invert",
        )}
      />
      <span>{text}</span>
    </Tag>
  );
}
