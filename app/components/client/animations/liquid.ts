/** hover fill that rises from the bottom with a curved surface, like liquid, and drains back down; set the colour with before:bg-* */
export const liquidFill = [
  "relative isolate overflow-hidden",
  "before:absolute before:inset-0 before:-z-1 before:transition-[clip-path] before:duration-450 before:ease-[cubic-bezier(0.65,0,0.35,1)] before:content-['']",
  "before:[clip-path:ellipse(75%_0%_at_50%_100%)] hover:before:[clip-path:ellipse(75%_160%_at_50%_100%)] focus-visible:before:[clip-path:ellipse(75%_160%_at_50%_100%)]",
].join(" ");
