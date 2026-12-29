import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { splitWords } from "@/lib/splitWords";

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
    // reveals word by word from first paint, like section titles; no JS needed above the fold
    <Tag data-reveal="title" data-reveal-load="" className={cn("hero-title", className)}>
      <span dangerouslySetInnerHTML={{ __html: splitWords(title) }} />
      {children}
    </Tag>
  );
}
