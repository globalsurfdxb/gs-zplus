"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// one observer for every section reveal (app/styles/reveal.css): marks [data-rv] / [data-rv-group] with data-inview
// once in view; server components only carry the attributes
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-inview", "");
          observer.unobserve(entry.target);
        }
      },
      // same trigger line as the titles, so a section's parts arrive together
      { rootMargin: "0px 0px -12% 0px" },
    );
    const watch = () => document.querySelectorAll("[data-rv]:not([data-inview]), [data-rv-group]:not([data-inview])").forEach((el) => observer.observe(el));
    watch();
    // elements rendered later (client-only parts, hot reload) are picked up too
    let frame = 0;
    const added = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(watch);
    });
    added.observe(document.body, { childList: true, subtree: true });
    return () => {
      cancelAnimationFrame(frame);
      added.disconnect();
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
