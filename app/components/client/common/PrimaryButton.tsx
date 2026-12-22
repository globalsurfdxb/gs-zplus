import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

export type ButtonData = { label: string; link: string };

type Variant = "primary" | "secondary" | "solid";

type Props = {
  label: string;
  link?: string;
  /**
   * primary: primary/50 outline on light backgrounds
   * secondary: white outline on dark backgrounds / media
   * solid: filled primary, e.g. the header CTA
   */
  variant?: Variant;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
};

const ease = "duration-300 ease-[cubic-bezier(0.65,0,0.35,1)]";

const variants: Record<Variant, { button: string; icon: string }> = {
  primary: {
    button: "border-primary/50 text-secondary hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-primary",
    // primary arrow → white on hover
    icon: "group-hover/btn:brightness-0 group-hover/btn:invert",
  },
  secondary: {
    button: "border-white text-white hover:border-white hover:bg-white hover:text-secondary focus-visible:outline-white",
    // white arrow → primary on hover
    icon: "brightness-0 invert group-hover/btn:brightness-100 group-hover/btn:invert-0",
  },
  solid: {
    button: "border-primary bg-primary text-white hover:border-secondary hover:bg-secondary focus-visible:outline-primary",
    icon: "brightness-0 invert",
  },
};

export default function PrimaryButton({ label, link, variant = "primary", onClick, type = "button", className }: Props) {
  const v = variants[variant];
  const classes = cn(
    // 44px on phones → 60px at 1900px+
    "group/btn inline-flex h-[clamp(44px,44px+(100vw-390px)*16/1510,60px)] w-fit items-center gap-20 rounded-full border px-30",
    "text-14 leading-[1.21428571] font-medium uppercase whitespace-nowrap",
    "transition-colors focus-visible:outline-2 focus-visible:outline-offset-4",
    ease,
    v.button,
    className,
  );

  const content = (
    <>
      <span>{label}</span>
      <Image
        src="/assets/icons/arrow-primary-icon.svg"
        alt=""
        width={12}
        height={12}
        aria-hidden
        className={cn(
          "size-[10px] shrink-0 transition-[filter,rotate] group-hover/btn:rotate-45 3xl:size-[12px]",
          ease,
          v.icon,
        )}
      />
    </>
  );

  if (link) {
    return (
      <Link href={link} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={cn(classes, "cursor-pointer")}>
      {content}
    </button>
  );
}
