import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  /** text or CMS HTML */
  title: string;
  as?: ElementType;
  className?: string;
  /** rendered after the title, e.g. a logo or icon */
  children?: ReactNode;
};

export default function HeroTitle({ title, as: Tag = "h1", className, children }: Props) {
  return (
    <Tag className={cn("hero-title", className)}>
      <span dangerouslySetInnerHTML={{ __html: title }} />
      {children}
    </Tag>
  );
}
