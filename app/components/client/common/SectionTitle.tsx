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

export default function SectionTitle({ title, as: Tag = "h2", className, children }: Props) {
  return (
    <Tag className={cn("section-title", className)}>
      <span dangerouslySetInnerHTML={{ __html: title }} />
      {children}
    </Tag>
  );
}
