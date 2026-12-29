"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useInView } from "../animations/useInView";
import { splitWords } from "@/lib/splitWords";

type Props = {
  /** text or CMS HTML */
  title: string;
  as?: "h1" | "h2" | "h3" | "p" | "div";
  className?: string;
  /** rendered after the title, e.g. a logo or icon */
  children?: ReactNode;
};

// reveals on scroll, word by word (app/styles/reveal.css)
export default function SectionTitle({ title, as: Tag = "h2", className, children }: Props) {
  // typed so the ref fits whichever tag "as" picks
  const [ref, inView] = useInView<HTMLHeadingElement & HTMLParagraphElement & HTMLDivElement>();

  return (
    <Tag ref={ref} data-reveal="title" data-inview={inView || undefined} className={cn("section-title", className)}>
      <span dangerouslySetInnerHTML={{ __html: splitWords(title) }} />
      {children}
    </Tag>
  );
}
